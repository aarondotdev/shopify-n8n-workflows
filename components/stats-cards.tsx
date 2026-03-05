"use client";

import { Card, CardContent } from "@/components/ui/card";
import type { DashboardStats } from "@/lib/types";

export function StatsCards({ stats }: { stats: DashboardStats }) {
  const cards = [
    { label: "Products", value: stats.total_products, color: "bg-blue-500" },
    { label: "Orders", value: stats.total_orders, color: "bg-green-500" },
    { label: "Revenue", value: stats.total_revenue, color: "bg-purple-500" },
    { label: "Pending Orders", value: stats.pending_orders, color: "bg-yellow-500" },
    { label: "Events Today", value: stats.events_today, color: "bg-indigo-500" },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {cards.map((card) => (
        <Card key={card.label} className="py-4">
          <CardContent className="px-4">
            <div className="flex items-center gap-2">
              <div className={`h-2 w-2 rounded-full ${card.color}`} />
              <p className="text-sm text-muted-foreground">{card.label}</p>
            </div>
            <p className="mt-2 text-2xl font-semibold">{card.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
