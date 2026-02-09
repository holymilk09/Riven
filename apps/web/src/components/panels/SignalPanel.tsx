"use client";

import { useState } from "react";
import type { Signal, SignalSeverity } from "@riven/shared";
import { SIGNAL_SEVERITY_COLORS } from "@riven/shared";

const MOCK_SIGNALS: Signal[] = [
  {
    id: "1",
    title: "BDI surges +5.2% on Capesize strength",
    summary:
      "Baltic Dry Index posted its largest single-day gain in 3 weeks, driven by rising iron ore demand from Chinese steel mills.",
    severity: "high",
    category: "rate_spike",
    region: "Pacific",
    confidence: 0.87,
    timestamp: new Date().toISOString(),
    source: "Market Data",
  },
  {
    id: "2",
    title: "Port congestion building at Singapore",
    summary:
      "Vessel queue at Singapore anchorage has increased 18% over the past 48 hours. Average waiting time now 4.2 days.",
    severity: "medium",
    category: "port_congestion",
    region: "Southeast Asia",
    confidence: 0.92,
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    source: "AIS Analysis",
  },
  {
    id: "3",
    title: "Red Sea diversions continue",
    summary:
      "Major carriers maintaining Cape of Good Hope routing. Additional 10-14 sailing days adding to ton-mile demand.",
    severity: "critical",
    category: "geopolitical",
    region: "Middle East",
    confidence: 0.95,
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    source: "Geopolitical",
  },
];

function severityBorderClass(severity: SignalSeverity): string {
  switch (severity) {
    case "critical":
      return "border-l-riven-red";
    case "high":
      return "border-l-riven-amber";
    case "medium":
      return "border-l-riven-blue";
    case "low":
      return "border-l-riven-dim";
  }
}

export function SignalPanel() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div
      className={`absolute top-0 right-0 h-full w-80 bg-riven-bg/95 backdrop-blur-sm border-l transition-transform duration-300 ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* Toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="absolute -left-8 top-4 w-8 h-8 bg-riven-bgAlt border border-r-0 rounded-l flex items-center justify-center text-riven-sub hover:text-riven-text transition-colors"
      >
        <span className="text-xs">{isOpen ? ">" : "<"}</span>
      </button>

      <div className="p-4 h-full overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xs font-mono font-semibold tracking-wider text-riven-sub uppercase">
            Signals
          </h2>
          <span className="text-xs font-mono text-riven-dim">
            {MOCK_SIGNALS.length} active
          </span>
        </div>

        <div className="space-y-3">
          {MOCK_SIGNALS.map((signal) => (
            <div
              key={signal.id}
              className={`p-3 bg-riven-bgAlt rounded border-l-2 ${severityBorderClass(signal.severity)}`}
            >
              <div className="flex items-start gap-2 mb-1">
                {signal.severity === "critical" && (
                  <span
                    className="mt-1 h-2 w-2 rounded-full animate-pulse"
                    style={{
                      backgroundColor:
                        SIGNAL_SEVERITY_COLORS[signal.severity],
                    }}
                  />
                )}
                <h3 className="text-sm text-riven-text font-medium leading-tight">
                  {signal.title}
                </h3>
              </div>
              <p className="text-xs text-riven-sub leading-relaxed mt-1">
                {signal.summary}
              </p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-[10px] font-mono text-riven-dim">
                  {signal.source}
                </span>
                <span className="text-[10px] font-mono text-riven-dim">
                  {Math.round(signal.confidence * 100)}% conf
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
