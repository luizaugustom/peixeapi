import { Injectable, NotFoundException, BadRequestException, Inject } from '@nestjs/common';
import { EntradaRepository } from '../../domain/repositories/entrada.repository';
import { PescadorRepository } from '../../domain/repositories/pescador.repository';
import { MercadoriaRepository } from '../../domain/repositories/mercadoria.repository';
import { Entrada } from '../../domain/entities/entrada.entity';
import { CreateEntradaDto, UpdateEntradaDto, EntradaResponseDto } from '../dtos/entrada.dto';

@Injectable()
export class EntradaUseCase {
  constructor(
    @Inject('EntradaRepository') private entradaRepository: EntradaRepository,
    @Inject('PescadorRepository') private pescadorRepository: PescadorRepository,
    @Inject('MercadoriaRepository') private mercadoriaRepository: MercadoriaRepository,
  ) {}

  async findAll(): Promise<EntradaResponseDto[]> {
    const entradas = await this.entradaRepository.findAll();
    return entradas.map(this.toResponseDto);
  }

  async findById(id: string): Promise<EntradaResponseDto> {
    const entrada = await this.entradaRepository.findById(id);
    if (!entrada) {
      throw new NotFoundException('Entrada não encontrada');
    }
    return this.toResponseDto(entrada);
  }

  async findByPescadorId(pescadorId: string): Promise<EntradaResponseDto[]> {
    // Verificar se pescador existe
    const pescador = await this.pescadorRepository.findById(pescadorId);
    if (!pescador) {
      throw new NotFoundException('Pescador não encontrado');
    }

    const entradas = await this.entradaRepository.findByPescadorId(pescadorId);
    return entradas.map(this.toResponseDto);
  }

  async create(createDto: CreateEntradaDto): Promise<EntradaResponseDto> {
    // Validar se pescador existe
    const pescador = await this.pescadorRepository.findById(createDto.pescadorId);
    if (!pescador) {
      throw new NotFoundException('Pescador não encontrado');
    }

    // Validar se mercadoria existe
    const mercadoria = await this.mercadoriaRepository.findById(createDto.mercadoriaId);
    if (!mercadoria) {
      throw new NotFoundException('Mercadoria não encontrada');
    }

    try {
      const dataEntrada = new Date(createDto.dataEntrada);
      const entrada = Entrada.create(
        createDto.pescadorId,
        createDto.mercadoriaId,
        createDto.quantidade,
        dataEntrada,
      );
      const created = await this.entradaRepository.create(entrada);
      return this.toResponseDto(created);
    } catch (error) {
      if (error.message.includes('quantidade') || error.message.includes('data')) {
        throw new BadRequestException(error.message);
      }
      throw error;
    }
  }

  async update(id: string, updateDto: UpdateEntradaDto): Promise<EntradaResponseDto> {
    const existingEntrada = await this.entradaRepository.findById(id);
    if (!existingEntrada) {
      throw new NotFoundException('Entrada não encontrada');
    }

    // Validar se pescador existe
    const pescador = await this.pescadorRepository.findById(updateDto.pescadorId);
    if (!pescador) {
      throw new NotFoundException('Pescador não encontrado');
    }

    // Validar se mercadoria existe
    const mercadoria = await this.mercadoriaRepository.findById(updateDto.mercadoriaId);
    if (!mercadoria) {
      throw new NotFoundException('Mercadoria não encontrada');
    }

    try {
      const dataEntrada = new Date(updateDto.dataEntrada);
      const updatedEntrada = existingEntrada.update(
        updateDto.pescadorId,
        updateDto.mercadoriaId,
        updateDto.quantidade,
        dataEntrada,
      );
      const updated = await this.entradaRepository.update(updatedEntrada);
      return this.toResponseDto(updated);
    } catch (error) {
      if (error.message.includes('quantidade') || error.message.includes('data')) {
        throw new BadRequestException(error.message);
      }
      throw error;
    }
  }

  async delete(id: string): Promise<void> {
    const entrada = await this.entradaRepository.findById(id);
    if (!entrada) {
      throw new NotFoundException('Entrada não encontrada');
    }

    await this.entradaRepository.delete(id);
  }

  private toResponseDto(entrada: Entrada): EntradaResponseDto {
    return {
      id: entrada.id,
      pescadorId: entrada.pescadorId,
      mercadoriaId: entrada.mercadoriaId,
      quantidade: entrada.quantidade,
      dataEntrada: entrada.dataEntrada,
      createdAt: entrada.createdAt,
      updatedAt: entrada.updatedAt,
    };
  }
}