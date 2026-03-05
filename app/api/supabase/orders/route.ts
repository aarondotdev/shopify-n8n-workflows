import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  try {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    return NextResponse.json({ orders: data || [], count: data?.length || 0 });
  } catch (error) {
    console.error("Failed to fetch orders from Supabase:", error);
    return NextResponse.json({ orders: [], count: 0 });
  }
}
