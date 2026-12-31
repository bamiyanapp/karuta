#!/usr/bin/env node
"use strict";

// issue #2442: cleanup-branches.ymlがgh CLIで集めた一覧（TSV・1行1件）を、
// scripts/stale-branches.jsの入力JSONへ変換する。判定ロジック自体は
// stale-branches.jsに一本化し、workflow側のbashに重複させないための変換部。
//
// 使い方:
//   node scripts/stale-branches-input.js <defaultBranch> \
//     branches.tsv open-heads.txt closed-heads.txt ahead.tsv
//   branches.tsv: "<ブランチ名>\t<protected(true/false)>" の行
//   open-heads.txt / closed-heads.txt: PRのheadブランチ名（1行1件）
//   ahead.tsv: "<ブランチ名>\t<ahead_by（不明なら空）>" の行。
//     compareを実行しなかったブランチは行自体が無く、aheadByはnullになる
//     （stale-branches.js側で「要確認」へ回り、誤って削除候補にならない）

function parseBranchesTsv(text) {
  return text
    .split("\n")
    .filter((line) => line.trim() !== "")
    .map((line) => {
      const [name, protectedFlag] = line.split("\t");
      return { name, protected: protectedFlag === "true" };
    });
}

function parseLines(text) {
  return text.split("\n").filter((line) => line.trim() !== "");
}

function parseAheadTsv(text) {
  const aheadByName = new Map();
  for (const line of parseLines(text)) {
    const [name, ahead] = line.split("\t");
    const value = Number.parseInt(ahead, 10);
    aheadByName.set(name, Number.isNaN(value) ? null : value);
  }
  return aheadByName;
}

function buildInput({ defaultBranch, branches, openHeads, closedHeads, aheadByName }) {
  return {
    defaultBranch,
    branches: branches.map((branch) => ({
      ...branch,
      aheadBy: aheadByName.has(branch.name) ? aheadByName.get(branch.name) : null,
    })),
    pullRequests: [
      ...openHeads.map((headRef) => ({ headRef, state: "open" })),
      ...closedHeads.map((headRef) => ({ headRef, state: "closed" })),
    ],
  };
}

function main() {
  const fs = require("node:fs");
  const [defaultBranch, branchesPath, openPath, closedPath, aheadPath] =
    process.argv.slice(2);
  if (!defaultBranch || !branchesPath || !openPath || !closedPath || !aheadPath) {
    throw new Error(
      "使い方: node scripts/stale-branches-input.js <defaultBranch> branches.tsv open-heads.txt closed-heads.txt ahead.tsv"
    );
  }
  const input = buildInput({
    defaultBranch,
    branches: parseBranchesTsv(fs.readFileSync(branchesPath, "utf-8")),
    openHeads: parseLines(fs.readFileSync(openPath, "utf-8")),
    closedHeads: parseLines(fs.readFileSync(closedPath, "utf-8")),
    aheadByName: parseAheadTsv(fs.readFileSync(aheadPath, "utf-8")),
  });
  console.log(JSON.stringify(input));
}

if (require.main === module) {
  main();
}

module.exports = { parseBranchesTsv, parseLines, parseAheadTsv, buildInput };
