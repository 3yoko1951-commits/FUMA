# 🎮 FUMA Official Fan Site

ふうまチャンネルの公式ファンサイトです。ファンがメッセージを送信でき、Discordで通知されるシステムになっています。

## ✨ 機能

- 🎨 **美しいデザイン** - 青・白・緑のテーマカラー
- 💬 **チャット機能** - ファンからのメッセージをDiscordに送信
- 📱 **レスポンシブ** - スマートフォンにも対応
- 🎬 **動画セクション** - YouTubeとの連携
- 👤 **プロフィール** - ふうまさんの紹介

## 🚀 セットアップ方法

### 必要なもの

- Node.js (v14以上)
- npm または yarn
- Discord Webhook URL

### インストール

1. **リポジトリをクローン**
   ```bash
   git clone https://github.com/3yoko1951-commits/FUMA.git
   cd FUMA
   ```

2. **依存パッケージをインストール**
   ```bash
   npm install
   ```

3. **`.env` ファイルを作成**
   ```bash
   cp .env.example .env
   ```

4. **`.env` ファイルを編集**
   ```env
   DISCORD_WEBHOOK_URL=https://discordapp.com/api/webhooks/YOUR_WEBHOOK_URL
   PORT=3000
   ```

   > **Discord Webhook URL の取得方法:**
   > 1. Discord サーバーにアクセス
   > 2. チャットメッセージを受け取りたいチャンネルを選択
   > 3. ⚙️ 設定 → ウェブフック → 新規ウェブフック作成
   > 4. URL をコピー

5. **サーバーを起動**
   ```bash
   npm start
   ```

6. **ブラウザで確認**
   ```
   http://localhost:3000
   ```

## 📁 ファイル構成

```
fuma-channel-web/
├── index.html          # ウェブサイトのメインページ
├── style.css           # スタイルシート（青・白・緑テーマ）
├── script.js           # クライアント側のJavaScript
├── server.js           # Node.js バックエンド
├── package.json        # 依存パッケージ定義
├── .env.example        # 環境変数のテンプレート
└── README.md           # このファイル
```

## 🔧 使い方

### ファンサイトへのアクセス

1. `http://localhost:3000` でサイトを開く
2. ナビゲーションメニューで各セクションに移動
3. **メッセージを送る** セクションでメッセージを入力
4. 送信するとDiscordのウェブフックに通知される

### メッセージの確認

Discordのウェブフック設定したチャンネルにメッセージが表示されます。

## 🎨 カスタマイズ

### カラーテーマの変更

`style.css` の `:root` セクションを編集：

```css
:root {
    --primary-blue: #0066cc;      /* 青 */
    --secondary-green: #00cc66;   /* 緑 */
    --accent-white: #ffffff;      /* 白 */
    --dark-bg: #f5f5f5;           /* 背景 */
    --text-dark: #333333;         /* テキスト */
}
```

### コンテンツの変更

`index.html` を編集してコンテンツをカスタマイズできます。

## 🌐 デプロイ

### Heroku へのデプロイ

1. **Heroku CLI をインストール**
   ```bash
   npm install -g heroku
   ```

2. **Heroku にログイン**
   ```bash
   heroku login
   ```

3. **アプリを作成**
   ```bash
   heroku create fuma-official-site
   ```

4. **環境変数を設定**
   ```bash
   heroku config:set DISCORD_WEBHOOK_URL=your_webhook_url
   ```

5. **デプロイ**
   ```bash
   git push heroku main
   ```

### Vercel へのデプロイ

1. **Vercel にログイン**
   ```bash
   vercel login
   ```

2. **デプロイ**
   ```bash
   vercel
   ```

## 📝 トラブルシューティング

### エラー: "DISCORD_WEBHOOK_URL environment variable is not set"

解決方法：
- `.env` ファイルが存在することを確認
- `DISCORD_WEBHOOK_URL` が正しく設定されているか確認
- サーバーを再起動

### メッセージが送信されない

解決方法：
- Discord Webhook URL が有効か確認
- ネットワーク接続を確認
- ブラウザのコンソール（F12）でエラーを確認

## 💬 サポート

問題が発生した場合、GitHubの Issues セクションで報告してください。

## 📄 ライセンス

MIT License

## 🙏 謝辞

ふうまさんのファンサイトを作成させていただきました。

---

**FUMA Official Fan Site** 🎮✨
