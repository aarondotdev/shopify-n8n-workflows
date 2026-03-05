import { NextRequest, NextResponse } from "next/server";
import * as n8n from "@/lib/n8n";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { webhook_path, payload } = body;

  if (!webhook_path) {
    return NextResponse.json(
      { error: "webhook_path is required" },
      { status: 400 }
    );
  }

  if (!n8n.isConfigured()) {
    // Mock response when n8n is not configured
    return NextResponse.json({
      success: true,
      mock: true,
      message: `Would trigger n8n webhook: ${webhook_path}`,
      timestamp: new Date().toISOString(),
    });
  }

  try {
    const result = await n8n.triggerWebhook(webhook_path, payload || {});
    return NextResponse.json({ success: true, mock: false, result });
  } catch (error) {
    console.error("Failed to trigger n8n webhook:", error);
    return NextResponse.json(
      { error: "Failed to trigger workflow" },
      { status: 500 }
    );
  }
}
