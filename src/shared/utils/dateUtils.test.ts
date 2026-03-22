import { describe, it, expect } from 'vitest';
import { formatDistanceToNow } from './dateUtils';

describe('formatDistanceToNow', () => {
  it('should format seconds correctly', () => {
    const now = new Date();
    const tenSecondsAgo = new Date(now.getTime() - 10000);
    expect(formatDistanceToNow(tenSecondsAgo)).toBe('10s');
  });

  it('should format minutes correctly', () => {
    const now = new Date();
    const fiveMinutesAgo = new Date(now.getTime() - 5 * 60 * 1000);
    expect(formatDistanceToNow(fiveMinutesAgo)).toBe('5m');
  });

  it('should format hours correctly', () => {
    const now = new Date();
    const twoHoursAgo = new Date(now.getTime() - 2 * 60 * 60 * 1000);
    expect(formatDistanceToNow(twoHoursAgo)).toBe('2h');
  });

  it('should format days correctly', () => {
    const now = new Date();
    const threeDaysAgo = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);
    expect(formatDistanceToNow(threeDaysAgo)).toBe('3d');
  });
});
