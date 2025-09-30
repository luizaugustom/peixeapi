import { Injectable } from '@nestjs/common';
import { AdminRepository } from '../../domain/repositories/admin.repository';
import { Admin } from '../../domain/entities/admin.entity';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class PrismaAdminRepository implements AdminRepository {
  constructor(private prisma: PrismaService) {}

  async findByEmail(email: string): Promise<Admin | null> {
    const admin = await this.prisma.admin.findUnique({
      where: { email },
    });

    if (!admin) {
      return null;
    }

    return new Admin(
      admin.id,
      admin.email,
      admin.password,
      admin.createdAt,
      admin.updatedAt,
    );
  }

  async findById(id: string): Promise<Admin | null> {
    const admin = await this.prisma.admin.findUnique({
      where: { id },
    });

    if (!admin) {
      return null;
    }

    return new Admin(
      admin.id,
      admin.email,
      admin.password,
      admin.createdAt,
      admin.updatedAt,
    );
  }

  async create(admin: Admin): Promise<Admin> {
    const created = await this.prisma.admin.create({
      data: {
        id: admin.id,
        email: admin.email,
        password: admin.password,
        createdAt: admin.createdAt,
        updatedAt: admin.updatedAt,
      },
    });

    return new Admin(
      created.id,
      created.email,
      created.password,
      created.createdAt,
      created.updatedAt,
    );
  }

  async update(admin: Admin): Promise<Admin> {
    const updated = await this.prisma.admin.update({
      where: { id: admin.id },
      data: {
        email: admin.email,
        password: admin.password,
        updatedAt: admin.updatedAt,
      },
    });

    return new Admin(
      updated.id,
      updated.email,
      updated.password,
      updated.createdAt,
      updated.updatedAt,
    );
  }
}