"use strict";

// issue #2442: workflowが集めた一覧から判定スクリプトの入力JSONを作る変換の
// テスト。実行: node --test scripts/stale-branches-input.test.js
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const {
  parseBranchesTsv,
  parseAheadTsv,
  buildInput,
} = require("./stale-branches-input.js");
const { classifyBranches } = require("./stale-branches.js");

describe("parseBranchesTsv / parseAheadTsv", () => {
  it("protectedフラグとahead_byを変換し、不明なaheadはnullにする", () => {
    assert.deepEqual(parseBranchesTsv("main\ttrue\nfeature/x\tfalse\n"), [
      { name: "main", protected: true },
      { name: "feature/x", protected: false },
    ]);
    const ahead = parseAheadTsv("feature/x\t0\nfeature/y\t\n");
    assert.equal(ahead.get("feature/x"), 0);
    assert.equal(ahead.get("feature/y"), null);
  });
});

describe("buildInput", () => {
  it("compare未実行のブランチはaheadByがnullになり、削除候補にならない", () => {
    const input = buildInput({
      defaultBranch: "main",
      branches: [
        { name: "feature/done", protected: false },
        { name: "feature/unknown", protected: false },
        { name: "feature/merged", protected: false },
      ],
      openHeads: [],
      closedHeads: ["feature/done"],
      aheadByName: new Map([["feature/merged", 0]]),
    });
    const rows = classifyBranches({ ...input, keepRegex: "^claude/" });
    assert.deepEqual(
      rows.map((r) => [r.name, r.action]),
      [
        ["feature/done", "delete"],
        ["feature/unknown", "review"],
        ["feature/merged", "delete"],
      ]
    );
  });

  it("開いているPRのheadは、閉じたPRのheadでもあっても残す", () => {
    const input = buildInput({
      defaultBranch: "main",
      branches: [{ name: "feature/wip", protected: false }],
      openHeads: ["feature/wip"],
      closedHeads: ["feature/wip"],
      aheadByName: new Map(),
    });
    const [row] = classifyBranches({ ...input, keepRegex: "^claude/" });
    assert.equal(row.action, "keep");
  });
});
