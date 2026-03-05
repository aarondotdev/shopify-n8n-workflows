import { NextResponse } from "next/server";
import * as shopify from "@/lib/shopify";
import { mockProducts } from "@/lib/mock-data";

export async function GET() {
  if (!shopify.isConfigured()) {
    return NextResponse.json({ products: mockProducts, mock: true });
  }

  try {
    const products = await shopify.getProducts();
    return NextResponse.json({ products, mock: false });
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return NextResponse.json({ products: mockProducts, mock: true });
  }
}
