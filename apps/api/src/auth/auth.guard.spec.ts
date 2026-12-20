import { UnauthorizedException } from '@nestjs/common';
import type { ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { AuthGuard } from './auth.guard.js';
import { IS_PUBLIC_KEY } from './public.decorator.js';

describe('AuthGuard', () => {
  const jwtService = new JwtService({
    secret: 'test-secret-with-at-least-32-characters',
  });

  function setup(isPublic: boolean, authorization?: string) {
    const request: { headers: Record<string, string>; user?: unknown } = {
      headers: authorization ? { authorization } : {},
    };
    const context = {
      getHandler: () => setup,
      getClass: () => AuthGuard,
      switchToHttp: () => ({ getRequest: () => request }),
    } as unknown as ExecutionContext;
    const reflector = new Reflector();
    vi.spyOn(reflector, 'getAllAndOverride').mockImplementation((key) =>
      key === IS_PUBLIC_KEY ? isPublic : undefined,
    );
    return { guard: new AuthGuard(jwtService, reflector), context, request };
  }

  it('lets a public route through without a token', async () => {
    const { guard, context } = setup(true);
    await expect(guard.canActivate(context)).resolves.toBe(true);
  });

  it('rejects a request without a token', async () => {
    const { guard, context } = setup(false);
    await expect(guard.canActivate(context)).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });

  it('rejects an invalid token', async () => {
    const { guard, context } = setup(false, 'Bearer not-a-jwt');
    await expect(guard.canActivate(context)).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });

  it('accepts a valid token and exposes its payload', async () => {
    const token = await jwtService.signAsync({
      sub: 'user-1',
      email: 'a@b.co',
    });
    const { guard, context, request } = setup(false, `Bearer ${token}`);

    await expect(guard.canActivate(context)).resolves.toBe(true);
    expect(request.user).toMatchObject({ sub: 'user-1', email: 'a@b.co' });
  });
});
