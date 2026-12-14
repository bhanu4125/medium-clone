import { describe, expect, it } from 'vitest';
import { hashPassword, verifyPassword } from './password.js';

describe('password utilities', () => {
  it('hashes a password and verifies the matching plaintext', async () => {
    const hash = await hashPassword('EditorialCraft2026!');
    expect(hash).not.toBe('EditorialCraft2026!');
    expect(await verifyPassword('EditorialCraft2026!', hash)).toBe(true);
    expect(await verifyPassword('WrongPassword!', hash)).toBe(false);
  });
});

