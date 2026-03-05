"use client";

import { useEffect, useState } from "react";
import type {
  ShopifyProduct,
  ShopifyOrder,
  WebhookEvent,
  N8nWorkflow,
  DashboardStats,
} from "@/lib/types";
import {
  mockProducts,
  mockOrders,
  mockEvents,
  mockWorkflows,
  mockStats,
} from "@/lib/mock-data";
import { StatsCards } from "./stats-cards";
import { ProductCard } from "./product-card";
import { OrderTable } from "./order-table";
import { ActivityLog } from "./activity-log";
import { WorkflowCard } from "./workflow-card";

type Tab = "overview" | "products" | "orders" | "workflows";

export function Dashboard() {
  const [tab, setTab] = useState<Tab>("overview");
  const [products, setProducts] = useState<ShopifyProduct[]>(mockProducts);
  const [orders, setOrders] = useState<ShopifyOrder[]>(mockOrders);
  const [events, setEvents] = useState<WebhookEvent[]>(mockEvents);
  const [workflows] = useState<N8nWorkflow[]>(mockWorkflows);
  const [stats, setStats] = useState<DashboardStats>(mockStats);
  const [isMock, setIsMock] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [productsRes, ordersRes, statsRes, eventsRes] =
          await Promise.all([
            fetch("/api/shopify/products"),
            fetch("/api/shopify/orders"),
            fetch("/api/stats"),
            fetch("/api/events"),
          ]);

        const [productsData, ordersData, statsData, eventsData] =
          await Promise.all([
            productsRes.json(),
            ordersRes.json(),
            statsRes.json(),
            eventsRes.json(),
          ]);

        if (!productsData.mock) {
          setProducts(
            productsData.products.map((p: Record<string, unknown>) => ({
              id: String(p.id),
              title: p.title,
              description:
                (p.body_html as string)?.replace(/<[^>]*>/g, "") || "",
              price:
                (p.variants as Record<string, unknown>[])?.[0]?.price || "0",
              currency: "USD",
              image_url: (p.image as Record<string, unknown>)?.src || null,
              status: p.status,
              inventory_quantity:
                (p.variants as Record<string, unknown>[])?.[0]
                  ?.inventory_quantity || 0,
              vendor: p.vendor,
              created_at: p.created_at,
            }))
          );
          setIsMock(false);
        }

        if (!ordersData.mock) {
          setOrders(
            ordersData.orders.map((o: Record<string, unknown>) => ({
              id: String(o.id),
              order_number: `#${o.order_number}`,
              customer_name: (o.customer as Record<string, unknown>)
                ? `${(o.customer as Record<string, unknown>).first_name} ${(o.customer as Record<string, unknown>).last_name}`
                : "Guest",
              customer_email:
                (o.customer as Record<string, unknown>)?.email || "",
              total_price: o.total_price,
              currency: o.currency,
              financial_status: o.financial_status,
              fulfillment_status: o.fulfillment_status,
              items_count: (o.line_items as unknown[])?.length || 0,
              created_at: o.created_at,
            }))
          );
        }

        if (!statsData.mock) setStats(statsData.stats);
        if (!eventsData.mock) setEvents(eventsData.events);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const tabs: { key: Tab; label: string }[] = [
    { key: "overview", label: "Overview" },
    { key: "products", label: "Products" },
    { key: "orders", label: "Orders" },
    { key: "workflows", label: "n8n Workflows" },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold">
                Shopify + n8n Dashboard
              </h1>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Integration demo
                {isMock && !loading && (
                  <span className="ml-2 rounded bg-yellow-100 px-1.5 py-0.5 text-xs text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300">
                    Mock Data
                  </span>
                )}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3 py-1.5 text-xs dark:bg-zinc-800">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                Shopify
              </div>
              <div className="flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3 py-1.5 text-xs dark:bg-zinc-800">
                <div className="h-2 w-2 rounded-full bg-orange-500" />
                n8n
              </div>
              <div className="flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3 py-1.5 text-xs dark:bg-zinc-800">
                <div className="h-2 w-2 rounded-full bg-blue-500" />
                Supabase
              </div>
            </div>
          </div>
          <nav className="mt-4 flex gap-1">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  tab === t.key
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                    : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-zinc-400">Loading...</div>
          </div>
        ) : (
          <>
            {tab === "overview" && (
              <div className="space-y-6">
                <StatsCards stats={stats} />
                <div className="grid gap-6 lg:grid-cols-2">
                  <div>
                    <h2 className="mb-3 text-lg font-semibold">
                      Recent Orders
                    </h2>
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
            )}

            {tab === "products" && (
              <div>
                <h2 className="mb-4 text-lg font-semibold">Products</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            )}

            {tab === "orders" && (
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
            )}

            {tab === "workflows" && (
              <div>
                <h2 className="mb-4 text-lg font-semibold">n8n Workflows</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {workflows.map((wf) => (
                    <WorkflowCard key={wf.id} workflow={wf} />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
