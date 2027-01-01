import { describe, it, expect } from 'vitest';
import {
  readMinimumIosVersion,
  listIosRuntimes,
  findMinimumRuntime,
  findLatestRuntime,
  selectDeviceTypeId,
  isSuccessful,
  renderSummary,
} from './lib.js';

const runtime = (version, extra = {}) => ({
  identifier: `com.apple.CoreSimulator.SimRuntime.iOS-${version.replaceAll('.', '-')}`,
  version,
  isAvailable: true,
  supportedDeviceTypes: [],
  ...extra,
});

const okResult = {
  label: '最低対応OS',
  osVersion: '15.0',
  launch: 'ok',
  mainOperation: 'ok',
  seconds: { runtime: 120, boot: 40, launch: 20, mainOperation: 60 },
  screenshots: [{ file: 'min-launch.png', caption: '起動直後' }],
  notes: [],
};

describe('readMinimumIosVersion', () => {
  it('Xcodeプロジェクトの指定のうち、一番低い版を返す', () => {
    const text = 'IPHONEOS_DEPLOYMENT_TARGET = 16.0;\n\t\tIPHONEOS_DEPLOYMENT_TARGET = 15.0;';
    expect(readMinimumIosVersion(text)).toBe('15.0');
  });

  it('指定が無ければ、例外にする', () => {
    expect(() => readMinimumIosVersion('')).toThrow('IPHONEOS_DEPLOYMENT_TARGET');
  });
});

describe('ランタイムの選択', () => {
  const json = {
    runtimes: [
      runtime('18.5'),
      runtime('26.6'),
      runtime('27.0', { isAvailable: false }),
      runtime('15.5'),
      { identifier: 'com.apple.CoreSimulator.SimRuntime.watchOS-30-0', version: '30.0', isAvailable: true },
    ],
  };

  it('使えるiOSのランタイムだけを、版の順に返す', () => {
    expect(listIosRuntimes(json).map((r) => r.version)).toEqual(['15.5', '18.5', '26.6']);
  });

  it('最新は、使える中で一番新しい版', () => {
    expect(findLatestRuntime(listIosRuntimes(json)).version).toBe('26.6');
  });

  it('最低対応は、最低対応版と同じメジャー版の中から選ぶ', () => {
    expect(findMinimumRuntime(listIosRuntimes(json), '15.0').version).toBe('15.5');
  });

  it('同じメジャー版が無ければ、新しい版で代用せず、nullを返す', () => {
    expect(findMinimumRuntime(listIosRuntimes({ runtimes: [runtime('18.5')] }), '15.0')).toBeNull();
  });

  it('最低対応版より低い版は、選ばない', () => {
    expect(findMinimumRuntime(listIosRuntimes({ runtimes: [runtime('15.0')] }), '15.4')).toBeNull();
  });
});

describe('selectDeviceTypeId', () => {
  it('ランタイムが対応するiPhoneのうち、一覧の最後を選ぶ', () => {
    const target = runtime('26.6', {
      supportedDeviceTypes: [
        { identifier: 'iPhone-16', productFamily: 'iPhone' },
        { identifier: 'iPhone-17', productFamily: 'iPhone' },
        { identifier: 'iPad-Pro', productFamily: 'iPad' },
      ],
    });
    expect(selectDeviceTypeId(target)).toBe('iPhone-17');
  });

  it('iPhoneが無ければ、例外にする', () => {
    expect(() => selectDeviceTypeId(runtime('26.6'))).toThrow('iPhone');
  });
});

describe('isSuccessful', () => {
  it('全OSで起動と主要操作が成功したときだけ、成功', () => {
    expect(isSuccessful([okResult, okResult])).toBe(true);
    expect(isSuccessful([okResult, { ...okResult, mainOperation: 'failed' }])).toBe(false);
    expect(isSuccessful([{ ...okResult, launch: 'skipped' }])).toBe(false);
    expect(isSuccessful([])).toBe(false);
  });
});

describe('renderSummary', () => {
  it('OSごとの結果・所要時間・画像を出す', () => {
    const markdown = renderSummary({ results: [okResult], imageBaseUrl: 'https://example.com/run', totalSeconds: 300 });
    expect(markdown).toContain('| 最低対応OS | 15.0 | 成功 | 成功 | 120秒 | 40秒 | 20秒 | 60秒 |');
    expect(markdown).toContain('全体の所要時間: 300秒');
    expect(markdown).toContain('![最低対応OS（iOS 15.0）: 起動直後](https://example.com/run/min-launch.png)');
  });

  it('複数行のエラー文は、箇条書きが崩れないように1行にする', () => {
    const markdown = renderSummary({
      results: [{ ...okResult, notes: ['Command failed\n  詳細の行\n'] }],
      imageBaseUrl: '',
      totalSeconds: 10,
    });
    expect(markdown).toContain('- 最低対応OS: Command failed 詳細の行\n');
  });

  it('実行できなかった項目は、理由を添えて出す', () => {
    const markdown = renderSummary({
      results: [
        {
          label: '最低対応OS',
          osVersion: '15.0',
          launch: 'skipped',
          mainOperation: 'skipped',
          seconds: {},
          screenshots: [],
          notes: ['ランタイムを入手できませんでした'],
        },
      ],
      imageBaseUrl: '',
      totalSeconds: 10,
    });
    expect(markdown).toContain('| 最低対応OS | 15.0 | 未実行 | 未実行 | - | - | - | - |');
    expect(markdown).toContain('- 最低対応OS: ランタイムを入手できませんでした');
  });
});
