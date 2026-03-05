import type { ShopifyProduct, ShopifyOrder, WebhookEvent, DashboardStats } from "./types";
import { mockProducts, mockOrders, mockEvents, mockStats } from "./mock-data";
import { mapShopifyProduct, mapShopifyOrder } from "./fetchers";

export async function fetchProducts(): Promise<ShopifyProduct[]> {
  const res = await fetch("/api/shopify/products");
  const data = await res.json();
  if (!data.mock) {
    return data.products.map(mapShopifyProduct);
  }
  return mockProducts;
}

export async function fetchOrders(): Promise<ShopifyOrder[]> {
  const res = await fetch("/api/shopify/orders");
  const data = await res.json();
  if (!data.mock) {
    return data.orders.map(mapShopifyOrder);
  }
  return mockOrders;
}

export async function fetchStats(): Promise<DashboardStats> {
  const res = await fetch("/api/stats");
  const data = await res.json();
  if (!data.mock) return data.stats;
  return mockStats;
}

export async function fetchEvents(): Promise<WebhookEvent[]> {
  const res = await fetch("/api/events");
  const data = await res.json();
  if (!data.mock) return data.events;
  return mockEvents;
}
