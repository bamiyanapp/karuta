# CI/CD構成図（自動生成）

このファイルはdev-standardsの`reusable-ci.yml`のjob定義と、karuta自身の`.github/workflows/ci.yml`/`cd.yml`から`scripts/docs/generate-cicd-architecture.js`によって自動生成される。手動で編集しないこと。再生成するには`node scripts/docs/generate-cicd-architecture.js`を実行する（[issue #905](https://github.com/bamiyanapp/karuta/issues/905)）。

job間の依存（`needs:`）およびkarutaの実際の設定（`ci.yml`の`with:`）に基づく有効/無効の判定は静的解析で抽出しているが、dev-standards submoduleの参照バージョンが更新されるとjob構成自体が変わりうる点に留意する。

## CIワークフロー（reusable-ci.yml、karuta設定反映）

<details>
<summary>ソースを表示（mermaid記法）</summary>

```mermaid
graph TD
    commitlint["commitlint"]
    detect-changes["detect-changes"]
    frontend-test["frontend-test"]
    backend-test["backend-test"]
    package-test["package-test（karutaでは無効/スキップ）"]
    style package-test stroke-dasharray: 5 5
    e2e-select["e2e-select（karutaでは無効/スキップ）"]
    style e2e-select stroke-dasharray: 5 5
    frontend-e2e-test["frontend-e2e-test"]
    standards-check["standards-check"]
    duplication-check["duplication-check"]
    doc-duplication-check["doc-duplication-check"]
    workflow-duplication-check["workflow-duplication-check"]
    architecture-check["architecture-check"]
    text-lint["text-lint"]
    dead-link-check["dead-link-check"]
    doc-reachability-check["doc-reachability-check"]
    dynamodb-protection-check["dynamodb-protection-check"]
    workflow-security-check["workflow-security-check"]
    iac-check["iac-check（karutaでは無効/スキップ）"]
    style iac-check stroke-dasharray: 5 5
    iam-actions-check["iam-actions-check"]
    security-headers-check["security-headers-check"]
    cdn-fonts-check["cdn-fonts-check（karutaでは無効/スキップ）"]
    style cdn-fonts-check stroke-dasharray: 5 5
    eslint-rules-check["eslint-rules-check"]
    agent-config-check["agent-config-check"]
    secret-scan["secret-scan"]
    render-mermaid-diagrams["render-mermaid-diagrams"]
    bundle-size-check["bundle-size-check（karutaでは無効/スキップ）"]
    style bundle-size-check stroke-dasharray: 5 5
    lighthouse-ci["lighthouse-ci"]
    dependency-risk-summary["dependency-risk-summary"]
    checks-gate["checks-gate"]
    merge["merge"]

    commitlint --> frontend-test
    detect-changes --> frontend-test
    commitlint --> backend-test
    detect-changes --> backend-test
    commitlint --> package-test
    commitlint --> frontend-e2e-test
    detect-changes --> frontend-e2e-test
    e2e-select --> frontend-e2e-test
    commitlint --> standards-check
    commitlint --> duplication-check
    detect-changes --> duplication-check
    commitlint --> doc-duplication-check
    commitlint --> workflow-duplication-check
    commitlint --> architecture-check
    detect-changes --> architecture-check
    commitlint --> text-lint
    commitlint --> dead-link-check
    commitlint --> doc-reachability-check
    commitlint --> dynamodb-protection-check
    commitlint --> workflow-security-check
    commitlint --> iac-check
    commitlint --> iam-actions-check
    commitlint --> security-headers-check
    commitlint --> cdn-fonts-check
    commitlint --> eslint-rules-check
    commitlint --> agent-config-check
    commitlint --> secret-scan
    commitlint --> render-mermaid-diagrams
    commitlint --> bundle-size-check
    detect-changes --> bundle-size-check
    commitlint --> lighthouse-ci
    detect-changes --> lighthouse-ci
    commitlint --> dependency-risk-summary
    frontend-test --> dependency-risk-summary
    backend-test --> dependency-risk-summary
    package-test --> dependency-risk-summary
    frontend-e2e-test --> dependency-risk-summary
    standards-check --> dependency-risk-summary
    duplication-check --> dependency-risk-summary
    doc-duplication-check --> dependency-risk-summary
    workflow-duplication-check --> dependency-risk-summary
    architecture-check --> dependency-risk-summary
    text-lint --> dependency-risk-summary
    dead-link-check --> dependency-risk-summary
    doc-reachability-check --> dependency-risk-summary
    secret-scan --> dependency-risk-summary
    dynamodb-protection-check --> dependency-risk-summary
    iam-actions-check --> dependency-risk-summary
    security-headers-check --> dependency-risk-summary
    cdn-fonts-check --> dependency-risk-summary
    eslint-rules-check --> dependency-risk-summary
    agent-config-check --> dependency-risk-summary
    render-mermaid-diagrams --> dependency-risk-summary
    bundle-size-check --> dependency-risk-summary
    lighthouse-ci --> dependency-risk-summary
    standards-check --> checks-gate
    duplication-check --> checks-gate
    doc-duplication-check --> checks-gate
    workflow-duplication-check --> checks-gate
    architecture-check --> checks-gate
    text-lint --> checks-gate
    dead-link-check --> checks-gate
    doc-reachability-check --> checks-gate
    secret-scan --> checks-gate
    dynamodb-protection-check --> checks-gate
    iam-actions-check --> checks-gate
    security-headers-check --> checks-gate
    cdn-fonts-check --> checks-gate
    eslint-rules-check --> checks-gate
    agent-config-check --> checks-gate
    render-mermaid-diagrams --> checks-gate
    dependency-risk-summary --> checks-gate
    bundle-size-check --> checks-gate
    lighthouse-ci --> checks-gate
    commitlint --> merge
    frontend-test --> merge
    backend-test --> merge
    package-test --> merge
    frontend-e2e-test --> merge
    standards-check --> merge
    duplication-check --> merge
    doc-duplication-check --> merge
    workflow-duplication-check --> merge
    architecture-check --> merge
    text-lint --> merge
    dead-link-check --> merge
    doc-reachability-check --> merge
    secret-scan --> merge
    dynamodb-protection-check --> merge
    iam-actions-check --> merge
    security-headers-check --> merge
    cdn-fonts-check --> merge
    eslint-rules-check --> merge
    agent-config-check --> merge
    render-mermaid-diagrams --> merge
    dependency-risk-summary --> merge
    bundle-size-check --> merge
    lighthouse-ci --> merge
    checks-gate --> merge
```

上記の```mermaid```ブロックはPR差分ビュー・API経由でのファイル取得等ではテキストのまま表示され図として確認できない（[#824](https://github.com/bamiyanapp/karuta/issues/824)）。ソースはこのまま維持しつつ、下記は`enable_mermaid_render` job（[docs/cicd-pipeline-specification.md](../cicd-pipeline-specification.md)参照）が`main`へのマージのたびに再レンダリングし、`docs-diagrams`ブランチの`latest/`へ上書き公開している画像（常に最新版）。

</details>

![CIワークフロー構成図 (rendered)](https://raw.githubusercontent.com/bamiyanapp/karuta/docs-diagrams/latest/cicd-architecture-1.png)

## CDワークフロー（karuta cd.yml）

<details>
<summary>ソースを表示（mermaid記法）</summary>

```mermaid
graph TD
    release["release"]
    build-and-deploy-frontend["build-and-deploy-frontend"]
    deploy-backend["deploy-backend"]
    queue-canary-update["queue-canary-update"]

    release --> build-and-deploy-frontend
    release --> deploy-backend
    release --> queue-canary-update
```

上記の```mermaid```ブロックはPR差分ビュー・API経由でのファイル取得等ではテキストのまま表示され図として確認できない（[#824](https://github.com/bamiyanapp/karuta/issues/824)）。ソースはこのまま維持しつつ、下記は`enable_mermaid_render` job（[docs/cicd-pipeline-specification.md](../cicd-pipeline-specification.md)参照）が`main`へのマージのたびに再レンダリングし、`docs-diagrams`ブランチの`latest/`へ上書き公開している画像（常に最新版）。

</details>

![CDワークフロー構成図 (rendered)](https://raw.githubusercontent.com/bamiyanapp/karuta/docs-diagrams/latest/cicd-architecture-2.png)
