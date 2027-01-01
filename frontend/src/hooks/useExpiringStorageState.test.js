import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useExpiringStorageState } from './useExpiringStorageState';

const KEY = 'expiring-test';
const TTL = 6 * 60 * 60 * 1000;
const T0 = new Date('2027-01-01T00:00:00Z').getTime();

const store = (value, savedAt) => localStorage.setItem(KEY, JSON.stringify({ savedAt, value }));
const stored = () => JSON.parse(localStorage.getItem(KEY));
// テスト環境により、localStorageの実体はjsdomのStorageか、setupTests.jsのMemoryStorageになる。
// どちらでも効くよう、実体のプロトタイプへspyを付ける
const storageProto = () => Object.getPrototypeOf(localStorage);

describe('useExpiringStorageState (issue #2780)', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
    vi.setSystemTime(T0);
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('returns the default when nothing is stored, and writes nothing on mount', () => {
    const { result } = renderHook(() => useExpiringStorageState(KEY, { a: 1 }, TTL));
    expect(result.current[0]).toEqual({ a: 1 });
    expect(localStorage.getItem(KEY)).toBeNull();
  });

  it('restores a value that is still inside the retention time', () => {
    store({ a: 2 }, T0 - (TTL - 1));
    const { result } = renderHook(() => useExpiringStorageState(KEY, { a: 1 }, TTL));
    expect(result.current[0]).toEqual({ a: 2 });
  });

  it('discards a value exactly at the retention time, and removes it', () => {
    store({ a: 2 }, T0 - TTL);
    const { result } = renderHook(() => useExpiringStorageState(KEY, { a: 1 }, TTL));
    expect(result.current[0]).toEqual({ a: 1 });
    expect(localStorage.getItem(KEY)).toBeNull();
  });

  it('discards a value saved in the future (the device clock went back)', () => {
    store({ a: 2 }, T0 + 60_000);
    const { result } = renderHook(() => useExpiringStorageState(KEY, { a: 1 }, TTL));
    expect(result.current[0]).toEqual({ a: 1 });
  });

  it('does not extend the retention time just because the page was opened again', () => {
    const savedAt = T0 - 3 * 60 * 60 * 1000;
    store({ a: 2 }, savedAt);
    renderHook(() => useExpiringStorageState(KEY, { a: 1 }, TTL));
    expect(stored().savedAt).toBe(savedAt);
  });

  it('writes the value with a new time when it changes, so the retention counts from the last change', () => {
    store({ a: 2 }, T0 - 60_000);
    const { result } = renderHook(() => useExpiringStorageState(KEY, { a: 1 }, TTL));
    vi.setSystemTime(T0 + 1000);
    act(() => result.current[1]({ a: 3 }));
    expect(stored()).toEqual({ savedAt: T0 + 1000, value: { a: 3 } });
  });

  it('does not write again when the same value is set', () => {
    store({ a: 2 }, T0 - 60_000);
    const { result } = renderHook(() => useExpiringStorageState(KEY, { a: 1 }, TTL));
    vi.setSystemTime(T0 + 5000);
    act(() => result.current[1]({ a: 2 }));
    expect(stored().savedAt).toBe(T0 - 60_000);
  });

  it('supports the functional update form', () => {
    const { result } = renderHook(() => useExpiringStorageState(KEY, { n: 0 }, TTL));
    act(() => result.current[1]((prev) => ({ n: prev.n + 1 })));
    expect(result.current[0]).toEqual({ n: 1 });
    expect(stored().value).toEqual({ n: 1 });
  });

  it.each([
    ['broken JSON', '{oops'],
    ['not an object', '"text"'],
    ['no savedAt', JSON.stringify({ value: { a: 2 } })],
    ['savedAt is not a number', JSON.stringify({ savedAt: 'x', value: { a: 2 } })],
    ['no value', JSON.stringify({ savedAt: T0 })],
  ])('falls back to the default for a broken stored value (%s)', (_name, raw) => {
    localStorage.setItem(KEY, raw);
    const { result } = renderHook(() => useExpiringStorageState(KEY, { a: 1 }, TTL));
    expect(result.current[0]).toEqual({ a: 1 });
  });

  it('keeps working in memory when the write fails (quota, private mode), and warns only once per key', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.spyOn(storageProto(), 'setItem').mockImplementation(() => {
      throw new DOMException('full', 'QuotaExceededError');
    });
    const { result } = renderHook(() => useExpiringStorageState('quota-key', { n: 0 }, TTL));
    act(() => result.current[1]({ n: 1 }));
    act(() => result.current[1]({ n: 2 }));
    expect(result.current[0]).toEqual({ n: 2 });
    expect(warn).toHaveBeenCalledTimes(1);
  });

  it('keeps working when reading throws', () => {
    vi.spyOn(storageProto(), 'getItem').mockImplementation(() => {
      throw new Error('denied');
    });
    const { result } = renderHook(() => useExpiringStorageState(KEY, { a: 1 }, TTL));
    expect(result.current[0]).toEqual({ a: 1 });
  });
});
