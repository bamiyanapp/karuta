#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const yaml = require("js-yaml");
const { renderMermaidWithEmbed } = require("./mermaid-embed");

const repoRoot = path.resolve(__dirname, "..", "..");
const reusableCiPath = path.join(repoRoot, "dev-standards", ".github", "workflows", "reusable-ci.yml");
const karutaCiPath = path.join(repoRoot, ".github", "workflows", "ci.yml");
const karutaCdPath = path.join(repoRoot, ".github", "workflows", "cd.yml");
const outputPath = path.join(repoRoot, "docs", "generated", "cicd-architecture.md");

function loadWorkflow(filePath) {
  return yaml.load(fs.readFileSync(filePath, "utf-8"));
}

function normalizeNeeds(needs) {
  if (!needs) {
    return [];
  }
  return Array.isArray(needs) ? needs : [needs];
}

// job定義の`if:`文字列を、括弧の外側の`&&`で分割した条件の列にする。
// `(!inputs.enable_path_filtering || inputs.packages != '' || ...)`のような
// ORグループの中の条件は、単独ではjobの無効を意味しないため、
// トップレベルのAND条件だけを有効/無効の判定に使う
function splitTopLevelAnd(ifCondition) {
  if (typeof ifCondition !== "string") {
    return [];
  }
  const parts = [];
  let depth = 0;
  let current = "";
  for (let i = 0; i < ifCondition.length; i++) {
    const char = ifCondition[i];
    if (char === "(") depth++;
    if (char === ")") depth--;
    if (depth === 0 && ifCondition.startsWith("&&", i)) {
      parts.push(current.trim());
      current = "";
      i++;
      continue;
    }
    current += char;
  }
  if (current.trim()) {
    parts.push(current.trim());
  }
  return parts;
}

function extractJobs(workflow) {
  const jobs = workflow.jobs || {};
  return Object.entries(jobs).map(([name, def]) => ({
    name,
    needs: normalizeNeeds(def.needs),
    conditions: splitTopLevelAnd(def.if),
  }));
}

// karutaのci.ymlの`jobs.ci.with`から、reusable-ci.ymlの各inputに実際に
// 設定されている値を得る（未設定のinputはreusable-ci.yml側のdefaultのまま）
function extractKarutaCiInputs(karutaWorkflow, reusableWorkflow) {
  const configuredWith = (karutaWorkflow.jobs.ci && karutaWorkflow.jobs.ci.with) || {};
  const inputDefs = (reusableWorkflow.on.workflow_call && reusableWorkflow.on.workflow_call.inputs) || {};
  const resolved = {};
  for (const [name, def] of Object.entries(inputDefs)) {
    resolved[name] = Object.prototype.hasOwnProperty.call(configuredWith, name) ? configuredWith[name] : def.default;
  }
  return resolved;
}

// このjobがkaruta固有の設定のもとで実際に有効かどうかを判定する。
// トップレベルのAND条件のうち、単純な`inputs.enable_xxx`（真偽値フラグ、否定含む）と
// `inputs.xxx == '値'`形式の比較だけをkarutaCiInputsの値で評価する。
// `needs.*`・`github.*`参照やORグループ等、静的に決まらない条件は
// 「無効とは判定しない」（有効扱い）とする
function isJobEnabledForKaruta(job, karutaCiInputs) {
  return job.conditions.every((condition) => {
    const flagMatch = condition.match(/^(!?)inputs\.(\w+)$/);
    if (flagMatch) {
      const value = Boolean(karutaCiInputs[flagMatch[2]]);
      return flagMatch[1] === "!" ? !value : value;
    }
    const comparisonMatch = condition.match(/^inputs\.(\w+)\s*(==|!=)\s*'([^']*)'$/);
    if (comparisonMatch) {
      const value = karutaCiInputs[comparisonMatch[1]];
      const actual = value === undefined || value === null ? "" : String(value);
      return comparisonMatch[2] === "==" ? actual === comparisonMatch[3] : actual !== comparisonMatch[3];
    }
    return true;
  });
}

// このファイルにはCI/CD 2つのMermaidブロックが含まれる。render-mermaid.jsの命名規則
// （1ファイル内に複数ブロックがある場合`<basename>-<出現順の連番>.png`になる）に
// 合わせ、このCIグラフが1番目（cicd-architecture-1.png）になる
function renderCiGraph(jobs, karutaCiInputs) {
  let mermaidSource = "graph TD\n";
  for (const job of jobs) {
    const enabled = isJobEnabledForKaruta(job, karutaCiInputs);
    const label = enabled ? job.name : `${job.name}（karutaでは無効/スキップ）`;
    mermaidSource += `    ${job.name}["${label}"]\n`;
    if (!enabled) {
      mermaidSource += `    style ${job.name} stroke-dasharray: 5 5\n`;
    }
  }
  mermaidSource += "\n";
  for (const job of jobs) {
    for (const need of job.needs) {
      mermaidSource += `    ${need} --> ${job.name}\n`;
    }
  }
  return renderMermaidWithEmbed({
    mermaidSource,
    imageFileName: "cicd-architecture-1.png",
    altText: "CIワークフロー構成図 (rendered)",
  });
}

// CDグラフはファイル内2番目のMermaidブロック（cicd-architecture-2.png）になる
function renderCdGraph(cdWorkflow) {
  const jobs = extractJobs(cdWorkflow);
  let mermaidSource = "graph TD\n";
  for (const job of jobs) {
    mermaidSource += `    ${job.name}["${job.name}"]\n`;
  }
  mermaidSource += "\n";
  for (const job of jobs) {
    for (const need of job.needs) {
      mermaidSource += `    ${need} --> ${job.name}\n`;
    }
  }
  return renderMermaidWithEmbed({
    mermaidSource,
    imageFileName: "cicd-architecture-2.png",
    altText: "CDワークフロー構成図 (rendered)",
  });
}

function main() {
  const reusableCiWorkflow = loadWorkflow(reusableCiPath);
  const karutaCiWorkflow = loadWorkflow(karutaCiPath);
  const karutaCdWorkflow = loadWorkflow(karutaCdPath);

  const ciJobs = extractJobs(reusableCiWorkflow);
  const karutaCiInputs = extractKarutaCiInputs(karutaCiWorkflow, reusableCiWorkflow);

  let body = "# CI/CD構成図（自動生成）\n\n";
  body +=
    "このファイルはdev-standardsの`reusable-ci.yml`のjob定義と、karuta自身の`.github/workflows/ci.yml`/" +
    "`cd.yml`から`scripts/docs/generate-cicd-architecture.js`によって自動生成される。手動で編集しない" +
    "こと。再生成するには`node scripts/docs/generate-cicd-architecture.js`を実行する" +
    "（[issue #905](https://github.com/bamiyanapp/karuta/issues/905)）。\n\n" +
    "job間の依存（`needs:`）およびkarutaの実際の設定（`ci.yml`の`with:`）に基づく" +
    "有効/無効の判定は静的解析で抽出しているが、dev-standards submoduleの参照バージョンが" +
    "更新されるとjob構成自体が変わりうる点に留意する。\n\n";
  body += "## CIワークフロー（reusable-ci.yml、karuta設定反映）\n\n";
  body += renderCiGraph(ciJobs, karutaCiInputs);
  body += "\n## CDワークフロー（karuta cd.yml）\n\n";
  body += renderCdGraph(karutaCdWorkflow);

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, body, "utf-8");
  console.log(`Generated: ${path.relative(repoRoot, outputPath)} (${ciJobs.length} CI jobs)`);
}

main();
