# FANTASY CHRONICLES

完全オリジナルのファンタジーRPG。星々の加護を受けた仲間たちと旅するブラウザゲームです。

## フォルダ構成

```text
FANTASY-CHRONICLES/
├── index.html                 # ゲームの入口・画面構成
├── sw.js                      # オフラインキャッシュ
├── manifest.webmanifest       # ホーム画面追加用の設定
├── assets/
│   ├── css/styles.css         # 全画面のデザイン
│   ├── js/
│   │   ├── main.js            # 画面遷移・ゲーム進行
│   │   ├── data.js            # キャラクター・敵などの定義
│   │   └── storage.js         # セーブ・バックアップ
│   ├── images/
│   │   ├── characters/        # キャラクター立ち絵・表情差分
│   │   ├── backgrounds/       # 背景画像
│   │   └── ui/                # アイコン・ボタン・装飾
│   ├── audio/
│   │   ├── bgm/               # BGM
│   │   └── se/                # 効果音
│   └── effects/               # スキル・召喚などの演出素材
├── data/
│   ├── story/                 # メイン・キャラクターストーリー
│   └── quests/                # クエスト・敵編成・報酬データ
└── .github/workflows/
    └── pages.yml              # GitHub Pages 自動デプロイ
```

## どこを編集する？
- 画面の骨組み・メニュー：`index.html`
- 色・配置・文字・スマホ対応：`assets/css/styles.css`
- バトル・召喚・画面遷移：`assets/js/main.js`
- キャラクター・敵の定義：`assets/js/data.js`
- セーブ・バックアップ：`assets/js/storage.js`
- キャラクター画像：`assets/images/characters/`
- 背景画像：`assets/images/backgrounds/`
- UI画像：`assets/images/ui/`
- BGM・効果音：`assets/audio/`
- ストーリー・クエスト：`data/`

## 開発計画
詳細な開発フェーズ、ビジュアル基準、各機能の完了条件は [docs/DEVELOPMENT_PLAN.md](docs/DEVELOPMENT_PLAN.md) を参照してください。

## 開発方針
- HTML / CSS / JavaScript のブラウザゲーム
- GitHub Pages で無料公開
- 端末内保存とバックアップ・復元
- 外部API・有料サービスに原則依存しない
- スマートフォンとPCに対応

## 現在の実装
ホーム、キャラクター一覧と5人パーティー編成、役割別スキルを使える3ウェーブセミオートバトル、召喚、レベルアップ、ギルド情報、セーブデータのバックアップ・復元、PWAの基本設定。

## ローカルでの確認
```bash
python -m http.server 8000
```
`http://localhost:8000` を開きます。

## テスト
`npm test` で属性相性・ダメージ計算・敵の攻撃対象・毒の継続処理とJavaScript構文を検査します。GitHub Actionsでも公開前に同じテストを実行します。

## GitHub Pages
Settings → Pages → Source を **GitHub Actions** に設定します。main ブランチへの更新で自動デプロイします。

## 開発状況
現在は初期プロトタイプです。高品質なキャラクターイラスト、Live2D相当のモーション、ストーリー演出、装備・スキル成長、ゲームバランス調整、実機テストは今後の開発項目です。