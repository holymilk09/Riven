"use client";

import { useState } from "react";
import type { RouteContract, Direction } from "@riven/shared";

const MOCK_ROUTES: RouteContract[] = [
  {
    id: "c5",
    name: "C5",
    description: "W. Australia → China (Capesize)",
    exchange: "SGX",
    currentRate: 11.85,
    change: 0.45,
    changePercent: 3.95,
    direction: "bull",
    volume: 1240,
    timestamp: new Date().toISOString(),
  },
  {
    id: "c3",
    name: "C3",
    description: "Tubarao → Qingdao (Capesize)",
    exchange: "SGX",
    currentRate: 24.2,
    change: -0.3,
    changePercent: -1.22,
    direction: "bear",
    volume: 890,
    timestamp: new Date().toISOString(),
  },
  {
    id: "p1a",
    name: "P1A",
    description: "Transatlantic RV (Panamax)",
    exchange: "CME",
    currentRate: 14.55,
    change: 0.15,
    changePercent: 1.04,
    direction: "bull",
    volume: 560,
    timestamp: new Date().toISOString(),
  },
  {
    id: "p3a",
    name: "P3A",
    description: "Pacific RV (Panamax)",
    exchange: "SGX",
    currentRate: 12.9,
    change: 0.0,
    changePercent: 0.0,
    direction: "neutral",
    volume: 320,
    timestamp: new Date().toISOString(),
  },
];

function directionColor(direction: Direction): string {
  switch (direction) {
    case "bull":
      return "text-riven-green";
    case "bear":
      return "text-riven-red";
    case "neutral":
      return "text-riven-amber";
  }
}

function directionArrow(direction: Direction): string {
  switch (direction) {
    case "bull":
      return "\u25B2";
    case "bear":
      return "\u25BC";
    case "neutral":
      return "\u25C6";
  }
}

export function RoutePanel() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div
      className={`absolute top-0 left-0 h-full w-72 bg-riven-bg/95 backdrop-blur-sm border-r transition-transform duration-300 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="absolute -right-8 top-4 w-8 h-8 bg-riven-bgAlt border border-l-0 rounded-r flex items-center justify-center text-riven-sub hover:text-riven-text transition-colors"
      >
        <span className="text-xs">{isOpen ? "<" : ">"}</span>
      </button>

      <div className="p-4 h-full overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xs font-mono font-semibold tracking-wider text-riven-sub uppercase">
            FFA Routes
          </h2>
          <span className="text-xs font-mono text-riven-dim">LIVE</span>
        </div>

        <div className="space-y-2">
          {MOCK_ROUTES.map((route) => (
            <div
              key={route.id}
              className="p-3 bg-riven-bgAlt rounded hover:bg-riven-bgAlt/80 cursor-pointer transition-colors"
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-semibold text-riven-text">
                    {route.name}
                  </span>
                  <span className="text-[10px] font-mono text-riven-dim px-1 py-0.5 bg-riven-bg rounded">
                    {route.exchange}
                  </span>
                </div>
                <span
                  className={`font-mono text-sm font-semibold ${directionColor(route.direction)}`}
                >
                  ${route.currentRate.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-riven-dim">
                  {route.description}
                </span>
                <span
                  className={`text-xs font-mono ${directionColor(route.direction)}`}
                >
                  {directionArrow(route.direction)}{" "}
                  {route.changePercent > 0 ? "+" : ""}
                  {route.changePercent.toFixed(2)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
