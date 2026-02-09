import { Hono } from "hono";
import type { ApiResponse, IndexDataPoint } from "@riven/shared";

export const indices = new Hono();

// GET /api/indices - Latest freight indices
indices.get("/", (c) => {
  const response: ApiResponse<IndexDataPoint[]> = {
    success: true,
    data: [],
    timestamp: new Date().toISOString(),
  };
  return c.json(response);
});

// GET /api/indices/:index - Historical data for a specific index
indices.get("/:index", (c) => {
  const index = c.req.param("index");
  const response: ApiResponse<IndexDataPoint[]> = {
    success: true,
    data: [],
    timestamp: new Date().toISOString(),
  };
  return c.json(response);
});
