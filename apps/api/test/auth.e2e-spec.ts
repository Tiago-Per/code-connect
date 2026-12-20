import { ValidationPipe } from '@nestjs/common';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('Users and auth (e2e)', () => {
  let app: INestApplication<App>;
  const credentials = {
    name: 'Ana Souza',
    email: 'ana@example.com',
    password: 'a-strong-password',
  };

  beforeEach(async () => {
    process.env.JWT_SECRET = 'test-secret-with-at-least-32-characters';
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  const signUp = (body: object = credentials) =>
    request(app.getHttpServer()).post('/users').send(body);

  const logIn = (overrides: object = {}) =>
    request(app.getHttpServer())
      .post('/auth/tokens')
      .send({
        email: credentials.email,
        password: credentials.password,
        ...overrides,
      });

  it('signs up a user', async () => {
    const response = await signUp().expect(201);

    expect(response.headers.location).toBe(`/users/${response.body.id}`);
    expect(response.body).toMatchObject({
      name: 'Ana Souza',
      email: 'ana@example.com',
    });
    expect(response.body).not.toHaveProperty('password');
    expect(response.body).not.toHaveProperty('passwordHash');
  });

  it('rejects a duplicate email', async () => {
    await signUp().expect(201);
    await signUp().expect(409);
  });

  it('rejects an invalid body', async () => {
    await signUp({
      ...credentials,
      email: 'not-an-email',
      password: 'short',
    }).expect(400);
  });

  it('logs in and reads the logged in user', async () => {
    await signUp().expect(201);

    const login = await logIn().expect(200);
    expect(login.body).toMatchObject({ tokenType: 'Bearer', expiresIn: 3600 });

    const me = await request(app.getHttpServer())
      .get('/users/me')
      .set('Authorization', `Bearer ${login.body.accessToken}`)
      .expect(200);

    expect(me.headers['cache-control']).toBe('no-store');
    expect(me.body).toMatchObject({
      name: 'Ana Souza',
      email: 'ana@example.com',
    });
    expect(me.body).not.toHaveProperty('passwordHash');
  });

  it('rejects a wrong password', async () => {
    await signUp().expect(201);
    await logIn({ password: 'wrong-password' }).expect(401);
  });

  it('requires a token on /users/me', async () => {
    await request(app.getHttpServer()).get('/users/me').expect(401);
  });
});
