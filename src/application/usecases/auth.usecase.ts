import { Injectable, UnauthorizedException, Inject } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { AdminRepository } from '../../domain/repositories/admin.repository';
import { LoginDto, AuthResponseDto } from '../dtos/auth.dto';

@Injectable()
export class AuthUseCase {
  constructor(
    @Inject('AdminRepository') private adminRepository: AdminRepository,
    private jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto): Promise<AuthResponseDto> {
    const { email, password } = loginDto;

    // Buscar admin por email
    const admin = await this.adminRepository.findByEmail(email);
    if (!admin) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    // Verificar senha
    const isPasswordValid = await bcrypt.compare(password, admin.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    // Gerar token JWT
    const payload = { sub: admin.id, email: admin.email };
    const access_token = this.jwtService.sign(payload);

    return {
      access_token,
      token_type: 'Bearer',
      expires_in: 3600, // 1 hora
    };
  }

  async validateUser(id: string): Promise<any> {
    const admin = await this.adminRepository.findById(id);
    if (!admin) {
      return null;
    }

    const { password, ...result } = admin;
    return result;
  }
}