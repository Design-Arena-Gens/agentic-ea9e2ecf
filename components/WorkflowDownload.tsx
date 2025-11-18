"use client";

import { useState } from "react";
import workflow from "@/data/n8n-workflow.json";

export function WorkflowDownload() {
  const [copied, setCopied] = useState(false);
  const workflowJson = JSON.stringify(workflow, null, 2);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(workflowJson);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (error) {
      console.error("Clipboard copy failed", error);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([workflowJson], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "event-staffing-intelligence.json";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="mt-10 rounded-xl border border-slate-200 bg-white/80 p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-brand-700">Ready-to-import n8n workflow</h2>
          <p className="text-xs text-slate-500">Deploy the same staffing intelligence logic inside your automation stack.</p>
        </div>
        <div className="flex gap-2 text-sm">
          <button
            onClick={handleCopy}
            className="rounded-lg border border-brand-500 bg-white px-3 py-2 font-medium text-brand-600 transition hover:bg-brand-50"
          >
            {copied ? "Copied" : "Copy JSON"}
          </button>
          <button
            onClick={handleDownload}
            className="rounded-lg border border-brand-500 bg-brand-600 px-3 py-2 font-semibold text-white transition hover:bg-brand-500"
          >
            Download
          </button>
        </div>
      </div>
      <pre className="mt-5 max-h-80 overflow-auto rounded-lg border border-slate-200 bg-slate-950/90 p-4 text-[11px] leading-relaxed text-emerald-200">
        {workflowJson}
      </pre>
    </section>
  );
}
