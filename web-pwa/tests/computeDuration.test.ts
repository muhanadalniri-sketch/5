import { computeDuration } from '@/lib/dexie';
import { describe, it, expect } from 'vitest';

describe('computeDuration', () => {
  it('calculates days inclusive of start-end gap', () => {
    expect(computeDuration('2025-01-01', '2025-01-02')).toBe(1);
    expect(computeDuration('2025-01-01', '2025-01-05')).toBe(4);
  });
  it('handles invalid dates', () => {
    expect(computeDuration('bad', '2025-01-05')).toBeUndefined();
  });
  it('requires both dates', () => {
    expect(computeDuration('2025-01-01', undefined)).toBeUndefined();
  });
});
