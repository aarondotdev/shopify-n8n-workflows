"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchOrders } from "@/lib/queries";
import { OrderTable } from "@/components/order-table";

export default function OrdersPage() {
  const { data: orders = [], isLoading } = useQuery({
    queryKey: ["orders"],
    queryFn: fetchOrders,
    refetchInterval: 10 * 1000,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-zinc-400">Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-4 text-lg font-semibold">Orders</h2>
      {orders.length > 0 ? (
        <OrderTable orders={orders} />
      ) : (
        <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center text-sm text-zinc-400 dark:border-zinc-800 dark:bg-zinc-900">
          No orders yet. Orders will appear here once customers place them in your Shopify store.
        </div>
      )}
    </div>
  );
}
