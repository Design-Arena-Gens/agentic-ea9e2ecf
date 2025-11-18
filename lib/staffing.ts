import historicalEventsData from "../data/historicalEvents.json";
import type {
  DepartmentRecommendation,
  EventInput,
  HistoricalEvent,
  RecommendationResponse
} from "./types";

const historicalEvents = historicalEventsData as HistoricalEvent[];

const departmentUniverse = Array.from(
  new Set(historicalEvents.flatMap((event) => Object.keys(event.departments)))
);

const baseDepartmentRatios = departmentUniverse.reduce<Record<string, number>>((acc, department) => {
  let totalHeadcount = 0;
  let totalAttendees = 0;

  for (const event of historicalEvents) {
    if (event.departments[department]) {
      totalHeadcount += event.departments[department];
      totalAttendees += event.actualAttendees;
    }
  }

  acc[department] = totalAttendees > 0 ? totalHeadcount / totalAttendees : 0.02;
  return acc;
}, {});

function scoreEventSimilarity(input: EventInput, historical: HistoricalEvent): number {
  const eventTypeWeight = input.eventType === historical.eventType ? 1.4 : 1;
  const venueTypeWeight = input.venue.type === historical.venue.type ? 1.25 : 1;
  const zoneWeight = 1 - Math.min(Math.abs(input.venue.zones - historical.venue.zones) / 10, 0.4);

  const attendeeDiff = Math.abs(historical.actualAttendees - input.expectedAttendees);
  const attendeeWeight = 1 - Math.min(attendeeDiff / Math.max(input.expectedAttendees, 1), 0.6);

  const serviceWeight =
    input.serviceLevel === historical.serviceLevel
      ? 1.25
      : input.serviceLevel === "vip"
      ? 1.1
      : 1;

  const complexityDiff = Math.abs(historical.complexityFactor - input.complexityFactor);
  const complexityWeight = 1 - Math.min(complexityDiff / 3, 0.3);

  const vipWeight = 1 - Math.min(Math.abs(historical.vipGuests - input.vipGuests) / (input.vipGuests + 50), 0.25);

  return Math.max(eventTypeWeight * venueTypeWeight * zoneWeight * attendeeWeight * serviceWeight * complexityWeight * vipWeight, 0.05);
}

function toReasoning(department: string, comparable: HistoricalEvent[]): string {
  if (!comparable.length) {
    return `Baseline modeled from overall dataset for ${department}.`;
  }

  const topExamples = comparable
    .slice(0, 2)
    .map((event) => `${event.name} (${event.eventType})`)
    .join(", ");

  return `Weighted from past events like ${topExamples}. Adjusted for service level, zones, and duration.`;
}

function formatRecommendation(
  department: string,
  recommended: number,
  baselineHeadcount: number,
  confidence: number,
  comparableEvents: HistoricalEvent[]
): DepartmentRecommendation {
  const buffer = Math.ceil(Math.max(1, recommended * 0.08));

  return {
    department,
    recommended,
    min: Math.max(1, Math.round(baselineHeadcount - buffer)),
    max: Math.round(recommended + buffer),
    reasoning: toReasoning(department, comparableEvents),
    confidence: Number(confidence.toFixed(2))
  };
}

export function generateRecommendation(event: EventInput): RecommendationResponse {
  const departmentRecommendations: DepartmentRecommendation[] = [];
  const departmentComparables: Record<string, HistoricalEvent[]> = {};

  const adjustments = {
    similarityBoost: 0,
    serviceLevel: 0,
    complexity: 0,
    duration: 0,
    venue: 0
  };

  const allSimilarityScores: number[] = [];

  for (const department of departmentUniverse) {
    let weightedRatioSum = 0;
    let totalWeight = 0;

    const comparableEvents = historicalEvents
      .map((historical) => {
        const weight = scoreEventSimilarity(event, historical);
        const ratio = historical.departments[department]
          ? historical.departments[department] / Math.max(historical.actualAttendees, 1)
          : null;

        return {
          historical,
          weight: ratio ? weight : 0,
          ratio
        };
      })
      .filter((entry) => entry.weight > 0 && entry.ratio !== null)
      .sort((a, b) => b.weight - a.weight);

    departmentComparables[department] = comparableEvents.map((entry) => entry.historical).slice(0, 3);

    for (const entry of comparableEvents) {
      weightedRatioSum += (entry.ratio as number) * entry.weight;
      totalWeight += entry.weight;
      allSimilarityScores.push(entry.weight);
    }

    const baselineRatio = baseDepartmentRatios[department] || 0.015;
    const ratio = totalWeight > 0 ? weightedRatioSum / totalWeight : baselineRatio;

    const baseHeadcount = ratio * event.expectedAttendees;

    const serviceMultiplier = event.serviceLevel === "vip" ? 1.22 : event.serviceLevel === "premium" ? 1.12 : 1;
    const complexityMultiplier = 1 + (event.complexityFactor - 1) * 0.45;
    const durationMultiplier = 1 + Math.max(event.durationHours - 6, 0) * 0.04;
    const zoneMultiplier = 1 + Math.max(event.venue.zones - 5, 0) * 0.06;
    const attendeeMultiplier = event.expectedAttendees > 3000 ? 1.08 : 1;

    const combinedMultiplier =
      serviceMultiplier * complexityMultiplier * durationMultiplier * zoneMultiplier * attendeeMultiplier;

    const recommendedHeadcount = Math.ceil(baseHeadcount * combinedMultiplier);

    adjustments.serviceLevel = serviceMultiplier - 1;
    adjustments.complexity = complexityMultiplier - 1;
    adjustments.duration = durationMultiplier - 1;
    adjustments.venue = zoneMultiplier - 1;

    const confidence = Math.max(0.35, Math.min(0.95, totalWeight / 6 + 0.3));

    departmentRecommendations.push(
      formatRecommendation(department, recommendedHeadcount, baseHeadcount, confidence, departmentComparables[department])
    );
  }

  const baseline = departmentRecommendations.reduce((acc, department) => acc + department.recommended, 0);
  adjustments.similarityBoost = allSimilarityScores.length
    ? Math.min(0.3, allSimilarityScores.reduce((sum, score) => sum + score, 0) / (allSimilarityScores.length * 5))
    : 0;

  return {
    baseline,
    adjustments,
    departments: departmentRecommendations.sort((a, b) => b.recommended - a.recommended),
    context: {
      comparableEvents: Array.from(new Set(Object.values(departmentComparables).flat())).slice(0, 5)
    }
  };
}
