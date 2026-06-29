# Summer Idle Buster

夏休みダラダラ防止クエストのVercelデプロイ用プロジェクトです。

## Files

- `index.html` - フロントエンド本体
- `api/gemini.js` - Gemini API用Vercel Function
- `api/firebase-config.js` - Firebase設定配信用Vercel Function
- `firestore.rules` - Firestoreセキュリティルール
- `firebase.json` - Firebase CLI設定

## Environment Variables

Vercel側で以下を設定してください。

- `GEMINI_API_KEY`
- `FIREBASE_API_KEY`
- `FIREBASE_AUTH_DOMAIN`
- `FIREBASE_PROJECT_ID`
- `FIREBASE_STORAGE_BUCKET`
- `FIREBASE_MESSAGING_SENDER_ID`
- `FIREBASE_APP_ID`

