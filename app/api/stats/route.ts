import { NextResponse } from "next/server";
import * as shopify from "@/lib/shopify";
import { supabase } from "@/lib/supabase";
import { mockStats } from "@/lib/mock-data";

export async function GET() {
  if (!shopify.isConfigured()) {
    return NextResponse.json({ stats: mockStats, mock: true });
  }

  try {
    const [productCount, orderCount, ordersRes, eventsRes] = await Promise.all([
      shopify.getProductCount(),
      shopify.getOrderCount(),
      shopify.getOrders(50),
      supabase
        .from("webhook_events")
        .select("id", { count: "exact" })
        .gte("created_at", new Date().toISOString().split("T")[0]),
    ]);

    const totalRevenue = ordersRes.reduce(
      (sum: number, o: { total_price: string }) =>
        sum + parseFloat(o.total_price || "0"),
      0
    );

    const pendingOrders = ordersRes.filter(
      (o: { financial_status: string }) => o.financial_status === "pending"
    ).length;

    return NextResponse.json({
      stats: {
        total_products: productCount,
        total_orders: orderCount,
        total_revenue: `$${totalRevenue.toFixed(2)}`,
        pending_orders: pendingOrders,
        events_today: eventsRes.count || 0,
      },
      mock: false,
    });
  } catch (error) {
    console.error("Failed to fetch stats:", error);
    return NextResponse.json({ stats: mockStats, mock: true });
  }
}
