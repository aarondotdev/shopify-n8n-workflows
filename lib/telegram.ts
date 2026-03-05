const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

export async function sendMessage(text: string) {
  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text,
      parse_mode: "HTML",
    }),
  });
  if (!res.ok) throw new Error(`Telegram API error: ${res.status}`);
  return res.json();
}

export function isConfigured() {
  return Boolean(
    TELEGRAM_BOT_TOKEN &&
      TELEGRAM_CHAT_ID &&
      TELEGRAM_BOT_TOKEN !== "your-bot-token-here"
  );
}
