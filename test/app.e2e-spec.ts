import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';

describe('PeixeAPI E2E Tests', () => {
  let app: INestApplication;
  let authToken: string;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Authentication', () => {
    it('/auth/login (POST) - should login successfully', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: 'admin@peixeapi.com',
          password: 'admin123',
        })
        .expect(200);

      expect(response.body).toHaveProperty('access_token');
      expect(response.body).toHaveProperty('token_type', 'Bearer');
      expect(response.body).toHaveProperty('expires_in', 3600);

      authToken = response.body.access_token;
    });

    it('/auth/login (POST) - should fail with invalid credentials', async () => {
      await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: 'admin@peixeapi.com',
          password: 'wrong-password',
        })
        .expect(401);
    });
  });

  describe('Pescadores', () => {
    beforeEach(async () => {
      // Get auth token
      const authResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: 'admin@peixeapi.com',
          password: 'admin123',
        });
      authToken = authResponse.body.access_token;
    });

    it('/pescadores (GET) - should return list of pescadores', async () => {
      const response = await request(app.getHttpServer())
        .get('/pescadores')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
    });

    it('/pescadores (POST) - should create a new pescador', async () => {
      const response = await request(app.getHttpServer())
        .post('/pescadores')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          nome: 'Teste Pescador',
        })
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('nome', 'Teste Pescador');
      expect(response.body).toHaveProperty('createdAt');
      expect(response.body).toHaveProperty('updatedAt');
    });

    it('/pescadores (POST) - should fail without authentication', async () => {
      await request(app.getHttpServer())
        .post('/pescadores')
        .send({
          nome: 'Teste Pescador',
        })
        .expect(401);
    });

    it('/pescadores (POST) - should fail with empty name', async () => {
      await request(app.getHttpServer())
        .post('/pescadores')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          nome: '',
        })
        .expect(400);
    });
  });

  describe('Mercadorias', () => {
    beforeEach(async () => {
      // Get auth token
      const authResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: 'admin@peixeapi.com',
          password: 'admin123',
        });
      authToken = authResponse.body.access_token;
    });

    it('/mercadorias (GET) - should return list of mercadorias', async () => {
      const response = await request(app.getHttpServer())
        .get('/mercadorias')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
    });

    it('/mercadorias (POST) - should create entrada mercadoria', async () => {
      const response = await request(app.getHttpServer())
        .post('/mercadorias')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          nome: 'Teste Peixe',
          valor: 30.0,
          tipo: 'ENTRADA',
        })
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('nome', 'Teste Peixe');
      expect(response.body).toHaveProperty('valor', 30.0);
      expect(response.body).toHaveProperty('tipo', 'ENTRADA');
    });

    it('/mercadorias (POST) - should create saida mercadoria', async () => {
      const response = await request(app.getHttpServer())
        .post('/mercadorias')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          nome: 'Teste Combustível',
          valor: -40.0,
          tipo: 'SAIDA',
        })
        .expect(201);

      expect(response.body).toHaveProperty('tipo', 'SAIDA');
      expect(response.body.valor).toBeLessThan(0);
    });

    it('/mercadorias (POST) - should fail with positive value for SAIDA', async () => {
      await request(app.getHttpServer())
        .post('/mercadorias')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          nome: 'Teste Inválido',
          valor: 30.0, // Positive value for SAIDA should fail
          tipo: 'SAIDA',
        })
        .expect(400);
    });
  });

  describe('Health Check', () => {
    it('should be able to start the application', async () => {
      expect(app).toBeDefined();
    });
  });
});