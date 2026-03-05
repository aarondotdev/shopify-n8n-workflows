import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { mockEvents } from "@/lib/mock-data";

export async function GET() {
  try {
    const { data, error } = await supabase
      .from("webhook_events")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(20);

    if (error) throw error;

    return NextResponse.json({
      events: data.length > 0 ? data : mockEvents,
      mock: data.length === 0,
    });
  } catch (error) {
    console.error("Failed to fetch events:", error);
    return NextResponse.json({ events: mockEvents, mock: true });
  }
}
