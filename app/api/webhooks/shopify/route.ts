import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  const topic = request.headers.get("x-shopify-topic");
  const body = await request.json();

  const event = {
    event_type: topic || "unknown",
    source: "shopify",
    payload: body,
    status: "received",
    created_at: new Date().toISOString(),
  };

  try {
    const { error } = await supabase.from("webhook_events").insert(event);
    if (error) console.error("Failed to store webhook event:", error);
  } catch (err) {
    console.error("Supabase error:", err);
  }

  return NextResponse.json({ received: true });
}
