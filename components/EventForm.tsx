"use client";

import { useState } from "react";
import type { EventInput, EventType, ServiceLevel, VenueType } from "@/lib/types";

const EVENT_TYPES: { label: string; value: EventType }[] = [
  { label: "Conference", value: "conference" },
  { label: "Concert", value: "concert" },
  { label: "Corporate", value: "corporate" },
  { label: "Festival", value: "festival" },
  { label: "Sports", value: "sports" },
  { label: "Wedding", value: "wedding" }
];

const VENUE_TYPES: { label: string; value: VenueType }[] = [
  { label: "Convention Center", value: "convention_center" },
  { label: "Arena", value: "arena" },
  { label: "Stadium", value: "stadium" },
  { label: "Outdoor", value: "outdoor" },
  { label: "Ballroom", value: "ballroom" },
  { label: "Club", value: "club" }
];

const SERVICE_LEVELS: { label: string; value: ServiceLevel }[] = [
  { label: "Standard", value: "standard" },
  { label: "Premium", value: "premium" },
  { label: "VIP", value: "vip" }
];

const DEFAULT_EVENT: EventInput = {
  name: "Flagship Product Launch",
  date: new Date().toISOString().slice(0, 10),
  eventType: "corporate",
  expectedAttendees: 1800,
  durationHours: 8,
  serviceLevel: "premium",
  venue: {
    capacity: 2000,
    type: "convention_center",
    zones: 6
  },
  complexityFactor: 1.3,
  alcoholService: true,
  vipGuests: 250
};

export interface EventFormProps {
  onEvaluate: (event: EventInput) => void;
}

export function EventForm({ onEvaluate }: EventFormProps) {
  const [event, setEvent] = useState<EventInput>(DEFAULT_EVENT);

  const updateEvent = <K extends keyof EventInput>(field: K, value: EventInput[K]) => {
    setEvent((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (eventForm: React.FormEvent) => {
    eventForm.preventDefault();
    onEvaluate(event);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-6 rounded-xl bg-white/90 p-6 shadow-sm backdrop-blur lg:grid-cols-2"
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Event Name</label>
          <input
            type="text"
            value={event.name}
            onChange={(e) => updateEvent("name", e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-inner focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Event Type</label>
          <select
            value={event.eventType}
            onChange={(e) => updateEvent("eventType", e.target.value as EventType)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-inner focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
          >
            {EVENT_TYPES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Expected Attendees</label>
            <input
              type="number"
              min={50}
              value={event.expectedAttendees}
              onChange={(e) => updateEvent("expectedAttendees", Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-inner focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">VIP Guests</label>
            <input
              type="number"
              min={0}
              value={event.vipGuests}
              onChange={(e) => updateEvent("vipGuests", Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-inner focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Event Duration (hrs)</label>
            <input
              type="number"
              min={1}
              value={event.durationHours}
              onChange={(e) => updateEvent("durationHours", Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-inner focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Complexity (0.8 - 2.0)</label>
            <input
              type="number"
              min={0.8}
              max={2}
              step={0.1}
              value={event.complexityFactor}
              onChange={(e) => updateEvent("complexityFactor", Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-inner focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Service Model</label>
          <div className="mt-1 flex gap-2">
            {SERVICE_LEVELS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => updateEvent("serviceLevel", option.value)}
                className={`flex-1 rounded-lg border px-3 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-brand-200 ${
                  event.serviceLevel === option.value
                    ? "border-brand-500 bg-brand-500 text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-brand-300"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Venue Type</label>
          <select
            value={event.venue.type}
            onChange={(e) =>
              updateEvent("venue", {
                ...event.venue,
                type: e.target.value as VenueType
              })
            }
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-inner focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
          >
            {VENUE_TYPES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Venue Capacity</label>
            <input
              type="number"
              min={100}
              value={event.venue.capacity}
              onChange={(e) =>
                updateEvent("venue", {
                  ...event.venue,
                  capacity: Number(e.target.value)
                })
              }
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-inner focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Operational Zones</label>
            <input
              type="number"
              min={1}
              value={event.venue.zones}
              onChange={(e) =>
                updateEvent("venue", {
                  ...event.venue,
                  zones: Number(e.target.value)
                })
              }
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-inner focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
            />
          </div>
        </div>
        <label className="flex items-center gap-3 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={event.alcoholService}
            onChange={(e) => updateEvent("alcoholService", e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-400"
          />
          Alcohol service required
        </label>
        <button
          type="submit"
          className="mt-2 inline-flex w-full items-center justify-center rounded-lg border border-brand-500 bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
        >
          Generate Staffing Plan
        </button>
      </div>
    </form>
  );
}
