import { describe, expect, it } from 'vitest';
import { validateEmail } from '@/lib/newsletter';

describe('validateEmail', () => {
  it('accepts and normalises valid addresses', () => {
    expect(validateEmail('  Name.Surname+tag@Example.co.uk ')).toEqual({ ok: true, email: 'name.surname+tag@example.co.uk' });
  });

  it.each(['', '   ', 'plainaddress', 'a@b', 'a@b.c', 'a b@example.com', 'a@@example.com', 'a..b@example.com', 42, null])(
    'rejects %j',
    (value) => {
      expect(validateEmail(value).ok).toBe(false);
    },
  );

  it('rejects addresses that are too long', () => {
    expect(validateEmail(`${'a'.repeat(250)}@example.com`).ok).toBe(false);
  });
});
