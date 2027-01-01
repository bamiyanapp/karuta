import { describe, it, expect } from 'vitest';
import { buildStableFallbackUrl } from './stableFallbackUrl';

describe('buildStableFallbackUrl', () => {
  it('ends the path with a slash, because the CDN only appends index.html to a path ending with a slash (issue #2781)', () => {
    expect(buildStableFallbackUrl('')).toBe('/stable/');
  });

  it('keeps the query string (category selection etc.)', () => {
    expect(buildStableFallbackUrl('?category=foo&x=1')).toBe('/stable/?category=foo&x=1');
  });

  it('never produces /stable followed directly by a query', () => {
    expect(buildStableFallbackUrl('?a=1')).not.toMatch(/^\/stable\?/);
  });

  it('treats an undefined search as empty', () => {
    expect(buildStableFallbackUrl(undefined)).toBe('/stable/');
  });
});
