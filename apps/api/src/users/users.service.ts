import { ConflictException, Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { PasswordHasher } from '../auth/password-hasher.js';
import type { CreateUserDto } from './dto/create-user.dto.js';
import type { User } from './user.entity.js';
import { UsersRepository } from './users.repository.js';

@Injectable()
export class UsersService {
  constructor(
    private readonly repository: UsersRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async create(dto: CreateUserDto): Promise<User> {
    const email = dto.email.toLowerCase();
    if (this.repository.findByEmail(email)) {
      throw new ConflictException('Email already registered');
    }
    return this.repository.create({
      id: randomUUID(),
      name: dto.name.trim(),
      email,
      passwordHash: await this.passwordHasher.hash(dto.password),
      createdAt: new Date(),
    });
  }

  findByEmail(email: string): User | undefined {
    return this.repository.findByEmail(email);
  }

  findById(id: string): User | undefined {
    return this.repository.findById(id);
  }
}
