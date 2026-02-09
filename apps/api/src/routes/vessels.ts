import { Hono } from "hono";
import type { ApiResponse, VesselPosition } from "@riven/shared";

export const vessels = new Hono();

// GET /api/vessels - List all vessel positions
vessels.get("/", (c) => {
  const response: ApiResponse<VesselPosition[]> = {
    success: true,
    data: [],
    timestamp: new Date().toISOString(),
  };
  return c.json(response);
});

// GET /api/vessels/:mmsi - Get single vessel
vessels.get("/:mmsi", (c) => {
  const mmsi = c.req.param("mmsi");
  const response: ApiResponse<null> = {
    success: true,
    data: null,
    timestamp: new Date().toISOString(),
  };
  return c.json(response);
});

// GET /api/vessels/fleet-stats - Fleet statistics
vessels.get("/fleet-stats", (c) => {
  const response: ApiResponse<Record<string, number>> = {
    success: true,
    data: {
      total: 0,
      capesize: 0,
      panamax: 0,
      supramax: 0,
      container: 0,
      tanker: 0,
    },
    timestamp: new Date().toISOString(),
  };
  return c.json(response);
});
