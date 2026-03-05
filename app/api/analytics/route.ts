import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  try {
    const { data: events, error } = await supabase
      .from("webhook_events")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) throw error;

    if (!events || events.length === 0) {
      return NextResponse.json({ analytics: null, mock: true });
    }

    // Events by source
    const bySource: Record<string, number> = {};
    events.forEach((e) => {
      bySource[e.source] = (bySource[e.source] || 0) + 1;
    });

    // Events by type
    const byType: Record<string, number> = {};
    events.forEach((e) => {
      byType[e.event_type] = (byType[e.event_type] || 0) + 1;
    });

    // Events by status
    const byStatus: Record<string, number> = {};
    events.forEach((e) => {
      byStatus[e.status] = (byStatus[e.status] || 0) + 1;
    });

    // Events over time (grouped by day)
    const byDay: Record<string, number> = {};
    events.forEach((e) => {
      const day = new Date(e.created_at).toISOString().split("T")[0];
      byDay[day] = (byDay[day] || 0) + 1;
    });

    // Today's events
    const today = new Date().toISOString().split("T")[0];
    const todayCount = byDay[today] || 0;

    return NextResponse.json({
      analytics: {
        total: events.length,
        today: todayCount,
        bySource: Object.entries(bySource).map(([name, value]) => ({ name, value })),
        byType: Object.entries(byType).map(([name, value]) => ({ name, value })),
        byStatus: Object.entries(byStatus).map(([name, value]) => ({ name, value })),
        byDay: Object.entries(byDay).map(([date, count]) => ({ date, count })),
        recentEvents: events.slice(-20).reverse(),
      },
      mock: false,
    });
  } catch (error) {
    console.error("Failed to fetch analytics:", error);
    return NextResponse.json({ analytics: null, mock: true });
  }
}
