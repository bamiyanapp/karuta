// issue #2186: src/bootstrap.scssはBootstrapの一部だけを読み込むため、
// ソースで使われているBootstrapクラスが読み込み漏れになっていないかを検証する。
// 新しいクラスを使ってこのテストが落ちたら、bootstrap.scssへpartialや
// ユーティリティキーを追加する。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as sass from "sass";
import { describe, expect, it } from "vitest";

const frontendDir = path.dirname(fileURLToPath(import.meta.url));

// 文字列リテラルに現れるがクラス名ではないもの
// （document.visibilityStateの値、importするファイルの拡張子）
const NOT_CLASS_NAMES = new Set(["visible", "css"]);

function listSourceFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listSourceFiles(fullPath));
    } else if (/\.(js|jsx)$/.test(entry.name) && !/\.test\.(js|jsx)$/.test(entry.name)) {
      results.push(fullPath);
    }
  }
  return results;
}

// ソース中の文字列リテラルから、クラス名らしいトークンを集める。
// テンプレートリテラルの${...}部分は、三項演算子の文字列も拾えるよう残す
function collectUsedTokens() {
  const tokens = new Set();
  for (const filePath of listSourceFiles(path.join(frontendDir, "src"))) {
    const text = fs.readFileSync(filePath, "utf-8");
    for (const match of text.matchAll(/"([^"\n]*)"|'([^'\n]*)'|`([^`]*)`/g)) {
      const literal = match[1] ?? match[2] ?? match[3];
      for (const token of literal.split(/[^a-zA-Z0-9-]+/)) {
        if (/^[a-z][a-z0-9-]*$/.test(token) && !NOT_CLASS_NAMES.has(token)) {
          tokens.add(token);
        }
      }
    }
  }
  return tokens;
}

function hasClass(css, className) {
  return new RegExp(`\\.${className}(?=[\\s.:,{}>+~[#)])`).test(css);
}

describe("bootstrap.scssの読み込み範囲", () => {
  it("使われているBootstrapクラスが全て含まれる", () => {
    const fullCss = fs.readFileSync(
      path.join(frontendDir, "node_modules", "bootstrap", "dist", "css", "bootstrap.min.css"),
      "utf-8"
    );
    const subsetCss = sass.compile(path.join(frontendDir, "src", "bootstrap.scss"), {
      loadPaths: [path.join(frontendDir, "node_modules")],
      silenceDeprecations: ["import", "global-builtin", "color-functions", "if-function"],
      style: "compressed",
    }).css;

    const usedBootstrapClasses = [...collectUsedTokens()].filter((token) => hasClass(fullCss, token));
    const missing = usedBootstrapClasses.filter((className) => !hasClass(subsetCss, className));
    expect(missing).toEqual([]);
    // 全体版より十分小さいこと（削減効果の回帰検知）
    expect(subsetCss.length).toBeLessThan(fullCss.length * 0.6);
  });
});
