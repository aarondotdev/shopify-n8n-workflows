"use client";

import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AnalyticsCharts } from "@/components/analytics-charts";

interface AnalyticsData {
  total: number;
  today: number;
  bySource: { name: string; value: number }[];
  byType: { name: string; value: number }[];
  byStatus: { name: string; value: number }[];
  byDay: { date: string; count: number }[];
  recentEvents: {
    id: string;
    event_type: string;
    source: string;
    payload: Record<string, unknown>;
    status: string;
    created_at: string;
  }[];
}

async function fetchAnalytics(): Promise<AnalyticsData | null> {
  const res = await fetch("/api/analytics");
  const data = await res.json();
  if (data.mock) return null;
  return data.analytics;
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

function sourceColors(source: string) {
  switch (source) {
    case "shopify":
      return "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300";
    case "n8n":
      return "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300";
    case "telegram-agent":
      return "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300";
    default:
      return "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300";
  }
}

export default function AnalyticsPage() {
  const { data: analytics, isLoading } = useQuery({
    queryKey: ["analytics"],
    queryFn: fetchAnalytics,
    refetchInterval: 30 * 1000,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-zinc-400">Loading...</div>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center text-sm text-zinc-400 dark:border-zinc-800 dark:bg-zinc-900">
        No analytics data yet. Events will appear here once your workflows start running.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">Analytics</h2>

      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Card className="py-4">
          <CardContent className="px-4">
            <p className="text-sm text-muted-foreground">Total Events</p>
            <p className="mt-1 text-2xl font-semibold">{analytics.total}</p>
          </CardContent>
        </Card>
        <Card className="py-4">
          <CardContent className="px-4">
            <p className="text-sm text-muted-foreground">Today</p>
            <p className="mt-1 text-2xl font-semibold">{analytics.today}</p>
          </CardContent>
        </Card>
        <Card className="py-4">
          <CardContent className="px-4">
            <p className="text-sm text-muted-foreground">Sources</p>
            <p className="mt-1 text-2xl font-semibold">{analytics.bySource.length}</p>
          </CardContent>
        </Card>
        <Card className="py-4">
          <CardContent className="px-4">
            <p className="text-sm text-muted-foreground">Event Types</p>
            <p className="mt-1 text-2xl font-semibold">{analytics.byType.length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <AnalyticsCharts
        byDay={analytics.byDay}
        bySource={analytics.bySource}
        byType={analytics.byType}
        byStatus={analytics.byStatus}
      />

      {/* Recent events table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Events</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {analytics.recentEvents.map((event) => (
              <div key={event.id} className="flex items-center gap-3 text-sm">
                <Badge variant="outline" className={sourceColors(event.source)}>
                  {event.source}
                </Badge>
                <span className="flex-1 font-medium">{event.event_type}</span>
                <Badge variant="outline" className={`text-[10px] px-1.5 py-0 ${statusColors(event.status)}`}>
                  {event.status}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {new Date(event.created_at).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
