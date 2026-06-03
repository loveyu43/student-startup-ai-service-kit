# MVP Launch Checklist Example

## Input

- Vercel Preview URL
- 使用しているAPI
- 環境変数一覧のキー名のみ
- フォーム、決済、メール送信の有無

## Expected Agent Output

- 本番公開前チェック
- 個人情報ログの確認項目
- 環境変数の不足/過剰権限チェック
- ロールバック手順
- 公開後24時間の監視メモ

## Approval Boundary

AIはチェックリストと説明を作る。本番デプロイ、DNS変更、環境変数変更、決済設定変更は人間が実行する。
