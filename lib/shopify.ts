const RAW_STORE_URL = process.env.SHOPIFY_STORE_URL || "";
// Strip protocol if present so we always build URLs consistently
const SHOPIFY_STORE_URL = RAW_STORE_URL.replace(/^https?:\/\//, "");
const SHOPIFY_ACCESS_TOKEN = process.env.SHOPIFY_ACCESS_TOKEN;

function getShopifyHeaders() {
  return {
    "Content-Type": "application/json",
    "X-Shopify-Access-Token": SHOPIFY_ACCESS_TOKEN!,
  };
}

function shopifyAdminUrl(endpoint: string) {
  return `https://${SHOPIFY_STORE_URL}/admin/api/2024-01/${endpoint}`;
}

export async function getProducts(limit = 10) {
  const res = await fetch(shopifyAdminUrl(`products.json?limit=${limit}`), {
    headers: getShopifyHeaders(),
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(`Shopify API error: ${res.status}`);
  const data = await res.json();
  return data.products;
}

export async function getOrders(limit = 50) {
  const res = await fetch(
    shopifyAdminUrl(`orders.json?limit=${limit}&status=any`),
    {
      headers: getShopifyHeaders(),
      next: { revalidate: 60 },
    }
  );
  if (!res.ok) throw new Error(`Shopify API error: ${res.status}`);
  const data = await res.json();
  return data.orders;
}

export async function getProductCount() {
  const res = await fetch(shopifyAdminUrl("products/count.json"), {
    headers: getShopifyHeaders(),
  });
  if (!res.ok) throw new Error(`Shopify API error: ${res.status}`);
  const data = await res.json();
  return data.count;
}

export async function getOrderCount() {
  const res = await fetch(shopifyAdminUrl("orders/count.json?status=any"), {
    headers: getShopifyHeaders(),
  });
  if (!res.ok) throw new Error(`Shopify API error: ${res.status}`);
  const data = await res.json();
  return data.count;
}

export function isConfigured() {
  return Boolean(SHOPIFY_STORE_URL && SHOPIFY_ACCESS_TOKEN);
}
