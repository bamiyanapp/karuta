import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

// issue #2781: CloudFront Function（karuta-bg-viewer-request）の、パスの書き換えを固定する。
// 関数のコードは、infra/serverless.ymlへ埋め込まれている。ここでは、その文字列を取り出し、
// cloudfrontモジュール（KVS）だけを差し替えて、そのまま実行する。
// 置き場所: CIが実行するテストは、frontend・backendのvitestだけのため、backendへ置く

function extractFunctionCode(resourceName) {
  const lines = readFileSync(new URL('../infra/serverless.yml', import.meta.url), 'utf8').split('\n');
  const start = lines.findIndex((line) => line.trim() === `${resourceName}:`);
  expect(start, `${resourceName} が見つかりません`).toBeGreaterThanOrEqual(0);
  const codeLine = lines.findIndex((line, index) => index > start && /^\s+FunctionCode: \|\s*$/.test(line));
  expect(codeLine, 'FunctionCode が見つかりません').toBeGreaterThan(start);
  const indent = lines[codeLine + 1].match(/^\s*/)[0].length;
  const body = [];
  for (let i = codeLine + 1; i < lines.length; i += 1) {
    const line = lines[i];
    if (line.trim() !== '' && line.match(/^\s*/)[0].length < indent) break;
    body.push(line.slice(indent));
  }
  return body.join('\n');
}

// import文（CloudFront Functionsの記法）を外し、cfを引数で渡して、handlerを取り出す
function loadHandler(kvs) {
  const code = extractFunctionCode('ViewerRequestFunction').replace(/^import cf from 'cloudfront';\s*$/m, '');
  const cf = {
    kvs: () => ({
      get: async (key) => {
        if (!(key in kvs)) throw new Error('KeyNotFound');
        return kvs[key];
      },
    }),
  };
  // 関数のコード（リポジトリ内の文字列）を、隔離した文脈で実行し、最後の式のhandlerを受け取る
  // eslint-disable-next-line sonarjs/code-eval -- 実行するのは、このリポジトリのinfra/serverless.ymlの文字列だけ。外部の入力は使わない
  return runInNewContext(`${code}\nhandler;`, { cf });
}

const run = async ({ uri, cookie, kvs = {} }) => {
  const handler = loadHandler(kvs);
  const request = {
    uri,
    querystring: { category: { value: 'foo' } },
    headers: {},
    cookies: cookie ? { canary: { value: cookie } } : {},
  };
  return handler({ request });
};

describe('CloudFront Function karuta-bg-viewer-request（issue #2781）', () => {
  it("末尾に/の無い'/stable'は、S3に無いキー'stable'（AccessDenied）ではなく、index.htmlを返す", async () => {
    const result = await run({ uri: '/stable' });
    expect(result.uri).toBe('/stable/index.html');
    expect(result.headers['x-bg-new-assignment']).toEqual({ value: 'stable' });
  });

  it("'/stable'のクエリ文字列を保つ", async () => {
    const result = await run({ uri: '/stable' });
    expect(result.querystring).toEqual({ category: { value: 'foo' } });
  });

  it("'/stable/'は、index.htmlを返す", async () => {
    expect((await run({ uri: '/stable/' })).uri).toBe('/stable/index.html');
  });

  it('stableを明示したアセットのパスは、そのまま通す', async () => {
    expect((await run({ uri: '/stable/assets/app.js' })).uri).toBe('/stable/assets/app.js');
  });

  it("カナリーがあるとき、末尾に/の無い'/canary'も、index.htmlを返す", async () => {
    expect((await run({ uri: '/canary', kvs: { canary_exists: 'true' } })).uri).toBe('/canary/index.html');
  });

  it("カナリーが無いとき、'/canary'は、stableのindex.htmlへ切り替える", async () => {
    const result = await run({ uri: '/canary', kvs: { canary_exists: 'false' } });
    expect(result.uri).toBe('/stable/index.html');
    expect(result.headers['x-bg-new-assignment']).toEqual({ value: 'stable' });
  });

  it("'/'は、Cookieの振り分け先のindex.htmlを返す", async () => {
    expect((await run({ uri: '/', cookie: 'stable' })).uri).toBe('/stable/index.html');
    expect((await run({ uri: '/', cookie: 'canary' })).uri).toBe('/canary/index.html');
  });

  it('アセットの要求は、Cookieの振り分け先へ書き換える', async () => {
    expect((await run({ uri: '/assets/app.js', cookie: 'stable' })).uri).toBe('/stable/assets/app.js');
  });

  it('force_stableが有効なときは、canaryのCookieがあっても、stableへ振り分ける', async () => {
    const result = await run({ uri: '/', cookie: 'canary', kvs: { force_stable: 'true' } });
    expect(result.uri).toBe('/stable/index.html');
  });

  it("'stable'で始まるだけのパスは、明示の指定とみなさない", async () => {
    expect((await run({ uri: '/stablefoo', cookie: 'stable' })).uri).toBe('/stable/stablefoo');
  });
});
