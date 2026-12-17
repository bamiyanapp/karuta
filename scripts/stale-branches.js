#!/usr/bin/env node
"use strict";

// issue #2442: マージ・クローズ済みPRのブランチが大量に残っている問題への対応。
// 削除候補の判定ロジックだけを先に切り出したもので、workflow（workflow_dispatch）
// から呼ぶ前提。既定はdry-runで、--executeを付けたときだけ実際に削除する。
//
// 入力は標準入力のJSON:
//   {
//     "defaultBranch": "main",
//     "branches": [{ "name": "feature/x", "protected": false, "aheadBy": 3 }],
//     "pullRequests": [{ "headRef": "feature/x", "state": "closed" }]
//   }
// aheadByは既定ブランチに対するcompare結果のahead_by。取得できない場合は
// nullにすると「要確認」へ回る（誤って削除候補にしない）。
//
// 使い方:
//   <上記JSONを生成するコマンド> | node scripts/stale-branches.js [--execute]
//   環境変数 KEEP_REGEX で残すブランチのパターンを上書きできる。
//   --execute時は環境変数 GH_REPO（owner/repo）とgh CLIが必要。

const { execFileSync } = require("node:child_process");

// Claudeの作業用ブランチは、PRが無くても残す（issue #2442の既定値）
const DEFAULT_KEEP_REGEX = "^claude/dev-efficiency-improvements-";

function classifyBranches({ branches, pullRequests, defaultBranch, keepRegex }) {
  const keepPattern = new RegExp(keepRegex || DEFAULT_KEEP_REGEX);
  const openHeadRefs = new Set(
    pullRequests.filter((pr) => pr.state === "open").map((pr) => pr.headRef)
  );
  const closedHeadRefs = new Set(
    pullRequests.filter((pr) => pr.state !== "open").map((pr) => pr.headRef)
  );

  return branches.map((branch) => {
    const keep = (reason) => ({ name: branch.name, action: "keep", reason });
    const remove = (reason) => ({ name: branch.name, action: "delete", reason });

    if (branch.name === defaultBranch) {
      return keep("既定ブランチ");
    }
    if (branch.protected) {
      return keep("保護されたブランチ");
    }
    if (keepPattern.test(branch.name)) {
      return keep("keep_regexに一致");
    }
    if (openHeadRefs.has(branch.name)) {
      return keep("開いているPRのhead");
    }
    if (closedHeadRefs.has(branch.name)) {
      return remove("閉じたPRのheadで、開いているPRが無い");
    }
    if (branch.aheadBy === 0) {
      return remove("既定ブランチへ完全にマージ済み（ahead_by == 0）");
    }
    // データ用ブランチ（e2e-screenshots等）はPRが無く既定ブランチより
    // 進んでいるため、ここへ落ちて「要確認」として一覧にのみ出る
    return { name: branch.name, action: "review", reason: "未マージでPRが無い（要確認）" };
  });
}

function formatSummary(rows) {
  const label = { delete: "削除候補", keep: "残す", review: "要確認" };
  const lines = [
    "| ブランチ | 判定 | 理由 |",
    "|---|---|---|",
    ...rows.map((row) => `| \`${row.name}\` | ${label[row.action]} | ${row.reason} |`),
  ];
  const counts = rows.reduce(
    (acc, row) => ({ ...acc, [row.action]: (acc[row.action] || 0) + 1 }),
    {}
  );
  lines.push(
    "",
    `削除候補 ${counts.delete || 0}件 / 要確認 ${counts.review || 0}件 / 残す ${counts.keep || 0}件`
  );
  return lines.join("\n");
}

function deleteBranch(repo, name) {
  execFileSync(
    "gh",
    ["api", "-X", "DELETE", `repos/${repo}/git/refs/heads/${name}`],
    { stdio: "inherit" }
  );
}

function main() {
  const execute = process.argv.includes("--execute");
  const input = JSON.parse(require("node:fs").readFileSync(0, "utf-8"));
  const rows = classifyBranches({
    branches: input.branches || [],
    pullRequests: input.pullRequests || [],
    defaultBranch: input.defaultBranch || "main",
    keepRegex: process.env.KEEP_REGEX,
  });
  console.log(formatSummary(rows));

  if (!execute) {
    console.log("\ndry-runのため削除していません。削除するには --execute を付けてください。");
    return;
  }
  const repo = process.env.GH_REPO;
  if (!repo) {
    throw new Error("--execute時は環境変数 GH_REPO（owner/repo）が必要です");
  }
  for (const row of rows.filter((r) => r.action === "delete")) {
    console.log(`削除: ${row.name}`);
    deleteBranch(repo, row.name);
  }
}

if (require.main === module) {
  main();
}

module.exports = { classifyBranches, formatSummary, DEFAULT_KEEP_REGEX };
