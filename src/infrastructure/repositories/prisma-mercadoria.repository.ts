import { Injectable } from '@nestjs/common';
import { MercadoriaRepository } from '../../domain/repositories/mercadoria.repository';
import { Mercadoria, TipoMercadoria } from '../../domain/entities/mercadoria.entity';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class PrismaMercadoriaRepository implements MercadoriaRepository {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<Mercadoria[]> {
    const mercadorias = await this.prisma.mercadoria.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return mercadorias.map(
      (m) => new Mercadoria(
        m.id,
        m.nome,
        m.valor.toNumber(),
        m.tipo as TipoMercadoria,
        m.createdAt,
        m.updatedAt,
      ),
    );
  }

  async findById(id: string): Promise<Mercadoria | null> {
    const mercadoria = await this.prisma.mercadoria.findUnique({
      where: { id },
    });

    if (!mercadoria) {
      return null;
    }

    return new Mercadoria(
      mercadoria.id,
      mercadoria.nome,
      mercadoria.valor.toNumber(),
      mercadoria.tipo as TipoMercadoria,
      mercadoria.createdAt,
      mercadoria.updatedAt,
    );
  }

  async create(mercadoria: Mercadoria): Promise<Mercadoria> {
    const created = await this.prisma.mercadoria.create({
      data: {
        id: mercadoria.id,
        nome: mercadoria.nome,
        valor: mercadoria.valor,
        tipo: mercadoria.tipo,
        createdAt: mercadoria.createdAt,
        updatedAt: mercadoria.updatedAt,
      },
    });

    return new Mercadoria(
      created.id,
      created.nome,
      created.valor.toNumber(),
      created.tipo as TipoMercadoria,
      created.createdAt,
      created.updatedAt,
    );
  }

  async update(mercadoria: Mercadoria): Promise<Mercadoria> {
    const updated = await this.prisma.mercadoria.update({
      where: { id: mercadoria.id },
      data: {
        nome: mercadoria.nome,
        valor: mercadoria.valor,
        tipo: mercadoria.tipo,
        updatedAt: mercadoria.updatedAt,
      },
    });

    return new Mercadoria(
      updated.id,
      updated.nome,
      updated.valor.toNumber(),
      updated.tipo as TipoMercadoria,
      updated.createdAt,
      updated.updatedAt,
    );
  }

  async delete(id: string): Promise<void> {
    await this.prisma.mercadoria.delete({
      where: { id },
    });
  }
}