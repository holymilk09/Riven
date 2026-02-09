"use client";

import { MapCanvas } from "@/components/map/MapCanvas";
import { TopBar } from "@/components/ui/TopBar";
import { SignalPanel } from "@/components/panels/SignalPanel";
import { RoutePanel } from "@/components/panels/RoutePanel";

export default function DashboardPage() {
  return (
    <div className="h-screen w-screen flex flex-col bg-riven-bg">
      <TopBar />
      <div className="flex-1 relative overflow-hidden">
        <MapCanvas />
        <SignalPanel />
        <RoutePanel />
      </div>
    </div>
  );
}
