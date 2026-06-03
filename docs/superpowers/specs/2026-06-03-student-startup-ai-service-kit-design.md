# Student Startup AI Service Kit Design

## Goal

Create a standalone OSS repository for students and early-stage startups that need practical Japanese AI-agent workflows, service/API integration notes, safety boundaries, examples, validation data, tests, and CI.

## Scope

The repository is documentation-and-data first. It does not ship a production SaaS app. It provides reusable templates and machine-readable records that can be validated by a small Node.js CLI.

## Architecture

- `templates/`: Japanese workflow templates split by student and startup use cases.
- `data/`: service/API integration candidate catalog.
- `datasets/`: evaluation tasks for checking agent behavior.
- `scripts/`: validation logic for JSONL records.
- `bin/`: CLI wrapper for validation.
- `tests/`: Node test suite for validators and repository structure.
- `docs/`: playbooks, API/service index, safety boundaries, and design notes.

## Safety Model

Every workflow separates read-only research, draft generation, human approval, write operations, external messages, payments, and deployment. The default stance is that AI can organize and draft, while humans approve external or irreversible actions.

## Validation

The project uses JSONL validation and repository-structure tests. CI runs `npm test` and `npm run validate` on push and pull request.
