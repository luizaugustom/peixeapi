import { Injectable, NotFoundException, ConflictException, BadRequestException, Inject } from '@nestjs/common';
import { MercadoriaRepository } from '../../domain/repositories/mercadoria.repository';
import { Mercadoria, TipoMercadoria } from '../../domain/entities/mercadoria.entity';
import { CreateMercadoriaDto, UpdateMercadoriaDto, MercadoriaResponseDto } from '../dtos/mercadoria.dto';

@Injectable()
export class MercadoriaUseCase {
  constructor(@Inject('MercadoriaRepository') private mercadoriaRepository: MercadoriaRepository) {}

  async findAll(): Promise<MercadoriaResponseDto[]> {
    const mercadorias = await this.mercadoriaRepository.findAll();
    return mercadorias.map(this.toResponseDto);
  }

  async findById(id: string): Promise<MercadoriaResponseDto> {
    const mercadoria = await this.mercadoriaRepository.findById(id);
    if (!mercadoria) {
      throw new NotFoundException('Mercadoria não encontrada');
    }
    return this.toResponseDto(mercadoria);
  }

  async create(createDto: CreateMercadoriaDto): Promise<MercadoriaResponseDto> {
    try {
      this.validateMercadoriaData(createDto.valor, createDto.tipo);
      const mercadoria = Mercadoria.create(createDto.nome, createDto.valor, createDto.tipo);
      const created = await this.mercadoriaRepository.create(mercadoria);
      return this.toResponseDto(created);
    } catch (error) {
      if (error.message.includes('valor') || error.message.includes('nome')) {
        throw new BadRequestException(error.message);
      }
      throw error;
    }
  }

  async update(id: string, updateDto: UpdateMercadoriaDto): Promise<MercadoriaResponseDto> {
    const existingMercadoria = await this.mercadoriaRepository.findById(id);
    if (!existingMercadoria) {
      throw new NotFoundException('Mercadoria não encontrada');
    }

    try {
      this.validateMercadoriaData(updateDto.valor, updateDto.tipo);
      const updatedMercadoria = existingMercadoria.update(
        updateDto.nome,
        updateDto.valor,
        updateDto.tipo,
      );
      const updated = await this.mercadoriaRepository.update(updatedMercadoria);
      return this.toResponseDto(updated);
    } catch (error) {
      if (error.message.includes('valor') || error.message.includes('nome')) {
        throw new BadRequestException(error.message);
      }
      throw error;
    }
  }

  async delete(id: string): Promise<void> {
    const mercadoria = await this.mercadoriaRepository.findById(id);
    if (!mercadoria) {
      throw new NotFoundException('Mercadoria não encontrada');
    }

    await this.mercadoriaRepository.delete(id);
  }

  private validateMercadoriaData(valor: number, tipo: TipoMercadoria): void {
    if (tipo === TipoMercadoria.ENTRADA && valor < 0) {
      throw new BadRequestException('Mercadoria de entrada deve ter valor positivo');
    }
    if (tipo === TipoMercadoria.SAIDA && valor > 0) {
      throw new BadRequestException('Mercadoria de saída deve ter valor negativo');
    }
  }

  private toResponseDto(mercadoria: Mercadoria): MercadoriaResponseDto {
    return {
      id: mercadoria.id,
      nome: mercadoria.nome,
      valor: mercadoria.valor,
      tipo: mercadoria.tipo,
      createdAt: mercadoria.createdAt,
      updatedAt: mercadoria.updatedAt,
    };
  }
}