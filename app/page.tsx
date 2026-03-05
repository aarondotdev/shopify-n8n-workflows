"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchOrders, fetchStats, fetchEvents } from "@/lib/queries";
import { StatsCards } from "@/components/stats-cards";
import { OrderTable } from "@/components/order-table";
import { ActivityLog } from "@/components/activity-log";

export default function OverviewPage() {
  const { data: orders = [] } = useQuery({
    queryKey: ["orders"],
    queryFn: fetchOrders,
    refetchInterval: 10 * 1000,
  });
  const { data: stats } = useQuery({
    queryKey: ["stats"],
    queryFn: fetchStats,
    refetchInterval: 10 * 1000,
  });
  const { data: events } = useQuery({
    queryKey: ["events"],
    queryFn: fetchEvents,
    refetchInterval: 10 * 1000,
  });
  const isLoading = !stats || !events;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-zinc-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <StatsCards stats={stats} />
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <h2 className="mb-3 text-lg font-semibold">Recent Orders</h2>
          {orders.length > 0 ? (
            <OrderTable orders={orders.slice(0, 3)} />
          ) : (
            <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center text-sm text-zinc-400 dark:border-zinc-800 dark:bg-zinc-900">
              No orders yet
            </div>
          )}
        </div>
        <ActivityLog events={events} />
      </div>
    </div>
  );
}
