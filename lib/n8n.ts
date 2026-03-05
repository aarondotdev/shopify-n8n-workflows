const RAW_N8N_URL = process.env.N8N_BASE_URL || "";
// Extract the base domain (strip any /mcp-server/http or trailing paths)
const N8N_BASE_URL = RAW_N8N_URL.replace(/\/mcp-server.*$/, "").replace(/\/$/, "");
const N8N_API_KEY = process.env.N8N_API_KEY;

export async function triggerWebhook(webhookPath: string, payload: unknown) {
  const url = `${N8N_BASE_URL}/webhook/${webhookPath}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`n8n webhook error: ${res.status}`);
  return res.json();
}

export async function getWorkflows() {
  const res = await fetch(`${N8N_BASE_URL}/api/v1/workflows`, {
    headers: {
      "Content-Type": "application/json",
      "X-N8N-API-KEY": N8N_API_KEY!,
    },
  });
  if (!res.ok) throw new Error(`n8n API error: ${res.status}`);
  return res.json();
}

export function isConfigured() {
  return Boolean(N8N_BASE_URL);
}
