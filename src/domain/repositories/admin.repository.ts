import { Admin } from '../entities/admin.entity';

export interface AdminRepository {
  findByEmail(email: string): Promise<Admin | null>;
  findById(id: string): Promise<Admin | null>;
  create(admin: Admin): Promise<Admin>;
  update(admin: Admin): Promise<Admin>;
}