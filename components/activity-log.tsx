"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { WebhookEvent } from "@/lib/types";

function EventIcon({ source }: { source: string }) {
  if (source === "shopify") {
    return (
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-green-700 dark:bg-green-900 dark:text-green-300">
        S
      </div>
    );
  }
  return (
    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-orange-700 dark:bg-orange-900 dark:text-orange-300">
      n8n
    </div>
  );
}

function statusColors(status: string) {
  switch (status) {
    case "processed":
      return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300";
    case "failed":
      return "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300";
    case "received":
      return "bg-sky-100 text-sky-700 dark:bg-sky-900 dark:text-sky-300";
    default:
      return "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300";
  }
}

export function ActivityLog({ events }: { events: WebhookEvent[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Activity Log</CardTitle>
        <CardDescription>Recent webhook events</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {events.map((event) => (
          <div key={event.id} className="flex items-center gap-3">
            <EventIcon source={event.source} />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{event.event_type}</span>
                <Badge variant="outline" className={`text-[10px] px-1.5 py-0 ${statusColors(event.status)}`}>
                  {event.status}
                </Badge>
              </div>
              <span className="text-xs text-muted-foreground">
                {new Date(event.created_at).toLocaleString()}
              </span>
            </div>
            <Badge variant="outline">{event.source}</Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
