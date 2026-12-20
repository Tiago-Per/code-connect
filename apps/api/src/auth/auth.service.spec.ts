import { UnauthorizedException } from '@nestjs/common';
import type { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { UsersRepository } from '../users/users.repository.js';
import { UsersService } from '../users/users.service.js';
import { AuthService } from './auth.service.js';
import { PasswordHasher } from './password-hasher.js';

describe('AuthService', () => {
  const jwtService = new JwtService({
    secret: 'test-secret-with-at-least-32-characters',
  });
  const config = { get: () => 3600 } as unknown as ConfigService;
  let service: AuthService;

  beforeEach(async () => {
    const hasher = new PasswordHasher();
    const users = new UsersService(new UsersRepository(), hasher);
    await users.create({
      name: 'Ana',
      email: 'ana@example.com',
      password: 'a-strong-password',
    });
    service = new AuthService(users, hasher, jwtService, config);
  });

  it('returns a token for valid credentials', async () => {
    const result = await service.signIn('Ana@Example.com', 'a-strong-password');

    expect(result.tokenType).toBe('Bearer');
    expect(result.expiresIn).toBe(3600);
    const payload = await jwtService.verifyAsync(result.accessToken);
    expect(payload.email).toBe('ana@example.com');
  });

  it('rejects an unknown email', async () => {
    await expect(
      service.signIn('nobody@example.com', 'a-strong-password'),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('rejects a wrong password', async () => {
    await expect(
      service.signIn('ana@example.com', 'wrong-password'),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });
});
