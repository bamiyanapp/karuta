// issue #2186: @fontsource/m-plus-rounded-1cの400.css/700.cssは、unicode-rangeで
// 分割された@font-faceを各126件含み、合計で約285KB（gzip約124KB）とCSSバンドルの
// 半分以上を占める。実際に表示されうる文字（frontend/src・index.html・札データ
// backend/phrases.csvに現れる文字と、常時含める範囲）を含む@font-faceだけを残し、
// 使われないサブセットの定義をビルド時に落とす。
//
// 落としたサブセットにしか無い文字（利用者の指摘コメントに含まれる想定外の漢字等）は、
// font-familyのフォールバック（sans-serif）で表示される。表示自体は壊れない。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const frontendDir = path.dirname(fileURLToPath(import.meta.url));

// ソースに現れなくても常に含める範囲。ASCII・約物・かな・全角英数は、利用者の
// 入力（指摘コメント・参加者名等）で日常的に現れるため、フォントで表示する
export const ALWAYS_INCLUDED_RANGES = [
  [0x0020, 0x007e], // ASCII printable
  [0x2010, 0x2027], // ハイフン・引用符・三点リーダ等
  [0x3000, 0x30ff], // CJKの約物・ひらがな・カタカナ
  [0xff01, 0xff65], // 全角英数・半角カタカナ
];

// unicode-rangeの値（例: "U+4e00-4e20,U+4e25"）を [開始, 終了] の配列へ変換する
export function parseUnicodeRange(value) {
  return value
    .split(",")
    .map((part) => part.trim().replace(/^U\+/i, ""))
    .filter(Boolean)
    .map((part) => {
      if (part.includes("?")) {
        return [parseInt(part.replaceAll("?", "0"), 16), parseInt(part.replaceAll("?", "F"), 16)];
      }
      const [start, end] = part.split("-");
      const startCode = parseInt(start, 16);
      return [startCode, end === undefined ? startCode : parseInt(end, 16)];
    });
}

function rangeIncludes(ranges, codePoint) {
  return ranges.some(([start, end]) => codePoint >= start && codePoint <= end);
}

// @font-faceブロックのうち、usedCodePoints（数値のSet）か常時含める範囲の
// いずれかの文字を含むものだけを残す。unicode-rangeの無いブロックは残す
function isBlockUsed(block, usedCodePoints) {
  const rangeMatch = block.match(/unicode-range:([^;]+);/);
  if (!rangeMatch) {
    return true;
  }
  const ranges = parseUnicodeRange(rangeMatch[1]);
  return (
    [...usedCodePoints].some((codePoint) => rangeIncludes(ranges, codePoint)) ||
    ALWAYS_INCLUDED_RANGES.some(([start, end]) =>
      ranges.some(([rangeStart, rangeEnd]) => rangeStart <= end && start <= rangeEnd)
    )
  );
}

export function filterFontFaceCss(css, usedCodePoints) {
  let result = "";
  let cursor = 0;
  for (;;) {
    const start = css.indexOf("@font-face", cursor);
    if (start === -1) {
      return result + css.slice(cursor);
    }
    const end = css.indexOf("}", start);
    if (end === -1) {
      return result + css.slice(cursor);
    }
    const block = css.slice(start, end + 1);
    result += css.slice(cursor, start) + (isBlockUsed(block, usedCodePoints) ? block : "");
    cursor = end + 1;
  }
}

function collectCodePointsFromFile(filePath, codePoints) {
  const text = fs.readFileSync(filePath, "utf-8");
  for (const char of text) {
    codePoints.add(char.codePointAt(0));
  }
}

function collectCodePointsFromDir(dir, codePoints) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectCodePointsFromDir(fullPath, codePoints);
    } else if (/\.(js|jsx|json|html|css)$/.test(entry.name) && !/\.test\.(js|jsx)$/.test(entry.name)) {
      collectCodePointsFromFile(fullPath, codePoints);
    }
  }
}

// 表示されうる文字の集合。札データ（phrases.csv）はDynamoDBへ投入される正本であり、
// ここに無い漢字の札が追加された場合は、その文字だけフォールバック表示になる
export function collectUsedCodePoints() {
  const codePoints = new Set();
  collectCodePointsFromDir(path.join(frontendDir, "src"), codePoints);
  collectCodePointsFromFile(path.join(frontendDir, "index.html"), codePoints);
  collectCodePointsFromFile(path.join(frontendDir, "..", "backend", "phrases.csv"), codePoints);
  return codePoints;
}

export function fontSubsetPlugin() {
  let usedCodePoints = null;
  return {
    name: "karuta-font-subset",
    // ViteのCSS処理（url()の解決・minify）より前に、元の@fontsource CSSへ適用する
    enforce: "pre",
    transform(code, id) {
      if (!/@fontsource\/m-plus-rounded-1c\/\d+\.css/.test(id)) {
        return null;
      }
      usedCodePoints ??= collectUsedCodePoints();
      return { code: filterFontFaceCss(code, usedCodePoints), map: null };
    },
  };
}
