import { PasswordHasher } from './password-hasher.js';

describe('PasswordHasher', () => {
  const hasher = new PasswordHasher();

  it('verifies the password it hashed', async () => {
    const hash = await hasher.hash('correct-horse');
    expect(hash).not.toContain('correct-horse');
    await expect(hasher.verify('correct-horse', hash)).resolves.toBe(true);
  });

  it('rejects a wrong password', async () => {
    const hash = await hasher.hash('correct-horse');
    await expect(hasher.verify('wrong-horse', hash)).resolves.toBe(false);
  });

  it('rejects a malformed stored hash', async () => {
    await expect(hasher.verify('anything', 'not-a-hash')).resolves.toBe(false);
  });
});
