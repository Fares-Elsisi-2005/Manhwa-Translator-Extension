import { describe, it, expect } from 'vitest';
import { SessionStatus } from './types.js';

describe('Shared Types', () => {
  it('should have SessionStatus enum defined', () => {
    expect(SessionStatus).toBeDefined();
    expect(SessionStatus.PREPARING).toBe('PREPARING');
    expect(SessionStatus.COMPLETED).toBe('COMPLETED');
  });
});
