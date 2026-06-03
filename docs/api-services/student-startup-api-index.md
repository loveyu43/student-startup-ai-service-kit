# 学生・スタートアップ向けサービス/API連携候補

この一覧は、AIエージェントと組み合わせやすいサービス/APIの候補です。実装時は必ず各サービスの公式ドキュメント、利用規約、権限スコープ、料金、個人情報の扱いを確認してください。

## Developer / Product

- GitHub REST API: Issue整理、README改善、リリースノート、ポートフォリオレビュー
- Vercel: MVPのPreview Deploy、LP公開前チェック、環境変数確認
- Supabase: MVPバックエンド、認証、フィードバック保存、SQL/RLSレビュー

## Team / Research

- Notion API: ヒアリングメモ、課題仮説、研究ノート、軽量CRM
- Slack API: チーム通知、問い合わせ分類、日次サマリー
- Discord Developer Platform: 学生コミュニティ、イベント告知、運営補助
- Google Workspace APIs: Calendar、Docs、Sheets、Formsを使ったチーム運営
- Airtable Web API: ノーコードCRM、実験バックログ、調査データベース

## Customer / Growth

- LINE Messaging API: 公式アカウント返信下書き、イベント通知案
- Resend API: ウェイトリスト、トランザクションメール、投資家/ユーザー向け更新案
- Stripe API / PAY.JP API: 価格検証、請求状態確認、決済FAQ下書き
- BASE API: 小規模EC、注文確認、商品情報更新案

## Safe Integration Pattern

1. 読み取り専用のユースケースから始める。
2. OAuth/APIスコープを最小化する。
3. 書き込みと外部送信は承認キューに入れる。
4. 秘密情報をプロンプト、ログ、Issueに貼らない。
5. 本番環境ではなくPreviewまたはテスト環境で検証する。
