"use strict";

// issue #2442: 削除候補の判定が、残すべきブランチを誤って削除候補に
// しないことを固定する。実行: node --test scripts/stale-branches.test.js
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { classifyBranches, formatSummary } = require("./stale-branches.js");

function classify(branches, pullRequests = []) {
  return classifyBranches({ branches, pullRequests, defaultBranch: "main" });
}

describe("classifyBranches", () => {
  it("閉じたPRのheadは削除候補になる", () => {
    const [row] = classify(
      [{ name: "feature/done", protected: false, aheadBy: 3 }],
      [{ headRef: "feature/done", state: "closed" }]
    );
    assert.equal(row.action, "delete");
  });

  it("開いているPRのheadは、閉じたPRもあっても残す", () => {
    const [row] = classify(
      [{ name: "feature/wip", protected: false, aheadBy: 0 }],
      [
        { headRef: "feature/wip", state: "closed" },
        { headRef: "feature/wip", state: "open" },
      ]
    );
    assert.equal(row.action, "keep");
  });

  it("既定ブランチへマージ済み（aheadBy 0）は削除候補になる", () => {
    const [row] = classify([{ name: "feature/merged", protected: false, aheadBy: 0 }]);
    assert.equal(row.action, "delete");
  });

  it("既定ブランチ・保護ブランチ・keep_regex一致は残す", () => {
    const rows = classify([
      { name: "main", protected: false, aheadBy: 0 },
      { name: "release", protected: true, aheadBy: 0 },
      { name: "claude/dev-efficiency-improvements-x", protected: false, aheadBy: 5 },
    ]);
    assert.deepEqual(
      rows.map((r) => r.action),
      ["keep", "keep", "keep"]
    );
  });

  it("未マージでPRが無いブランチ（データ用等）は要確認になる", () => {
    const [row] = classify([{ name: "e2e-screenshots", protected: false, aheadBy: 10 }]);
    assert.equal(row.action, "review");
  });

  it("aheadByが不明（null）なブランチは削除候補にしない", () => {
    const [row] = classify([{ name: "feature/unknown", protected: false, aheadBy: null }]);
    assert.equal(row.action, "review");
  });
});

describe("formatSummary", () => {
  it("判定と件数を含む表を出す", () => {
    const summary = formatSummary([
      { name: "a", action: "delete", reason: "閉じたPRのhead" },
      { name: "b", action: "review", reason: "要確認" },
    ]);
    assert.match(summary, /削除候補 1件 \/ 要確認 1件 \/ 残す 0件/);
  });
});
