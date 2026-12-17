import { describe, expect, it } from 'vitest';
import { pickFields } from './pickFields.js';

describe('pickFields', () => {
  it('returns subset object containing only requested keys', () => {
    const user = { id: '1', name: 'Elena', passwordHash: 'secret' };
    expect(pickFields(user, ['id', 'name'])).toEqual({ id: '1', name: 'Elena' });
  });
});
