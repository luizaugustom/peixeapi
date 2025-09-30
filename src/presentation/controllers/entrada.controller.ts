import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../../infrastructure/auth/jwt-auth.guard';
import { EntradaUseCase } from '../../application/usecases/entrada.usecase';
import { CreateEntradaDto, UpdateEntradaDto, EntradaResponseDto } from '../../application/dtos/entrada.dto';

@ApiTags('Entradas')
@Controller('entradas')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class EntradaController {
  constructor(private entradaUseCase: EntradaUseCase) {}

  @Get()
  @ApiOperation({
    summary: 'Listar todas as entradas',
    description: 'Retorna uma lista com todas as entradas de todos os pescadores',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de entradas',
    type: [EntradaResponseDto],
  })
  @ApiUnauthorizedResponse({
    description: 'Token inválido ou expirado',
  })
  async findAll(): Promise<EntradaResponseDto[]> {
    return this.entradaUseCase.findAll();
  }

  @Get('pescador/:pescadorId')
  @ApiOperation({
    summary: 'Listar entradas de um pescador',
    description: 'Retorna todas as entradas de um pescador específico',
  })
  @ApiParam({
    name: 'pescadorId',
    description: 'ID único do pescador',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de entradas do pescador',
    type: [EntradaResponseDto],
  })
  @ApiNotFoundResponse({
    description: 'Pescador não encontrado',
  })
  @ApiUnauthorizedResponse({
    description: 'Token inválido ou expirado',
  })
  async findByPescadorId(@Param('pescadorId') pescadorId: string): Promise<EntradaResponseDto[]> {
    return this.entradaUseCase.findByPescadorId(pescadorId);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Buscar entrada por ID',
    description: 'Retorna os dados de uma entrada específica',
  })
  @ApiParam({
    name: 'id',
    description: 'ID único da entrada',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 200,
    description: 'Dados da entrada',
    type: EntradaResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Entrada não encontrada',
  })
  @ApiUnauthorizedResponse({
    description: 'Token inválido ou expirado',
  })
  async findById(@Param('id') id: string): Promise<EntradaResponseDto> {
    return this.entradaUseCase.findById(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Registrar nova entrada',
    description: 'Registra uma nova entrada de mercadoria para um pescador',
  })
  @ApiResponse({
    status: 201,
    description: 'Entrada registrada com sucesso',
    type: EntradaResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'Dados inválidos',
  })
  @ApiNotFoundResponse({
    description: 'Pescador ou mercadoria não encontrados',
  })
  @ApiUnauthorizedResponse({
    description: 'Token inválido ou expirado',
  })
  async create(@Body() createDto: CreateEntradaDto): Promise<EntradaResponseDto> {
    return this.entradaUseCase.create(createDto);
  }

  @Put(':id')
  @ApiOperation({
    summary: 'Atualizar entrada',
    description: 'Atualiza os dados de uma entrada existente',
  })
  @ApiParam({
    name: 'id',
    description: 'ID único da entrada',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 200,
    description: 'Entrada atualizada com sucesso',
    type: EntradaResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Entrada, pescador ou mercadoria não encontrados',
  })
  @ApiBadRequestResponse({
    description: 'Dados inválidos',
  })
  @ApiUnauthorizedResponse({
    description: 'Token inválido ou expirado',
  })
  async update(
    @Param('id') id: string,
    @Body() updateDto: UpdateEntradaDto,
  ): Promise<EntradaResponseDto> {
    return this.entradaUseCase.update(id, updateDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Remover entrada',
    description: 'Remove uma entrada do sistema',
  })
  @ApiParam({
    name: 'id',
    description: 'ID único da entrada',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 204,
    description: 'Entrada removida com sucesso',
  })
  @ApiNotFoundResponse({
    description: 'Entrada não encontrada',
  })
  @ApiUnauthorizedResponse({
    description: 'Token inválido ou expirado',
  })
  async delete(@Param('id') id: string): Promise<void> {
    return this.entradaUseCase.delete(id);
  }
}