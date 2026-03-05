"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/", label: "Overview" },
  { href: "/products", label: "Products" },
  { href: "/orders", label: "Orders" },
  { href: "/workflows", label: "n8n Workflows" },
  { href: "/analytics", label: "Analytics" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <header className="border-b bg-card">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold">Shopify + n8n Dashboard</h1>
            <p className="text-sm text-muted-foreground">Integration demo</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="gap-1.5">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              Shopify
            </Badge>
            <Badge variant="outline" className="gap-1.5">
              <div className="h-2 w-2 rounded-full bg-orange-500" />
              n8n
            </Badge>
            <Badge variant="outline" className="gap-1.5">
              <div className="h-2 w-2 rounded-full bg-blue-500" />
              Supabase
            </Badge>
            <Badge variant="outline" className="gap-1.5">
              <div className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              Realtime
            </Badge>
          </div>
        </div>
        <nav className="mt-4 flex gap-1">
          {links.map((link) => (
            <Button
              key={link.href}
              asChild
              variant={pathname === link.href ? "default" : "ghost"}
              size="sm"
            >
              <Link href={link.href}>{link.label}</Link>
            </Button>
          ))}
        </nav>
      </div>
    </header>
  );
}
