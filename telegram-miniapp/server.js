const express = require("express");
const crypto = require("node:crypto");
const path = require("node:path");

const app = express();
const PORT = process.env.PORT || 3000;
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function validateTelegramInitData(initData) {
  if (!BOT_TOKEN || !initData) return false;

  const params = new URLSearchParams(initData);
  const receivedHash = params.get("hash");
  if (!receivedHash) return false;

  params.delete("hash");
  const dataCheckString = [...params.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join("\n");

  const secretKey = crypto
    .createHmac("sha256", "WebAppData")
    .update(BOT_TOKEN)
    .digest();

  const calculatedHash = crypto
    .createHmac("sha256", secretKey)
    .update(dataCheckString)
    .digest("hex");

  const a = Buffer.from(calculatedHash, "hex");
  const b = Buffer.from(receivedHash, "hex");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;

  const authDate = Number(params.get("auth_date"));
  if (!Number.isFinite(authDate)) return false;

  // Reject authentication data older than 24 hours.
  return Math.abs(Date.now() / 1000 - authDate) <= 86400;
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, app: "REVENOR", mode: "prototype" });
});

app.post("/api/session", (req, res) => {
  const initData = req.body && req.body.initData;
  if (!BOT_TOKEN) {
    return res.status(503).json({
      ok: false,
      error: "Telegram bot token is not configured on the server yet."
    });
  }

  if (!validateTelegramInitData(initData)) {
    return res.status(401).json({ ok: false, error: "Invalid Telegram session." });
  }

  res.json({ ok: true, message: "Telegram session verified." });
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`REVENOR Mini App is running on port ${PORT}`);
});
