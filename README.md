# FANTASY CHRONICLES

星々の加護を受けた仲間たちと旅する、完全オリジナルのファンタジーRPGです。

## 開発方針
- HTML / CSS / JavaScript のブラウザゲーム
- GitHub Pages での無料公開を想定
- ゲームデータは端末内の localStorage に保存
- バックアップ・復元機能を搭載
- 外部APIや有料サービスに依存しない構成
- スマートフォンとPCのブラウザに対応

## 現在の実装
- ホーム画面とメインメニュー
- オリジナルキャラクターの初期データ
- 5人パーティーのセミオートバトル（3ウェーブ）
- キャラクタープロフィールとレベルアップ
- 星晶石を消費する召喚
- ギルド情報・プレイ記録
- セーブデータのバックアップと復元
- Web App Manifest / Service Worker の基本構成

## ローカルでの確認
ES Modules と Service Worker を利用するため、ローカルHTTPサーバーで開いてください。

```bash
python -m http.server 8000
```
ブラウザで `http://localhost:8000` を開きます。

## GitHub Pages
GitHub の Settings → Pages で、Deploy from a branch / main / /(root) を選択します。

## 開発上の注意
この段階はプレイ可能な初期プロトタイプです。キャラクターイラスト、Live2D相当の本格モーション、ストーリー演出、装備・スキル成長、難易度設計、実機テストは今後の開発項目です。外部フォントはオンライン接続時のみ読み込まれます。