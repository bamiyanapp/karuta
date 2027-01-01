// iOSシミュレーターでの確認（issue #2294）のうち、macOSが無くてもテストできる判断と整形。
// xcrun等を呼び出す処理は、check.jsに置く

const STATUS_LABELS = { ok: '成功', failed: '失敗', skipped: '未実行' };

// "15.0"と"15.5"のような版番号を、数値として比べる
const compareVersions = (a, b) => a.localeCompare(b, 'en', { numeric: true });

export function readMinimumIosVersion(pbxprojText) {
  const versions = [...pbxprojText.matchAll(/IPHONEOS_DEPLOYMENT_TARGET = ([\d.]+);/g)].map((match) => match[1]);
  if (versions.length === 0) {
    throw new Error('Xcodeプロジェクトに IPHONEOS_DEPLOYMENT_TARGET がありません');
  }
  return versions.sort(compareVersions)[0];
}

// `xcrun simctl list runtimes --json` の結果から、使えるiOSのランタイムを版の順に返す
export function listIosRuntimes(simctlJson) {
  return simctlJson.runtimes
    .filter((runtime) => runtime.isAvailable && runtime.identifier.includes('.SimRuntime.iOS-'))
    .sort((a, b) => compareVersions(a.version, b.version));
}

export function findLatestRuntime(runtimes) {
  return runtimes.at(-1) ?? null;
}

// 最低対応版と同じメジャー版の、最低対応版以上のうち一番低いもの。無ければ、新しい版で代用しない
export function findMinimumRuntime(runtimes, minimumVersion) {
  const major = minimumVersion.split('.')[0];
  return (
    runtimes.find(
      (runtime) => runtime.version.split('.')[0] === major && compareVersions(runtime.version, minimumVersion) >= 0,
    ) ?? null
  );
}

export function selectDeviceTypeId(runtime) {
  const iphone = (runtime.supportedDeviceTypes ?? []).findLast((type) => type.productFamily === 'iPhone');
  if (!iphone) {
    throw new Error(`iOS ${runtime.version} で使えるiPhoneの機種がありません`);
  }
  return iphone.identifier;
}

export function isSuccessful(results) {
  return results.length > 0 && results.every((result) => result.launch === 'ok' && result.mainOperation === 'ok');
}

const formatSeconds = (value) => (value === undefined ? '-' : `${value}秒`);

// Job Summaryへ出すMarkdown。画像は、公開先のURLで埋め込む（スマホで見られるようにするため）
export function renderSummary({ results, imageBaseUrl, totalSeconds }) {
  const lines = [
    '### iOSシミュレーターでの確認',
    '',
    '| 対象 | iOS | 起動 | 主要操作 | ランタイム取得 | 端末の起動 | アプリの起動 | 主要操作の時間 |',
    '|---|---|---|---|---|---|---|---|',
  ];
  for (const result of results) {
    const { runtime, boot, launch, mainOperation } = result.seconds;
    lines.push(
      `| ${result.label} | ${result.osVersion} | ${STATUS_LABELS[result.launch]} | ${STATUS_LABELS[result.mainOperation]} | ` +
        `${[runtime, boot, launch, mainOperation].map(formatSeconds).join(' | ')} |`,
    );
  }
  lines.push('', `全体の所要時間: ${totalSeconds}秒`, '');

  const notes = results.flatMap((result) => result.notes.map((note) => `- ${result.label}: ${note.trim().replace(/\s+/g, ' ')}`));
  if (notes.length > 0) {
    lines.push(...notes, '');
  }

  for (const result of results) {
    for (const { file, caption } of result.screenshots) {
      const title = `${result.label}（iOS ${result.osVersion}）: ${caption}`;
      lines.push(`**${title}**`, '', `![${title}](${imageBaseUrl}/${file})`, '');
    }
  }
  return lines.join('\n');
}
