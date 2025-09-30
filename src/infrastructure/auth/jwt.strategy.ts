import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AuthUseCase } from '../../application/usecases/auth.usecase';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private authUseCase: AuthUseCase) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'jwt_secret_super_seguro_mude_em_producao',
    });
  }

  async validate(payload: any) {
    const user = await this.authUseCase.validateUser(payload.sub);
    return user;
  }
}