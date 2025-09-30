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
import { JwtAuthGuard } from '@/infrastructure/auth/jwt-auth.guard';
import { PescadorUseCase } from '@/application/usecases/pescador.usecase';
import { CreatePescadorDto, UpdatePescadorDto, PescadorResponseDto } from '@/application/dtos/pescador.dto';

@ApiTags('Pescadores')
@Controller('pescadores')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class PescadorController {
  constructor(private pescadorUseCase: PescadorUseCase) {}

  @Get()
  @ApiOperation({
    summary: 'Listar todos os pescadores',
    description: 'Retorna uma lista com todos os pescadores cadastrados',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de pescadores',
    type: [PescadorResponseDto],
  })
  @ApiUnauthorizedResponse({
    description: 'Token inválido ou expirado',
  })
  async findAll(): Promise<PescadorResponseDto[]> {
    return this.pescadorUseCase.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Buscar pescador por ID',
    description: 'Retorna os dados de um pescador específico',
  })
  @ApiParam({
    name: 'id',
    description: 'ID único do pescador',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 200,
    description: 'Dados do pescador',
    type: PescadorResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Pescador não encontrado',
  })
  @ApiUnauthorizedResponse({
    description: 'Token inválido ou expirado',
  })
  async findById(@Param('id') id: string): Promise<PescadorResponseDto> {
    return this.pescadorUseCase.findById(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Cadastrar novo pescador',
    description: 'Cria um novo pescador no sistema',
  })
  @ApiResponse({
    status: 201,
    description: 'Pescador criado com sucesso',
    type: PescadorResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'Dados inválidos',
  })
  @ApiUnauthorizedResponse({
    description: 'Token inválido ou expirado',
  })
  async create(@Body() createDto: CreatePescadorDto): Promise<PescadorResponseDto> {
    return this.pescadorUseCase.create(createDto);
  }

  @Put(':id')
  @ApiOperation({
    summary: 'Atualizar pescador',
    description: 'Atualiza os dados de um pescador existente',
  })
  @ApiParam({
    name: 'id',
    description: 'ID único do pescador',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 200,
    description: 'Pescador atualizado com sucesso',
    type: PescadorResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Pescador não encontrado',
  })
  @ApiBadRequestResponse({
    description: 'Dados inválidos',
  })
  @ApiUnauthorizedResponse({
    description: 'Token inválido ou expirado',
  })
  async update(
    @Param('id') id: string,
    @Body() updateDto: UpdatePescadorDto,
  ): Promise<PescadorResponseDto> {
    return this.pescadorUseCase.update(id, updateDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Remover pescador',
    description: 'Remove um pescador do sistema',
  })
  @ApiParam({
    name: 'id',
    description: 'ID único do pescador',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 204,
    description: 'Pescador removido com sucesso',
  })
  @ApiNotFoundResponse({
    description: 'Pescador não encontrado',
  })
  @ApiUnauthorizedResponse({
    description: 'Token inválido ou expirado',
  })
  async delete(@Param('id') id: string): Promise<void> {
    return this.pescadorUseCase.delete(id);
  }
}