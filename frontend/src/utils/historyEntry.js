// issue #2781: 読み上げ済みの履歴（historyByCategory）へ、札の取得結果をそのまま入れると、
// 音声データ（audioData、base64）まで保存されていた。札を読むたびに履歴が膨らみ、
// sessionStorageの容量の上限（およそ5MB）を超えると、書き込みの例外でErrorBoundaryが
// 作動し、使い続けられなくなる。履歴の表示・詳細画面の呼び出し・経過時間の集計は、
// id・category・phrase・level・winner・elapsedTimeなどの小さな項目しか使わない。
// 再生し直すための音声は、メモリ上のcurrentPhraseが持つ

// 履歴へ入れる形へ変える。音声データを取り除く（元のオブジェクトは変えない）
export function toHistoryEntry(phraseData) {
  if (!phraseData || typeof phraseData !== 'object' || !('audioData' in phraseData)) {
    return phraseData;
  }
  return Object.fromEntries(Object.entries(phraseData).filter(([key]) => key !== 'audioData'));
}

// 保存済みの履歴を、読み込みのときに掃除する。修正前に保存された音声入りの項目を取り除く。
// 壊れた値は空にする。掃除する所が無ければ同じ参照を返し、再描画や再書き込みを起こさない
export function sanitizeHistoryByCategory(stored) {
  if (!stored || typeof stored !== 'object' || Array.isArray(stored)) {
    return {};
  }
  let changed = false;
  const result = {};
  for (const [categoryKey, list] of Object.entries(stored)) {
    if (!Array.isArray(list)) {
      changed = true;
      continue;
    }
    const cleaned = list.filter((entry) => entry && typeof entry === 'object').map(toHistoryEntry);
    if (cleaned.length !== list.length || cleaned.some((entry, index) => entry !== list[index])) {
      changed = true;
    }
    result[categoryKey] = cleaned;
  }
  return changed ? result : stored;
}

// issue #2780: 履歴の保存先を、sessionStorageから、期限つきのlocalStorageへ移した。
// 旧版がsessionStorageへ残した履歴（音声入りの可能性がある）を、掃除して読み出す。
// 遊んでいる途中に、新しい版へ切り替わっても、読み上げ済みの枚数を失わないための引き継ぎである。
// 読み出せない・無いときは、空の履歴を返す
export function readLegacySessionHistory(storageKey) {
  try {
    const raw = sessionStorage.getItem(storageKey);
    return raw ? sanitizeHistoryByCategory(JSON.parse(raw)) : {};
  } catch {
    return {};
  }
}
