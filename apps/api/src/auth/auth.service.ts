import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service.js';
import type { AccessTokenResponseDto } from './dto/access-token-response.dto.js';
import type { JwtPayload } from './jwt-payload.js';
import { PasswordHasher } from './password-hasher.js';

@Injectable()
export class AuthService {
  private dummyHash?: Promise<string>;

  constructor(
    private readonly usersService: UsersService,
    private readonly passwordHasher: PasswordHasher,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
  ) {}

  async signIn(
    email: string,
    password: string,
  ): Promise<AccessTokenResponseDto> {
    const user = this.usersService.findByEmail(email.toLowerCase());
    // Verify against a dummy hash when the email is unknown, so the response
    // time does not reveal whether the account exists.
    this.dummyHash ??= this.passwordHasher.hash('dummy-password');
    const valid = await this.passwordHasher.verify(
      password,
      user?.passwordHash ?? (await this.dummyHash),
    );
    if (!user || !valid) throw new UnauthorizedException('Invalid credentials');

    const payload: JwtPayload = { sub: user.id, email: user.email };
    return {
      accessToken: await this.jwtService.signAsync(payload),
      tokenType: 'Bearer',
      expiresIn: Number(this.config.get('JWT_EXPIRES_IN', 3600)),
    };
  }
}
