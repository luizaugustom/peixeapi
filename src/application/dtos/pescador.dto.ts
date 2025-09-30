import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePescadorDto {
  @ApiProperty({
    description: 'Nome do pescador',
    example: 'João Pescador',
  })
  @IsString({ message: 'Nome deve ser uma string' })
  @IsNotEmpty({ message: 'Nome é obrigatório' })
  nome: string;
}

export class UpdatePescadorDto {
  @ApiProperty({
    description: 'Nome do pescador',
    example: 'João Pescador Silva',
  })
  @IsString({ message: 'Nome deve ser uma string' })
  @IsNotEmpty({ message: 'Nome é obrigatório' })
  nome: string;
}

export class PescadorResponseDto {
  @ApiProperty({
    description: 'ID único do pescador',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  @ApiProperty({
    description: 'Nome do pescador',
    example: 'João Pescador',
  })
  nome: string;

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