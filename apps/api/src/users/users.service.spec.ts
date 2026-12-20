import { ConflictException } from '@nestjs/common';
import { PasswordHasher } from '../auth/password-hasher.js';
import { UsersRepository } from './users.repository.js';
import { UsersService } from './users.service.js';

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(() => {
    service = new UsersService(new UsersRepository(), new PasswordHasher());
  });

  it('creates a user with a hashed password and a lowercased email', async () => {
    const user = await service.create({
      name: 'Ana Souza',
      email: 'Ana@Example.com',
      password: 'a-strong-password',
    });

    expect(user.email).toBe('ana@example.com');
    expect(user.passwordHash).not.toBe('a-strong-password');
    expect(service.findById(user.id)).toBe(user);
  });

  it('rejects an email that is already registered', async () => {
    const dto = {
      name: 'Ana',
      email: 'ana@example.com',
      password: 'a-strong-password',
    };
    await service.create(dto);

    await expect(
      service.create({ ...dto, email: 'ANA@example.com' }),
    ).rejects.toBeInstanceOf(ConflictException);
  });
});
