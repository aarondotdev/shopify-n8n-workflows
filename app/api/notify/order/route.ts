  import { NextRequest, NextResponse } from "next/server";
import * as telegram from "@/lib/telegram";

export async function POST(request: NextRequest) {
  const body = await request.json();

  const orderNumber = body.order_number || body.body?.order_number || "N/A";
  const customerName =
    body.customer_name ||
    (body.customer
      ? `${body.customer.first_name || ""} ${body.customer.last_name || ""}`
      : body.body?.customer
        ? `${body.body.customer.first_name || ""} ${body.body.customer.last_name || ""}`
        : "Guest");
  const totalPrice =
    body.total_price || body.body?.total_price || "0.00";
  const currency = body.currency || body.body?.currency || "USD";
  const itemsCount =
    body.line_items?.length ||
    body.body?.line_items?.length ||
    0;

  const message =
    `<b>New Order Created!</b>\n\n` +
    `Order: <b>#${orderNumber}</b>\n` +
    `Customer: ${customerName.trim()}\n` +
    `Total: <b>${currency} ${totalPrice}</b>\n` +
    `Items: ${itemsCount}\n` +
    `Time: ${new Date().toLocaleString()}`;

  if (!telegram.isConfigured()) {
    return NextResponse.json({
      success: true,
      mock: true,
      message: "Telegram not configured — would send: " + message,
    });
  }

  try {
    await telegram.sendMessage(message);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to send Telegram notification:", error);
    return NextResponse.json(
      { error: "Failed to send notification" },
      { status: 500 }
    );
  }
}
