# Security Policy

このリポジトリはテンプレートと検証データを扱います。実際のAPIキー、顧客情報、個人情報、決済情報は保存しないでください。

## Sensitive Data

Do not commit:

- API keys, OAuth tokens, webhook secrets
- Customer emails, phone numbers, names, addresses
- Payment data or invoices
- Private pitch decks, cap tables, investor lists
- University account credentials

## Reporting

セキュリティ上の問題を見つけた場合は、公開Issueに秘密情報を書かず、再現条件を抽象化して報告してください。

## Default Safety Boundary

- Read-only research: allowed in templates
- Draft generation: allowed in templates
- Write actions: human approval required
- External messages: human approval required
- Payments, legal, HR, and personal data: strict human approval required
