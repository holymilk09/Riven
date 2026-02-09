import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { vessels } from "./routes/vessels";
import { indices } from "./routes/indices";
import { signals } from "./routes/signals";

const app = new Hono();

// Middleware
app.use("*", logger());
app.use(
  "*",
  cors({
    origin: ["http://localhost:3000", "https://onriven.com"],
  })
);

// Health check
app.get("/", (c) => {
  return c.json({
    name: "Riven API",
    version: "0.0.1",
    status: "operational",
    timestamp: new Date().toISOString(),
  });
});

// Routes
app.route("/api/vessels", vessels);
app.route("/api/indices", indices);
app.route("/api/signals", signals);

const PORT = parseInt(process.env.PORT || "4000");

console.log(`Riven API running on port ${PORT}`);

export default {
  port: PORT,
  fetch: app.fetch,
};
