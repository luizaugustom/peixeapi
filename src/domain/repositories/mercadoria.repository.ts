import { Mercadoria } from '../entities/mercadoria.entity';

export interface MercadoriaRepository {
  findAll(): Promise<Mercadoria[]>;
  findById(id: string): Promise<Mercadoria | null>;
  create(mercadoria: Mercadoria): Promise<Mercadoria>;
  update(mercadoria: Mercadoria): Promise<Mercadoria>;
  delete(id: string): Promise<void>;
}