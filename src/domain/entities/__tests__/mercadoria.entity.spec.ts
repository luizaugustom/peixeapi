import { Mercadoria, TipoMercadoria } from '../mercadoria.entity';

describe('Mercadoria Entity', () => {
  describe('create', () => {
    it('should create a valid entrada mercadoria', () => {
      const mercadoria = Mercadoria.create('Peixe Fresco', 25.50, TipoMercadoria.ENTRADA);
      
      expect(mercadoria.nome).toBe('Peixe Fresco');
      expect(mercadoria.valor).toBe(25.50);
      expect(mercadoria.tipo).toBe(TipoMercadoria.ENTRADA);
      expect(mercadoria.id).toBeDefined();
      expect(mercadoria.createdAt).toBeInstanceOf(Date);
      expect(mercadoria.updatedAt).toBeInstanceOf(Date);
    });

    it('should create a valid saida mercadoria', () => {
      const mercadoria = Mercadoria.create('Combustível', -50.00, TipoMercadoria.SAIDA);
      
      expect(mercadoria.nome).toBe('Combustível');
      expect(mercadoria.valor).toBe(-50.00);
      expect(mercadoria.tipo).toBe(TipoMercadoria.SAIDA);
    });

    it('should throw error for entrada with negative value', () => {
      expect(() => 
        Mercadoria.create('Peixe', -25.50, TipoMercadoria.ENTRADA)
      ).toThrow('Mercadoria de entrada deve ter valor positivo');
    });

    it('should throw error for saida with positive value', () => {
      expect(() => 
        Mercadoria.create('Combustível', 50.00, TipoMercadoria.SAIDA)
      ).toThrow('Mercadoria de saída deve ter valor negativo');
    });

    it('should throw error for empty name', () => {
      expect(() => 
        Mercadoria.create('', 25.50, TipoMercadoria.ENTRADA)
      ).toThrow('Nome da mercadoria é obrigatório');
    });

    it('should throw error for null/undefined value', () => {
      expect(() => 
        Mercadoria.create('Peixe', null as any, TipoMercadoria.ENTRADA)
      ).toThrow('Valor da mercadoria é obrigatório');
      
      expect(() => 
        Mercadoria.create('Peixe', undefined as any, TipoMercadoria.ENTRADA)
      ).toThrow('Valor da mercadoria é obrigatório');
    });
  });

  describe('update', () => {
    it('should update mercadoria successfully', () => {
      const mercadoria = Mercadoria.create('Peixe', 25.50, TipoMercadoria.ENTRADA);
      const updated = mercadoria.update('Peixe Premium', 30.00, TipoMercadoria.ENTRADA);
      
      expect(updated.nome).toBe('Peixe Premium');
      expect(updated.valor).toBe(30.00);
      expect(updated.id).toBe(mercadoria.id);
      expect(updated.createdAt).toBe(mercadoria.createdAt);
      expect(updated.updatedAt).not.toBe(mercadoria.updatedAt);
    });

    it('should validate tipo and valor on update', () => {
      const mercadoria = Mercadoria.create('Peixe', 25.50, TipoMercadoria.ENTRADA);
      
      expect(() => 
        mercadoria.update('Peixe', -25.50, TipoMercadoria.ENTRADA)
      ).toThrow('Mercadoria de entrada deve ter valor positivo');
    });
  });
});