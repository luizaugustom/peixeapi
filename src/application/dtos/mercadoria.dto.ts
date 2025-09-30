import { IsEnum, IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TipoMercadoria } from '../../domain/entities/mercadoria.entity';

export class CreateMercadoriaDto {
  @ApiProperty({
    description: 'Nome da mercadoria',
    example: 'Peixe Fresco',
  })
  @IsString({ message: 'Nome deve ser uma string' })
  @IsNotEmpty({ message: 'Nome é obrigatório' })
  nome: string;

  @ApiProperty({
    description: 'Valor da mercadoria em reais',
    example: 25.50,
  })
  @IsNumber({}, { message: 'Valor deve ser um número' })
  @IsNotEmpty({ message: 'Valor é obrigatório' })
  valor: number;

  @ApiProperty({
    description: 'Tipo da mercadoria',
    enum: TipoMercadoria,
    example: TipoMercadoria.ENTRADA,
  })
  @IsEnum(TipoMercadoria, { message: 'Tipo deve ser ENTRADA ou SAIDA' })
  @IsNotEmpty({ message: 'Tipo é obrigatório' })
  tipo: TipoMercadoria;
}

export class UpdateMercadoriaDto {
  @ApiProperty({
    description: 'Nome da mercadoria',
    example: 'Peixe Fresco Premium',
  })
  @IsString({ message: 'Nome deve ser uma string' })
  @IsNotEmpty({ message: 'Nome é obrigatório' })
  nome: string;

  @ApiProperty({
    description: 'Valor da mercadoria em reais',
    example: 30.00,
  })
  @IsNumber({}, { message: 'Valor deve ser um número' })
  @IsNotEmpty({ message: 'Valor é obrigatório' })
  valor: number;

  @ApiProperty({
    description: 'Tipo da mercadoria',
    enum: TipoMercadoria,
    example: TipoMercadoria.ENTRADA,
  })
  @IsEnum(TipoMercadoria, { message: 'Tipo deve ser ENTRADA ou SAIDA' })
  @IsNotEmpty({ message: 'Tipo é obrigatório' })
  tipo: TipoMercadoria;
}

export class MercadoriaResponseDto {
  @ApiProperty({
    description: 'ID único da mercadoria',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  @ApiProperty({
    description: 'Nome da mercadoria',
    example: 'Peixe Fresco',
  })
  nome: string;

  @ApiProperty({
    description: 'Valor da mercadoria em reais',
    example: 25.50,
  })
  valor: number;

  @ApiProperty({
    description: 'Tipo da mercadoria',
    enum: TipoMercadoria,
    example: TipoMercadoria.ENTRADA,
  })
  tipo: TipoMercadoria;

  @ApiProperty({
    description: 'Data de criação',
    example: '2024-01-15T10:30:00Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Data de atualização',
    example: '2024-01-15T10:30:00Z',
  })
  updatedAt: Date;
}