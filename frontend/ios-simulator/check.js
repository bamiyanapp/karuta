// iOSシミュレーターで、最低対応OSと最新OSの2環境に、アプリの起動と主要操作を確認する（issue #2294）。
// macOS（Xcode・Maestroあり）で、frontend/をカレントディレクトリにして実行する。
//   node ios-simulator/check.js --app <App.appのパス> --out <結果の出力先>
// 環境変数: MAESTRO_BIN（maestroの実行ファイル）、IMAGE_BASE_URL（画像の公開先）
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { parseArgs } from 'node:util';
import {
  findLatestRuntime,
  findMinimumRuntime,
  isSuccessful,
  listIosRuntimes,
  readMinimumIosVersion,
  renderSummary,
  selectDeviceTypeId,
} from './lib.js';

const BUNDLE_ID = 'app.bamiyanapp.karuta';
const XCRUN = '/usr/bin/xcrun';
const XCODEBUILD = '/usr/bin/xcodebuild';
const MINUTE = 60_000;
// 起動してすぐ落ちる場合を見つけるため、少し待ってからプロセスの有無を見る
const SETTLE_MS = 15_000;

const { values: args } = parseArgs({ options: { app: { type: 'string' }, out: { type: 'string' } } });
if (!args.app || !args.out) {
  throw new Error('使い方: node ios-simulator/check.js --app <App.app> --out <出力先>');
}
const appPath = path.resolve(args.app);
const outDir = path.resolve(args.out);
const flowPath = path.resolve('ios-simulator/main-flow.yaml');

// 1つのコマンドが固まっても、ジョブ全体を使い切らないように、必ず時間の上限を付ける
const run = (command, commandArgs, { timeout = 5 * MINUTE, stdio = 'pipe' } = {}) =>
  execFileSync(command, commandArgs, { encoding: 'utf8', timeout, stdio });
const simctl = (commandArgs, options) => run(XCRUN, ['simctl', ...commandArgs], options);
const elapsedSeconds = (startedAt) => Math.round((Date.now() - startedAt) / 1000);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const availableRuntimes = () => listIosRuntimes(JSON.parse(simctl(['list', 'runtimes', '--json'])));

// 最低対応版のランタイムは、macOSランナーに入っていないことが多いため、取得を試みる
function prepareMinimumRuntime(minimumVersion, result) {
  const installed = findMinimumRuntime(availableRuntimes(), minimumVersion);
  if (installed) return installed;
  const startedAt = Date.now();
  try {
    run(XCODEBUILD, ['-downloadPlatform', 'iOS', '-buildVersion', minimumVersion], {
      timeout: 25 * MINUTE,
      stdio: 'inherit',
    });
  } catch (error) {
    result.notes.push(`ランタイムの取得に失敗しました（${error.message}）`);
  }
  result.seconds.runtime = elapsedSeconds(startedAt);
  return findMinimumRuntime(availableRuntimes(), minimumVersion);
}

function takeScreenshot(udid, result, name, caption) {
  const file = `${name}.png`;
  try {
    simctl(['io', udid, 'screenshot', path.join(outDir, file)]);
    result.screenshots.push({ file, caption });
  } catch (error) {
    result.notes.push(`画面の撮影に失敗しました（${error.message}）`);
  }
}

async function checkLaunch(udid, key, result) {
  const startedAt = Date.now();
  // インストールや起動で例外になった場合も、「未実行」ではなく「失敗」にする
  result.launch = 'failed';
  simctl(['install', udid, appPath]);
  simctl(['launch', udid, BUNDLE_ID]);
  await sleep(SETTLE_MS);
  result.seconds.launch = elapsedSeconds(startedAt);
  takeScreenshot(udid, result, `${key}-launch`, '起動直後');
  const processes = simctl(['spawn', udid, 'launchctl', 'list']);
  result.launch = processes.includes(`UIKitApplication:${BUNDLE_ID}`) ? 'ok' : 'failed';
}

function checkMainOperation(udid, key, result) {
  const startedAt = Date.now();
  try {
    run(process.env.MAESTRO_BIN || 'maestro', ['--device', udid, 'test', flowPath], {
      timeout: 10 * MINUTE,
      stdio: 'inherit',
    });
    result.mainOperation = 'ok';
  } catch (error) {
    result.mainOperation = 'failed';
    result.notes.push(`主要操作の確認に失敗しました（詳細は実行の記録を参照。${error.message}）`);
  }
  result.seconds.mainOperation = elapsedSeconds(startedAt);
  takeScreenshot(udid, result, `${key}-after-operation`, '主要操作の後');
}

async function checkRuntime(runtime, key, result) {
  result.osVersion = runtime.version;
  const startedAt = Date.now();
  const udid = simctl(['create', `karuta-${key}`, selectDeviceTypeId(runtime), runtime.identifier]).trim();
  try {
    simctl(['bootstatus', udid, '-b'], { timeout: 10 * MINUTE });
    result.seconds.boot = elapsedSeconds(startedAt);
    await checkLaunch(udid, key, result);
    checkMainOperation(udid, key, result);
  } finally {
    simctl(['delete', udid]);
  }
}

const startedAt = Date.now();
fs.mkdirSync(outDir, { recursive: true });
const minimumVersion = readMinimumIosVersion(fs.readFileSync('ios/App/App.xcodeproj/project.pbxproj', 'utf8'));

const targets = [
  { key: 'latest', label: '最新OS', osVersion: '不明', findRuntime: () => findLatestRuntime(availableRuntimes()) },
  {
    key: 'min',
    label: '最低対応OS',
    osVersion: minimumVersion,
    findRuntime: (result) => prepareMinimumRuntime(minimumVersion, result),
  },
];

const results = [];
const writeSummary = () => {
  const summary = renderSummary({
    results,
    imageBaseUrl: process.env.IMAGE_BASE_URL || '.',
    totalSeconds: elapsedSeconds(startedAt),
  });
  fs.writeFileSync(path.join(outDir, 'summary.md'), summary);
  return summary;
};

// 片方のOSで失敗しても、もう片方は確認する。同時に動かすと時間の計測がぶれるため、順に行う
for (const { key, label, osVersion, findRuntime } of targets) {
  const result = { label, osVersion, launch: 'skipped', mainOperation: 'skipped', seconds: {}, screenshots: [], notes: [] };
  results.push(result);
  try {
    const runtime = findRuntime(result);
    if (runtime) {
      await checkRuntime(runtime, key, result);
    } else {
      result.notes.push('ランタイムを入手できず、確認できませんでした');
    }
  } catch (error) {
    result.notes.push(`確認の途中で失敗しました（${error.message}）`);
  }
  // 時間切れで打ち切られても、終わったOSの結果が残るように、1つ終わるたびに書く
  writeSummary();
}

process.stdout.write(`${writeSummary()}\n`);
process.exitCode = isSuccessful(results) ? 0 : 1;
