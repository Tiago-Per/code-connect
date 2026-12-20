import { Injectable } from '@nestjs/common';
import type { User } from './user.entity.js';

@Injectable()
export class UsersRepository {
  private readonly users: User[] = [];

  create(user: User): User {
    this.users.push(user);
    return user;
  }

  findByEmail(email: string): User | undefined {
    const normalized = email.toLowerCase();
    return this.users.find((user) => user.email === normalized);
  }

  findById(id: string): User | undefined {
    return this.users.find((user) => user.id === id);
  }
}
