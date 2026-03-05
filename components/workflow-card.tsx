"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { N8nWorkflow } from "@/lib/types";

export function WorkflowCard({ workflow }: { workflow: N8nWorkflow }) {
  const [triggering, setTriggering] = useState(false);
  const [lastResult, setLastResult] = useState<string | null>(null);

  async function handleTrigger() {
    setTriggering(true);
    setLastResult(null);

    try {
      const res = await fetch("/api/n8n/trigger", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          webhook_path: workflow.webhook_url,
          payload: { triggered_from: "dashboard", workflow_id: workflow.id },
        }),
      });
      const data = await res.json();
      setLastResult(data.mock ? "Triggered (mock)" : "Triggered successfully");
    } catch {
      setLastResult("Failed to trigger");
    } finally {
      setTriggering(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <CardTitle>{workflow.name}</CardTitle>
          <Badge
            variant="outline"
            className={
              workflow.status === "active"
                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300"
                : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
            }
          >
            {workflow.status}
          </Badge>
        </div>
        <CardDescription>{workflow.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            {workflow.last_triggered
              ? `Last: ${new Date(workflow.last_triggered).toLocaleString()}`
              : "Never triggered"}
          </span>
          <Button
            size="sm"
            onClick={handleTrigger}
            disabled={triggering || workflow.status === "inactive"}
          >
            {triggering ? "Triggering..." : "Trigger"}
          </Button>
        </div>
        {lastResult && (
          <p className="mt-2 text-xs text-muted-foreground">{lastResult}</p>
        )}
      </CardContent>
    </Card>
  );
}
