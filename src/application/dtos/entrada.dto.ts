import { IsDateString, IsNotEmpty, IsNumber, IsString, IsUUID, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEntradaDto {
  @ApiProperty({
    description: 'ID do pescador',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsUUID('4', { message: 'ID do pescador deve ser um UUID válido' })
  @IsNotEmpty({ message: 'ID do pescador é obrigatório' })
  pescadorId: string;

  @ApiProperty({
    description: 'ID da mercadoria',
    example: '123e4567-e89b-12d3-a456-426614174001',
  })
  @IsUUID('4', { message: 'ID da mercadoria deve ser um UUID válido' })
  @IsNotEmpty({ message: 'ID da mercadoria é obrigatório' })
  mercadoriaId: string;

  @ApiProperty({
    description: 'Quantidade da mercadoria',
    example: 10,
    minimum: 1,
  })
  @IsNumber({}, { message: 'Quantidade deve ser um número' })
  @Min(1, { message: 'Quantidade deve ser maior que zero' })
  @IsNotEmpty({ message: 'Quantidade é obrigatória' })
  quantidade: number;

  @ApiProperty({
    description: 'Data da entrada',
    example: '2024-01-15T10:30:00Z',
  })
  @IsDateString({}, { message: 'Data da entrada deve ter formato válido' })
  @IsNotEmpty({ message: 'Data da entrada é obrigatória' })
  dataEntrada: string;
}

export class UpdateEntradaDto {
  @ApiProperty({
    description: 'ID do pescador',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsUUID('4', { message: 'ID do pescador deve ser um UUID válido' })
  @IsNotEmpty({ message: 'ID do pescador é obrigatório' })
  pescadorId: string;

  @ApiProperty({
    description: 'ID da mercadoria',
    example: '123e4567-e89b-12d3-a456-426614174001',
  })
  @IsUUID('4', { message: 'ID da mercadoria deve ser um UUID válido' })
  @IsNotEmpty({ message: 'ID da mercadoria é obrigatório' })
  mercadoriaId: string;

  @ApiProperty({
    description: 'Quantidade da mercadoria',
    example: 15,
    minimum: 1,
  })
  @IsNumber({}, { message: 'Quantidade deve ser um número' })
  @Min(1, { message: 'Quantidade deve ser maior que zero' })
  @IsNotEmpty({ message: 'Quantidade é obrigatória' })
  quantidade: number;

  @ApiProperty({
    description: 'Data da entrada',
    example: '2024-01-15T14:30:00Z',
  })
  @IsDateString({}, { message: 'Data da entrada deve ter formato válido' })
  @IsNotEmpty({ message: 'Data da entrada é obrigatória' })
  dataEntrada: string;
}

export class EntradaResponseDto {
  @ApiProperty({
    description: 'ID único da entrada',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  @ApiProperty({
    description: 'ID do pescador',
    example: '123e4567-e89b-12d3-a456-426614174001',
  })
  pescadorId: string;

  @ApiProperty({
    description: 'ID da mercadoria',
    example: '123e4567-e89b-12d3-a456-426614174002',
  })
  mercadoriaId: string;

  @ApiProperty({
    description: 'Quantidade da mercadoria',
    example: 10,
  })
  quantidade: number;

  @ApiProperty({
    description: 'Data da entrada',
    example: '2024-01-15T10:30:00Z',
  })
  dataEntrada: Date;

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