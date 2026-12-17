import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { readYamlList } from '../dev-standards/shared/config/readYamlList.js';
import { ALLOWED_ORIGINS, resolveAllowedOrigin } from './cors';

describe('cors', () => {
  it('許可オリジンの一覧が、serverless.ymlのcustom.allowedOriginsと一致する（issue #2185）', () => {
    const yml = readFileSync(new URL('./serverless.yml', import.meta.url), 'utf8');
    const origins = readYamlList(yml, 'allowedOrigins');
    expect(ALLOWED_ORIGINS).toEqual(origins);
  });

  it('許可されたオリジンはそのまま返し、それ以外は先頭の本番オリジンを返す', () => {
    expect(resolveAllowedOrigin({ headers: { origin: 'http://localhost:5173' } })).toBe('http://localhost:5173');
    expect(resolveAllowedOrigin({ headers: { Origin: 'https://evil.example' } })).toBe(ALLOWED_ORIGINS[0]);
    expect(resolveAllowedOrigin({})).toBe(ALLOWED_ORIGINS[0]);
  });
});
