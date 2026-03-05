import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  const topic = request.headers.get("x-shopify-topic");
  const body = await request.json();

  // Log the webhook event
  try {
    await supabase.from("webhook_events").insert({
      event_type: topic || "unknown",
      source: "shopify",
      payload: body,
      status: "received",
    });
  } catch (err) {
    console.error("Failed to log webhook event:", err);
  }

  // Sync data to Supabase based on topic
  try {
    if (topic === "orders/create" || topic === "orders/updated") {
      await syncOrder(body);
    } else if (topic === "products/create" || topic === "products/update") {
      await syncProduct(body);
    }

    // Mark event as processed
    await supabase
      .from("webhook_events")
      .update({ status: "processed" })
      .eq("event_type", topic)
      .order("created_at", { ascending: false })
      .limit(1);
  } catch (err) {
    console.error("Failed to sync webhook data:", err);
  }

  return NextResponse.json({ received: true });
}

async function syncOrder(order: Record<string, unknown>) {
  const customer = order.customer as Record<string, unknown> | null;
  const lineItems = order.line_items as unknown[] | null;

  const row = {
    id: String(order.id),
    order_number: String(order.order_number),
    customer_name: customer
      ? `${customer.first_name || ""} ${customer.last_name || ""}`.trim()
      : "Guest",
    customer_email: (customer?.email as string) || "",
    total_price: parseFloat(order.total_price as string) || 0,
    currency: (order.currency as string) || "USD",
    financial_status: order.financial_status as string,
    fulfillment_status: order.fulfillment_status as string | null,
    items_count: lineItems?.length || 0,
    synced_at: new Date().toISOString(),
  };

  await supabase.from("orders").upsert(row, { onConflict: "id" });
}

async function syncProduct(product: Record<string, unknown>) {
  const variants = product.variants as Record<string, unknown>[] | null;
  const image = product.image as Record<string, unknown> | null;

  const row = {
    id: String(product.id),
    title: product.title as string,
    description: ((product.body_html as string) || "").replace(/<[^>]*>/g, ""),
    price: variants?.[0]?.price ? parseFloat(variants[0].price as string) : 0,
    currency: "USD",
    image_url: (image?.src as string) || null,
    status: product.status as string,
    inventory_quantity: (variants?.[0]?.inventory_quantity as number) || 0,
    vendor: product.vendor as string,
    synced_at: new Date().toISOString(),
  };

  await supabase.from("products").upsert(row, { onConflict: "id" });
}
