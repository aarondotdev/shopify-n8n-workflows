"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { ShopifyProduct } from "@/lib/types";

function statusColors(status: string) {
  switch (status) {
    case "active":
      return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300";
    case "draft":
      return "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300";
    case "archived":
      return "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300";
    default:
      return "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300";
  }
}

export function ProductCard({ product }: { product: ShopifyProduct }) {
  return (
    <Card className="py-0 overflow-hidden">
      <div className="flex h-32 items-center justify-center bg-muted">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <svg
            className="h-10 w-10 text-muted-foreground"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
            />
          </svg>
        )}
      </div>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <h3 className="font-medium">{product.title}</h3>
          <Badge variant="outline" className={statusColors(product.status)}>{product.status}</Badge>
        </div>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
          {product.description}
        </p>
        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="font-semibold">
            ${product.price} {product.currency}
          </span>
          <span className="text-muted-foreground">
            Stock: {product.inventory_quantity}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
