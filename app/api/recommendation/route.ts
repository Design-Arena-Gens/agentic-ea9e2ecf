import { NextResponse } from "next/server";
import { generateRecommendation } from "@/lib/staffing";
import type { EventInput } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Partial<EventInput>;

    if (!payload || typeof payload.expectedAttendees !== "number") {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const safePayload: EventInput = {
      name: payload.name ?? "Untitled Event",
      date: payload.date ?? new Date().toISOString(),
      eventType: payload.eventType ?? "conference",
      expectedAttendees: payload.expectedAttendees,
      durationHours: payload.durationHours ?? 6,
      serviceLevel: payload.serviceLevel ?? "standard",
      venue: payload.venue ?? {
        capacity: Math.max(500, payload.expectedAttendees * 1.1),
        type: "convention_center",
        zones: 5
      },
      complexityFactor: payload.complexityFactor ?? 1,
      alcoholService: payload.alcoholService ?? false,
      vipGuests: payload.vipGuests ?? 0
    };

    const recommendation = generateRecommendation(safePayload);

    return NextResponse.json(recommendation);
  } catch (error) {
    console.error("recommendation error", error);
    return NextResponse.json({ error: "Unable to generate recommendation" }, { status: 500 });
  }
}
