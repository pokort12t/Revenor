# REVENOR — Telegram Mini App

A fresh prototype for the REVENOR medieval persistent-world strategy game.

## Current prototype
- Mobile-first Telegram Mini App interface
- Interactive fantasy map with 12 selectable regions
- Local demo state for founding one kingdom
- Telegram Web Apps SDK initialization
- Express server with a health endpoint
- Server-side Telegram initData validation foundation

## Run locally
Requires Node.js 20 or newer.

```bash
npm install
npm start
```

Open http://localhost:3000

## Telegram setup (next deployment step)
1. Create a bot with @BotFather and obtain its token.
2. Deploy this folder to a host that provides HTTPS.
3. Set the server environment variable TELEGRAM_BOT_TOKEN. Never put the bot token in browser code or commit it to Git.
4. Configure the bot's Main Mini App URL with the deployed HTTPS address.

## Important
This is only the first playable UI prototype. Kingdom ownership currently exists only in the browser session and is not shared or persisted. Multiplayer, PostgreSQL storage, authoritative game rules, real-time world simulation, and bot setup are not implemented yet.
