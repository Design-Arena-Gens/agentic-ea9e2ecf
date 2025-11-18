export type ServiceLevel = "standard" | "premium" | "vip";

export type EventType =
  | "conference"
  | "concert"
  | "wedding"
  | "festival"
  | "corporate"
  | "sports";

export type VenueType =
  | "convention_center"
  | "stadium"
  | "ballroom"
  | "outdoor"
  | "club"
  | "arena";

export interface VenueProfile {
  capacity: number;
  type: VenueType;
  zones: number;
  notes?: string;
}

export interface EventInput {
  name: string;
  date: string;
  eventType: EventType;
  expectedAttendees: number;
  durationHours: number;
  serviceLevel: ServiceLevel;
  venue: VenueProfile;
  complexityFactor: number;
  alcoholService: boolean;
  vipGuests: number;
}

export interface HistoricalEvent extends EventInput {
  id: string;
  actualAttendees: number;
  departments: Record<string, number>;
  notes?: string;
}

export interface DepartmentRecommendation {
  department: string;
  recommended: number;
  min: number;
  max: number;
  reasoning: string;
  confidence: number;
}

export interface RecommendationResponse {
  baseline: number;
  adjustments: {
    similarityBoost: number;
    serviceLevel: number;
    complexity: number;
    duration: number;
    venue: number;
  };
  departments: DepartmentRecommendation[];
  context: {
    comparableEvents: HistoricalEvent[];
  };
}
