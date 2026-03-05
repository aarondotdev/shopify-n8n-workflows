"use client";

import { mockWorkflows } from "@/lib/mock-data";
import { WorkflowCard } from "@/components/workflow-card";

export default function WorkflowsPage() {
  return (
    <div>
      <h2 className="mb-4 text-lg font-semibold">n8n Workflows</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {mockWorkflows.map((wf) => (
          <WorkflowCard key={wf.id} workflow={wf} />
        ))}
      </div>
    </div>
  );
}
