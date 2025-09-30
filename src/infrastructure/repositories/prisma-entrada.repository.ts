import { Injectable } from '@nestjs/common';
import { EntradaRepository } from '../../domain/repositories/entrada.repository';
import { Entrada } from '../../domain/entities/entrada.entity';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class PrismaEntradaRepository implements EntradaRepository {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<Entrada[]> {
    const entradas = await this.prisma.entrada.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return entradas.map(
      (e) => new Entrada(
        e.id,
        e.pescadorId,
        e.mercadoriaId,
        e.quantidade,
        e.dataEntrada,
        e.createdAt,
        e.updatedAt,
      ),
    );
  }

  async findById(id: string): Promise<Entrada | null> {
    const entrada = await this.prisma.entrada.findUnique({
      where: { id },
    });

    if (!entrada) {
      return null;
    }

    return new Entrada(
      entrada.id,
      entrada.pescadorId,
      entrada.mercadoriaId,
      entrada.quantidade,
      entrada.dataEntrada,
      entrada.createdAt,
      entrada.updatedAt,
    );
  }

  async findByPescadorId(pescadorId: string): Promise<Entrada[]> {
    const entradas = await this.prisma.entrada.findMany({
      where: { pescadorId },
      orderBy: { dataEntrada: 'desc' },
    });

    return entradas.map(
      (e) => new Entrada(
        e.id,
        e.pescadorId,
        e.mercadoriaId,
        e.quantidade,
        e.dataEntrada,
        e.createdAt,
        e.updatedAt,
      ),
    );
  }

  async create(entrada: Entrada): Promise<Entrada> {
    const created = await this.prisma.entrada.create({
      data: {
        id: entrada.id,
        pescadorId: entrada.pescadorId,
        mercadoriaId: entrada.mercadoriaId,
        quantidade: entrada.quantidade,
        dataEntrada: entrada.dataEntrada,
        createdAt: entrada.createdAt,
        updatedAt: entrada.updatedAt,
      },
    });

    return new Entrada(
      created.id,
      created.pescadorId,
      created.mercadoriaId,
      created.quantidade,
      created.dataEntrada,
      created.createdAt,
      created.updatedAt,
    );
  }

  async update(entrada: Entrada): Promise<Entrada> {
    const updated = await this.prisma.entrada.update({
      where: { id: entrada.id },
      data: {
        pescadorId: entrada.pescadorId,
        mercadoriaId: entrada.mercadoriaId,
        quantidade: entrada.quantidade,
        dataEntrada: entrada.dataEntrada,
        updatedAt: entrada.updatedAt,
      },
    });

    return new Entrada(
      updated.id,
      updated.pescadorId,
      updated.mercadoriaId,
      updated.quantidade,
      updated.dataEntrada,
      updated.createdAt,
      updated.updatedAt,
    );
  }

  async delete(id: string): Promise<void> {
    await this.prisma.entrada.delete({
      where: { id },
    });
  }
}