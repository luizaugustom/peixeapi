import { Injectable } from '@nestjs/common';
import { PescadorRepository } from '../../domain/repositories/pescador.repository';
import { Pescador } from '../../domain/entities/pescador.entity';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class PrismaPescadorRepository implements PescadorRepository {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<Pescador[]> {
    const pescadores = await this.prisma.pescador.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return pescadores.map(
      (p) => new Pescador(p.id, p.nome, p.createdAt, p.updatedAt),
    );
  }

  async findById(id: string): Promise<Pescador | null> {
    const pescador = await this.prisma.pescador.findUnique({
      where: { id },
    });

    if (!pescador) {
      return null;
    }

    return new Pescador(
      pescador.id,
      pescador.nome,
      pescador.createdAt,
      pescador.updatedAt,
    );
  }

  async create(pescador: Pescador): Promise<Pescador> {
    const created = await this.prisma.pescador.create({
      data: {
        id: pescador.id,
        nome: pescador.nome,
        createdAt: pescador.createdAt,
        updatedAt: pescador.updatedAt,
      },
    });

    return new Pescador(
      created.id,
      created.nome,
      created.createdAt,
      created.updatedAt,
    );
  }

  async update(pescador: Pescador): Promise<Pescador> {
    const updated = await this.prisma.pescador.update({
      where: { id: pescador.id },
      data: {
        nome: pescador.nome,
        updatedAt: pescador.updatedAt,
      },
    });

    return new Pescador(
      updated.id,
      updated.nome,
      updated.createdAt,
      updated.updatedAt,
    );
  }

  async delete(id: string): Promise<void> {
    await this.prisma.pescador.delete({
      where: { id },
    });
  }
}