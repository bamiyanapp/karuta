import { useEffect, useRef, useState } from "react";

// issue #2780: 一定時間だけ残す、localStorage保存のstate。
// 読み上げ済みの札の一覧を、リロードしても、一定時間残すために使う。
// sessionStorageと違い、タブやブラウザを閉じても残る。期限を過ぎた値は、読み込みのときに捨てる。
//
// 保存の形: {"savedAt": 保存した時刻（ミリ秒）, "value": 値}
// 期限は、「最後に値が変わった時刻」から数える。ページを開き直しただけでは、時刻を更新しない
// （更新すると、開くたびに期限が延び、いつまでも消えなくなる）。
// 保存に失敗しても（容量の超過、プライベートモード）、例外を投げない。メモリ上の値は、そのまま使える。

const warnedKeys = new Set();

function warnOnce(key, error) {
  if (warnedKeys.has(key)) return;
  warnedKeys.add(key);
  console.warn(`useExpiringStorageState: "${key}" を保存できませんでした。この画面の間だけ、メモリ上で動きます。`, error);
}

function safeRemove(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // 消せなくても、読み込みのたびに期限の判定で捨てるため、影響はない
  }
}

// 保存済みの値を読む。見つからない・壊れている・期限切れのときは、{ found: false }を返す
function readStored(key, ttlMs) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return { found: false };
    const parsed = JSON.parse(raw);
    const valid = parsed !== null && typeof parsed === "object" && Number.isFinite(parsed.savedAt) && "value" in parsed;
    // 保存時刻が未来（端末の時計を戻した）のときも、期限切れと同じく捨てる
    const age = valid ? Date.now() - parsed.savedAt : NaN;
    if (!valid || !(age >= 0 && age < ttlMs)) {
      safeRemove(key);
      return { found: false };
    }
    return { found: true, value: parsed.value };
  } catch {
    return { found: false };
  }
}

function safeStringify(value) {
  try {
    return JSON.stringify(value);
  } catch {
    return undefined;
  }
}

export function useExpiringStorageState(key, defaultValue, ttlMs) {
  const [value, setValue] = useState(() => {
    const stored = readStored(key, ttlMs);
    return stored.found ? stored.value : defaultValue;
  });
  // 最後に保存した（または読み込んだ）値のJSON。マウント直後は、読み込んだ値そのものを指す
  const lastJsonRef = useRef(undefined);

  useEffect(() => {
    const json = safeStringify(value);
    if (lastJsonRef.current === undefined) {
      lastJsonRef.current = json;
      return;
    }
    if (json === lastJsonRef.current) return;
    lastJsonRef.current = json;
    try {
      localStorage.setItem(key, JSON.stringify({ savedAt: Date.now(), value }));
    } catch (error) {
      warnOnce(key, error);
    }
  }, [key, value]);

  return [value, setValue];
}
