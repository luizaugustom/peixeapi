import { Injectable, NotFoundException, ConflictException, Inject } from '@nestjs/common';
import { PescadorRepository } from '../../domain/repositories/pescador.repository';
import { Pescador } from '../../domain/entities/pescador.entity';
import { CreatePescadorDto, UpdatePescadorDto, PescadorResponseDto } from '../dtos/pescador.dto';

@Injectable()
export class PescadorUseCase {
  constructor(@Inject('PescadorRepository') private pescadorRepository: PescadorRepository) {}

  async findAll(): Promise<PescadorResponseDto[]> {
    const pescadores = await this.pescadorRepository.findAll();
    return pescadores.map(this.toResponseDto);
  }

  async findById(id: string): Promise<PescadorResponseDto> {
    const pescador = await this.pescadorRepository.findById(id);
    if (!pescador) {
      throw new NotFoundException('Pescador não encontrado');
    }
    return this.toResponseDto(pescador);
  }

  async create(createDto: CreatePescadorDto): Promise<PescadorResponseDto> {
    try {
      const pescador = Pescador.create(createDto.nome);
      const created = await this.pescadorRepository.create(pescador);
      return this.toResponseDto(created);
    } catch (error) {
      if (error.message.includes('nome')) {
        throw new ConflictException(error.message);
      }
      throw error;
    }
  }

  async update(id: string, updateDto: UpdatePescadorDto): Promise<PescadorResponseDto> {
    const existingPescador = await this.pescadorRepository.findById(id);
    if (!existingPescador) {
      throw new NotFoundException('Pescador não encontrado');
    }

    try {
      const updatedPescador = existingPescador.updateNome(updateDto.nome);
      const updated = await this.pescadorRepository.update(updatedPescador);
      return this.toResponseDto(updated);
    } catch (error) {
      if (error.message.includes('nome')) {
        throw new ConflictException(error.message);
      }
      throw error;
    }
  }

  async delete(id: string): Promise<void> {
    const pescador = await this.pescadorRepository.findById(id);
    if (!pescador) {
      throw new NotFoundException('Pescador não encontrado');
    }

    await this.pescadorRepository.delete(id);
  }

  private toResponseDto(pescador: Pescador): PescadorResponseDto {
    return {
      id: pescador.id,
      nome: pescador.nome,
      createdAt: pescador.createdAt,
      updatedAt: pescador.updatedAt,
    };
  }
}