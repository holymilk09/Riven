export const COLORS = {
  bg: "#060a12",
  bgAlt: "#0c1220",
  ocean: "#0a1628",
  land: "#1a2540",
  border: "#1a2340",

  text: "#e8ecf4",
  sub: "#8a98b4",
  dim: "#5a6882",
  green: "#06d6a0",
  red: "#ef4444",
  amber: "#f59e0b",
  blue: "#3b82f6",
  purple: "#a855f7",
  cyan: "#22d3ee",
} as const;

export const VESSEL_SEGMENT_COLORS = {
  capesize: COLORS.green,
  panamax: COLORS.amber,
  supramax: COLORS.blue,
  container: COLORS.purple,
  tanker: COLORS.red,
} as const;

export const SIGNAL_SEVERITY_COLORS = {
  critical: COLORS.red,
  high: COLORS.amber,
  medium: COLORS.blue,
  low: COLORS.dim,
} as const;
