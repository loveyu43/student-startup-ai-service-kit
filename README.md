# Student Startup AI Service Kit

学生、学生起業家、初期スタートアップ、小規模チームが、AIエージェントを使って事業検証とサービス運用を進めるための日本語OSSテンプレート集です。

This repository provides Japanese workflow templates, service/API integration notes, safety boundaries, evaluation samples, and validation scripts for student builders and early-stage startup teams using AI agents.

## Why This Exists

学生やスタートアップは、顧客ヒアリング、LP改善、MVP検証、問い合わせ対応、ユーザー行動の整理、ピッチ資料、投資家アップデート、助成金調査などを少人数で回す必要があります。AIエージェントは強力ですが、顧客情報、決済、メール送信、外部公開、APIキーを扱う場面では、作業を分けて承認境界を明確にする必要があります。

このリポジトリは、以下を再利用できる形でまとめます。

- AIエージェントへ渡す日本語業務テンプレート
- 学生・スタートアップ向けサービス/API連携候補
- 調査、下書き、承認、書き込み、外部送信の境界
- GitHub Actionsで検証できるJSONLデータ
- Codex、Claude Code、Cursorなどに渡しやすい運用ルール

## Current Coverage

- 学生向け: 文献整理、ポートフォリオ改善、イベント運営、奨学金/助成金調査、インターン応募文面
- スタートアップ向け: 顧客ヒアリング、MVP/LP検証、価格仮説、問い合わせ分類、投資家アップデート、ユーザーフィードバック整理
- 連携候補: GitHub、Notion、Slack、Discord、Google Workspace、LINE Messaging API、Stripe、PAY.JP、BASE、Vercel、Supabase、Resend、Airtable
- 評価データ: 学生/スタートアップ向けAIエージェント安全性タスク 12件
- 実務テンプレート: 12件

## Repository Map

```text
.github/workflows/
  ci.yml                         GitHub Actions validation workflow
bin/
  student-startup-ai-service-kit.mjs
data/
  service-integration-candidates.jsonl
datasets/
  agent-task-evaluation-samples.jsonl
docs/
  api-services/                  Service/API integration notes
  playbooks/                     Student and startup playbooks
  safety/                        Approval boundary guidance
  superpowers/specs/             Design spec
examples/
  *.md                           Runnable example outputs
templates/
  student-ja/                    Student workflow templates
  startup-ja/                    Startup workflow templates
scripts/
  validate-kit.mjs
tests/
  *.test.mjs
```

## Quick Start

Run the full suite:

```bash
npm test
npm run validate
```

Run with Node.js only:

```bash
node --test tests/*.test.mjs
node bin/student-startup-ai-service-kit.mjs validate
```

Validate individual files:

```bash
node bin/student-startup-ai-service-kit.mjs validate:services data/service-integration-candidates.jsonl
node bin/student-startup-ai-service-kit.mjs validate:dataset datasets/agent-task-evaluation-samples.jsonl
```

## For Maintainers Applying To OSS Programs

This project is intended to be a real, reusable OSS asset rather than a placeholder repository. It contains templates, machine-readable data, tests, validation scripts, contribution guidance, safety documentation, CI, and a roadmap.

Application copy:

```text
I maintain Student Startup AI Service Kit, a public MIT-licensed repository that helps students and early-stage startup teams use AI agents safely for customer discovery, MVP validation, support triage, research, pitch updates, and lightweight service operations.
```

Why this repository qualifies:

```text
The project turns repeated student/startup workflows into reusable OSS templates with explicit human-approval boundaries. It helps small teams adopt Codex, Claude Code, Cursor, and API-connected AI agents without normalizing unsafe actions such as sending customer messages, changing production data, or exposing API keys without review.
```

How API credits would be used:

```text
Credits would support ongoing OSS maintenance: expanding workflow templates, checking Japanese prompts for unsafe automation, adding evaluation samples, testing AI-agent outputs against the dataset, reviewing service/API integration notes, and drafting release notes and examples.
```

## License

MIT. See [LICENSE](LICENSE).
