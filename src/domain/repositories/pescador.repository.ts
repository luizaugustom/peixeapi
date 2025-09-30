import { Pescador } from '../entities/pescador.entity';

export interface PescadorRepository {
  findAll(): Promise<Pescador[]>;
  findById(id: string): Promise<Pescador | null>;
  create(pescador: Pescador): Promise<Pescador>;
  update(pescador: Pescador): Promise<Pescador>;
  delete(id: string): Promise<void>;
}