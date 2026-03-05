import { NextResponse } from "next/server";
import * as shopify from "@/lib/shopify";
import { mockOrders } from "@/lib/mock-data";

export async function GET() {
  if (!shopify.isConfigured()) {
    return NextResponse.json({ orders: mockOrders, mock: true });
  }

  try {
    const orders = await shopify.getOrders();
    return NextResponse.json({ orders, mock: false });
  } catch (error) {
    console.error("Failed to fetch orders:", error);
    return NextResponse.json({ orders: mockOrders, mock: true });
  }
}
