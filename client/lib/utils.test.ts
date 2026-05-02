import { describe, it, expect } from 'vitest';
import { cn, formatDate, formatDay, getDaysOfWeek } from './utils';

describe('cn', () => {
  it('should merge class names', () => {
    expect(cn('foo', 'bar')).toBe('foo bar');
  });

  it('should handle conditional classes', () => {
    expect(cn('foo', false && 'bar', 'baz')).toBe('foo baz');
  });
});

describe('formatDate', () => {
  it('should format date as yyyy-MM-dd', () => {
    expect(formatDate(new Date('2026-05-01'))).toBe('2026-05-01');
  });
});

describe('formatDay', () => {
  it('should return day name in French', () => {
    const result = formatDay('2026-05-04'); // Monday
    expect(result.day).toBe('Lundi');
    expect(result.numb).toBe('04');
  });
});

describe('getDaysOfWeek', () => {
  it('should return 7 days starting from Monday', () => {
    const days = getDaysOfWeek(new Date('2026-05-04'));
    expect(days).toHaveLength(7);
    expect(days[0].day).toBe('Lundi');
    expect(days[6].day).toBe('Dimanche');
  });
});
