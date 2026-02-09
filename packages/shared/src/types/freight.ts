export type FreightIndex = "BDI" | "BCI" | "BPI" | "BSI";

export type Direction = "bull" | "bear" | "neutral";

export interface IndexDataPoint {
  index: FreightIndex;
  value: number;
  change: number;
  changePercent: number;
  date: string;
}

export interface RouteContract {
  id: string;
  name: string;
  description: string;
  exchange: "CME" | "SGX";
  currentRate: number;
  change: number;
  changePercent: number;
  direction: Direction;
  volume?: number;
  timestamp: string;
}

export interface AIForecast {
  id: string;
  route: string;
  direction: Direction;
  confidence: number;
  horizon: string;
  factors: Array<{
    name: string;
    impact: Direction;
    weight: number;
  }>;
  narrative: string;
  disclaimer: string;
  generatedAt: string;
}
