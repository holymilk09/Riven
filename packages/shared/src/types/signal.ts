export type SignalSeverity = "critical" | "high" | "medium" | "low";

export type SignalCategory =
  | "rate_spike"
  | "geopolitical"
  | "port_congestion"
  | "fleet_movement"
  | "weather"
  | "anomaly";

export interface Signal {
  id: string;
  title: string;
  summary: string;
  severity: SignalSeverity;
  category: SignalCategory;
  region?: string;
  affectedRoutes?: string[];
  confidence: number;
  timestamp: string;
  source: string;
}
