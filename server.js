const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// ミドルウェア
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Discord Webhook URL
const DISCORD_WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL;

if (!DISCORD_WEBHOOK_URL) {
    console.error('❌ DISCORD_WEBHOOK_URL environment variable is not set!');
    process.exit(1);
}

// メッセージ送信エンドポイント
app.post('/api/send-message', async (req, res) => {
    try {
        const { name, email, message } = req.body;

        // バリデーション
        if (!name || !email || !message) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        // Discordに送信するメッセージを作成
        const discordMessage = {
            embeds: [{
                title: '🎮 新しいメッセージが届きました！',
                description: message,
                color: 0x0066cc,
                fields: [
                    {
                        name: '👤 名前',
                        value: name,
                        inline: true
                    },
                    {
                        name: '📧 メールアドレス',
                        value: email,
                        inline: true
                    },
                    {
                        name: '⏰ 送信時刻',
                        value: new Date().toLocaleString('ja-JP'),
                        inline: true
                    }
                ],
                footer: {
                    text: 'FUMA Official Fan Site'
                }
            }]
        };

        // Discordに送信
        await axios.post(DISCORD_WEBHOOK_URL, discordMessage);

        console.log(`✅ Message sent from ${name} (${email})`);
        res.json({ success: true, message: 'Message sent successfully!' });
    } catch (error) {
        console.error('❌ Error sending message:', error.message);
        res.status(500).json({ error: 'Failed to send message' });
    }
});

// ヘルスチェック
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'FUMA Official Fan Site is running!' });
});

// ホームページ
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// サーバー起動
app.listen(PORT, () => {
    console.log(`🚀 FUMA Official Fan Site server is running on http://localhost:${PORT}`);
    console.log(`✅ Discord Webhook configured`);
});