import { act, render } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';

import { homeUnit } from './webAds';
import { WebAdSlot } from './WebAdSlot.web';

vi.mock('../services/analytics', () => ({ trackEvent: vi.fn() }));

const client = 'ca-pub-1234567890123456';
const slot = '1234567890';
const host = 'tallyho.gventureshq.com';

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it('requires production, explicit enablement and both valid IDs', () => {
  expect(homeUnit(host, 'true', client, slot)).toEqual({ client, slot });
  expect(homeUnit('localhost', 'true', client, slot)).toBeNull();
  expect(homeUnit(host, undefined, client, slot)).toBeNull();
  expect(homeUnit(host, 'true', 'invalid', slot)).toBeNull();
  expect(homeUnit(host, 'true', client)).toBeNull();
});

it('recovers from script failure, keeps filled units and falls back only once per failed request', async () => {
  vi.useFakeTimers();
  const push = vi.fn();
  vi.stubGlobal('adsbygoogle', { push });
  const fallback = vi.fn();
  const mount = () =>
    render(<WebAdSlot placement="home" client={client} unitId={slot} onUnavailable={fallback} />);
  const script = () => document.querySelector<HTMLScriptElement>('script[src*="adsbygoogle.js"]')!;
  const blocked = mount();
  await act(async () => {
    script().dispatchEvent(new Event('error'));
  });
  expect(fallback).toHaveBeenCalledTimes(1);
  blocked.unmount();

  const filled = mount();
  await act(async () => {
    script().dispatchEvent(new Event('load'));
  });
  expect(push).toHaveBeenCalledTimes(1);
  await act(async () => {
    filled.container.querySelector('ins')!.setAttribute('data-ad-status', 'filled');
  });
  vi.advanceTimersByTime(16000);
  expect(fallback).toHaveBeenCalledTimes(1);
  filled.unmount();

  const empty = mount();
  await act(async () => {
    empty.container.querySelector('ins')!.setAttribute('data-ad-status', 'unfilled');
  });
  vi.advanceTimersByTime(16000);
  expect(fallback).toHaveBeenCalledTimes(2);
  empty.unmount();

  const stalled = mount();
  await act(async () => vi.advanceTimersByTimeAsync(16000).then(() => undefined));
  expect(fallback).toHaveBeenCalledTimes(3);
  stalled.unmount();
  script().remove();
});
