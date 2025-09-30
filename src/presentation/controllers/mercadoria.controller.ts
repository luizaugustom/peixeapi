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
import { MercadoriaUseCase } from '../../application/usecases/mercadoria.usecase';
import { CreateMercadoriaDto, UpdateMercadoriaDto, MercadoriaResponseDto } from '../../application/dtos/mercadoria.dto';

@ApiTags('Mercadorias')
@Controller('mercadorias')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class MercadoriaController {
  constructor(private mercadoriaUseCase: MercadoriaUseCase) {}

  @Get()
  @ApiOperation({
    summary: 'Listar todas as mercadorias',
    description: 'Retorna uma lista com todas as mercadorias cadastradas',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de mercadorias',
    type: [MercadoriaResponseDto],
  })
  @ApiUnauthorizedResponse({
    description: 'Token inválido ou expirado',
  })
  async findAll(): Promise<MercadoriaResponseDto[]> {
    return this.mercadoriaUseCase.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Buscar mercadoria por ID',
    description: 'Retorna os dados de uma mercadoria específica',
  })
  @ApiParam({
    name: 'id',
    description: 'ID único da mercadoria',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 200,
    description: 'Dados da mercadoria',
    type: MercadoriaResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Mercadoria não encontrada',
  })
  @ApiUnauthorizedResponse({
    description: 'Token inválido ou expirado',
  })
  async findById(@Param('id') id: string): Promise<MercadoriaResponseDto> {
    return this.mercadoriaUseCase.findById(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Cadastrar nova mercadoria',
    description: 'Cria uma nova mercadoria no sistema. Mercadorias de entrada devem ter valor positivo, de saída valor negativo.',
  })
  @ApiResponse({
    status: 201,
    description: 'Mercadoria criada com sucesso',
    type: MercadoriaResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'Dados inválidos',
  })
  @ApiUnauthorizedResponse({
    description: 'Token inválido ou expirado',
  })
  async create(@Body() createDto: CreateMercadoriaDto): Promise<MercadoriaResponseDto> {
    return this.mercadoriaUseCase.create(createDto);
  }

  @Put(':id')
  @ApiOperation({
    summary: 'Atualizar mercadoria',
    description: 'Atualiza os dados de uma mercadoria existente',
  })
  @ApiParam({
    name: 'id',
    description: 'ID único da mercadoria',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 200,
    description: 'Mercadoria atualizada com sucesso',
    type: MercadoriaResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Mercadoria não encontrada',
  })
  @ApiBadRequestResponse({
    description: 'Dados inválidos',
  })
  @ApiUnauthorizedResponse({
    description: 'Token inválido ou expirado',
  })
  async update(
    @Param('id') id: string,
    @Body() updateDto: UpdateMercadoriaDto,
  ): Promise<MercadoriaResponseDto> {
    return this.mercadoriaUseCase.update(id, updateDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Remover mercadoria',
    description: 'Remove uma mercadoria do sistema',
  })
  @ApiParam({
    name: 'id',
    description: 'ID único da mercadoria',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 204,
    description: 'Mercadoria removida com sucesso',
  })
  @ApiNotFoundResponse({
    description: 'Mercadoria não encontrada',
  })
  @ApiUnauthorizedResponse({
    description: 'Token inválido ou expirado',
  })
  async delete(@Param('id') id: string): Promise<void> {
    return this.mercadoriaUseCase.delete(id);
  }
}