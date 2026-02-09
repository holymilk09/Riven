import { Hono } from "hono";
import type { ApiResponse, Signal } from "@riven/shared";

export const signals = new Hono();

// GET /api/signals - List active signals
signals.get("/", (c) => {
  const response: ApiResponse<Signal[]> = {
    success: true,
    data: [],
    timestamp: new Date().toISOString(),
  };
  return c.json(response);
});

// GET /api/signals/:id - Get single signal
signals.get("/:id", (c) => {
  const id = c.req.param("id");
  const response: ApiResponse<null> = {
    success: true,
    data: null,
    timestamp: new Date().toISOString(),
  };
  return c.json(response);
});
