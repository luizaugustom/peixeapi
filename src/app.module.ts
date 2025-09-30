import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';

// Infrastructure
import { PrismaService } from './infrastructure/database/prisma.service';
import { PrismaAdminRepository } from './infrastructure/repositories/prisma-admin.repository';
import { PrismaPescadorRepository } from './infrastructure/repositories/prisma-pescador.repository';
import { PrismaMercadoriaRepository } from './infrastructure/repositories/prisma-mercadoria.repository';
import { PrismaEntradaRepository } from './infrastructure/repositories/prisma-entrada.repository';
import { JwtStrategy } from './infrastructure/auth/jwt.strategy';

// Domain
import { AdminRepository } from './domain/repositories/admin.repository';
import { PescadorRepository } from './domain/repositories/pescador.repository';
import { MercadoriaRepository } from './domain/repositories/mercadoria.repository';
import { EntradaRepository } from './domain/repositories/entrada.repository';

// Application
import { AuthUseCase } from './application/usecases/auth.usecase';
import { PescadorUseCase } from './application/usecases/pescador.usecase';
import { MercadoriaUseCase } from './application/usecases/mercadoria.usecase';
import { EntradaUseCase } from './application/usecases/entrada.usecase';

// Presentation
import { AuthController } from './presentation/controllers/auth.controller';
import { PescadorController } from './presentation/controllers/pescador.controller';
import { MercadoriaController } from './presentation/controllers/mercadoria.controller';
import { EntradaController } from './presentation/controllers/entrada.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'jwt_secret_super_seguro_mude_em_producao',
      signOptions: { expiresIn: '1h' },
    }),
  ],
  controllers: [
    AuthController,
    PescadorController,
    MercadoriaController,
    EntradaController,
  ],
  providers: [
    // Database
    PrismaService,
    
    // Repositories
    {
      provide: 'AdminRepository',
      useClass: PrismaAdminRepository,
    },
    {
      provide: 'PescadorRepository',
      useClass: PrismaPescadorRepository,
    },
    {
      provide: 'MercadoriaRepository',
      useClass: PrismaMercadoriaRepository,
    },
    {
      provide: 'EntradaRepository',
      useClass: PrismaEntradaRepository,
    },
    
    // Use Cases
    AuthUseCase,
    PescadorUseCase,
    MercadoriaUseCase,
    EntradaUseCase,
    
    // Auth
    JwtStrategy,
  ],
})
export class AppModule {}