import { Entrada } from '../entities/entrada.entity';

export interface EntradaRepository {
  findAll(): Promise<Entrada[]>;
  findById(id: string): Promise<Entrada | null>;
  findByPescadorId(pescadorId: string): Promise<Entrada[]>;
  create(entrada: Entrada): Promise<Entrada>;
  update(entrada: Entrada): Promise<Entrada>;
  delete(id: string): Promise<void>;
}