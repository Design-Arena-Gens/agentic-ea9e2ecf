"use client";

import { useMemo } from "react";
import type { RecommendationResponse } from "@/lib/types";

export interface RecommendationPanelProps {
  recommendation: RecommendationResponse | null;
  isLoading: boolean;
}

export function RecommendationPanel({ recommendation, isLoading }: RecommendationPanelProps) {
  const totals = useMemo(() => {
    if (!recommendation) {
      return null;
    }

    const totalRecommended = recommendation.departments.reduce((sum, dept) => sum + dept.recommended, 0);
    const totalMin = recommendation.departments.reduce((sum, dept) => sum + dept.min, 0);
    const totalMax = recommendation.departments.reduce((sum, dept) => sum + dept.max, 0);

    return { totalRecommended, totalMin, totalMax };
  }, [recommendation]);

  if (isLoading) {
    return (
      <div className="mt-6 rounded-xl border border-brand-100 bg-white/70 p-6 text-sm text-slate-600 shadow-sm">
        Processing past events and venue profile...
      </div>
    );
  }

  if (!recommendation) {
    return (
      <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-white/50 p-6 text-sm text-slate-500">
        Submit an event profile to receive staffing recommendations.
      </div>
    );
  }

  return (
    <section className="mt-6 space-y-6">
      <div className="rounded-xl border border-brand-100 bg-white/80 p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-brand-700">Recommended Staffing Mix</h2>
            <p className="text-sm text-slate-500">
              Includes buffers for service expectations, operational zones, and comparable event patterns.
            </p>
          </div>
          {totals && (
            <div className="rounded-lg bg-brand-50 px-4 py-2 text-right">
              <p className="text-xs uppercase tracking-wide text-brand-600">Total headcount</p>
              <p className="text-lg font-semibold text-brand-800">{totals.totalRecommended}</p>
              <p className="text-xs text-brand-500">{totals.totalMin} min · {totals.totalMax} max</p>
            </div>
          )}
        </div>

        <div className="mt-6 overflow-hidden rounded-lg border border-slate-100">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-brand-50/70 text-xs uppercase tracking-wide text-brand-600">
              <tr>
                <th className="px-4 py-2 text-left">Department</th>
                <th className="px-4 py-2 text-right">Recommended</th>
                <th className="px-4 py-2 text-right">Range</th>
                <th className="px-4 py-2 text-left">Confidence</th>
                <th className="px-4 py-2 text-left">Drivers</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white text-sm text-slate-700">
              {recommendation.departments.map((department) => (
                <tr key={department.department}>
                  <td className="px-4 py-3 font-medium text-slate-900">{department.department}</td>
                  <td className="px-4 py-3 text-right text-lg font-semibold text-brand-700">
                    {department.recommended}
                  </td>
                  <td className="px-4 py-3 text-right text-xs text-slate-500">
                    {department.min} – {department.max}
                  </td>
                  <td className="px-4 py-3 text-left text-xs text-slate-500">
                    {(department.confidence * 100).toFixed(0)}%
                  </td>
                  <td className="px-4 py-3 text-left text-xs text-slate-500">
                    {department.reasoning}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-slate-200 bg-white/70 p-5">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-600">Adjustment drivers</h3>
          <dl className="grid grid-cols-2 gap-3 text-xs text-slate-500">
            <div>
              <dt className="font-medium text-slate-600">Similarity lift</dt>
              <dd>{Math.round(recommendation.adjustments.similarityBoost * 100)}%</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-600">Service level</dt>
              <dd>{Math.round(recommendation.adjustments.serviceLevel * 100)}%</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-600">Complexity</dt>
              <dd>{Math.round(recommendation.adjustments.complexity * 100)}%</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-600">Duration</dt>
              <dd>{Math.round(recommendation.adjustments.duration * 100)}%</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-600">Venue zones</dt>
              <dd>{Math.round(recommendation.adjustments.venue * 100)}%</dd>
            </div>
          </dl>
        </div>

        <div className="space-y-3 rounded-xl border border-slate-200 bg-white/70 p-5">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-600">Reference events</h3>
          {recommendation.context.comparableEvents.length === 0 ? (
            <p className="text-xs text-slate-500">No high-similarity events found, relying on global baselines.</p>
          ) : (
            <ul className="space-y-2 text-xs text-slate-600">
              {recommendation.context.comparableEvents.map((event) => (
                <li key={event.id} className="rounded-lg border border-slate-100 bg-white px-3 py-2">
                  <p className="font-medium text-slate-700">{event.name}</p>
                  <p className="text-[11px] text-slate-500">
                    {event.eventType.toUpperCase()} · {event.actualAttendees} attendees · {event.serviceLevel.toUpperCase()} service
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
