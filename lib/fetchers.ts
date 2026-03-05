import type { ShopifyProduct, ShopifyOrder } from "./types";

export function mapShopifyProduct(p: Record<string, unknown>): ShopifyProduct {
  return {
    id: String(p.id),
    title: p.title as string,
    description: (p.body_html as string)?.replace(/<[^>]*>/g, "") || "",
    price: (p.variants as Record<string, unknown>[])?.[0]?.price as string || "0",
    currency: "USD",
    image_url: ((p.image as Record<string, unknown>)?.src as string) || null,
    status: p.status as ShopifyProduct["status"],
    inventory_quantity:
      ((p.variants as Record<string, unknown>[])?.[0]
        ?.inventory_quantity as number) || 0,
    vendor: p.vendor as string,
    created_at: p.created_at as string,
  };
}

export function mapShopifyOrder(o: Record<string, unknown>): ShopifyOrder {
  return {
    id: String(o.id),
    order_number: `#${o.order_number}`,
    customer_name: (o.customer as Record<string, unknown>)
      ? `${(o.customer as Record<string, unknown>).first_name} ${(o.customer as Record<string, unknown>).last_name}`
      : "Guest",
    customer_email:
      ((o.customer as Record<string, unknown>)?.email as string) || "",
    total_price: o.total_price as string,
    currency: o.currency as string,
    financial_status: o.financial_status as ShopifyOrder["financial_status"],
    fulfillment_status: o.fulfillment_status as ShopifyOrder["fulfillment_status"],
    items_count: (o.line_items as unknown[])?.length || 0,
    created_at: o.created_at as string,
  };
}
