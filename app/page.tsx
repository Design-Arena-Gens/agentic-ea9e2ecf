"use client";

import { useState } from "react";
import { EventForm } from "@/components/EventForm";
import { RecommendationPanel } from "@/components/RecommendationPanel";
import { WorkflowDownload } from "@/components/WorkflowDownload";
import { HistoricalOverview } from "@/components/HistoricalOverview";
import type { EventInput, RecommendationResponse } from "@/lib/types";

export default function Home() {
  const [recommendation, setRecommendation] = useState<RecommendationResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleEvaluate = async (event: EventInput) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/recommendation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(event)
      });

      if (!response.ok) {
        const payload = await response.json();
        throw new Error(payload.error || "Unable to generate staffing plan");
      }

      const payload = (await response.json()) as RecommendationResponse;
      setRecommendation(payload);
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "Unexpected error";
      setError(message);
      setRecommendation(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <EventForm onEvaluate={handleEvaluate} />
      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50/80 px-4 py-3 text-sm text-rose-600">
          {error}
        </div>
      )}
      <RecommendationPanel recommendation={recommendation} isLoading={isLoading} />
      <WorkflowDownload />
      <HistoricalOverview />
    </div>
  );
}
