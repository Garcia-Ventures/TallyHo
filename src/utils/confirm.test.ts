import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('react-native', () => ({
  Platform: { OS: 'web' },
  Alert: { alert: vi.fn() },
}));

describe('confirmAction', () => {
  const originalConfirm = window.confirm;

  beforeEach(() => {
    window.confirm = vi.fn(() => true);
  });

  afterEach(() => {
    window.confirm = originalConfirm;
  });

  it('uses window.confirm on web', async () => {
    const { confirmAction } = await import('./confirm');
    const result = await confirmAction('End match?', 'Archive the match.', 'End Match');
    expect(window.confirm).toHaveBeenCalledWith('End match?\n\nArchive the match.');
    expect(result).toBe(true);
  });
});
