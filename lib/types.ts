export interface ShopifyProduct {
  id: string;
  title: string;
  description: string;
  price: string;
  currency: string;
  image_url: string | null;
  status: "active" | "draft" | "archived";
  inventory_quantity: number;
  vendor: string;
  created_at: string;
}

export interface ShopifyOrder {
  id: string;
  order_number: string;
  customer_name: string;
  customer_email: string;
  total_price: string;
  currency: string;
  financial_status: "paid" | "pending" | "refunded" | "partially_refunded";
  fulfillment_status: "fulfilled" | "unfulfilled" | "partial" | null;
  items_count: number;
  created_at: string;
}

export interface WebhookEvent {
  id: string;
  event_type: string;
  source: "shopify" | "n8n";
  payload: Record<string, unknown>;
  status: "received" | "processed" | "failed";
  created_at: string;
}

export interface N8nWorkflow {
  id: string;
  name: string;
  description: string;
  webhook_url: string;
  last_triggered: string | null;
  status: "active" | "inactive";
}

export interface DashboardStats {
  total_products: number;
  total_orders: number;
  total_revenue: string;
  pending_orders: number;
  events_today: number;
}
