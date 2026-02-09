"use client";

import { useRef, useEffect, useCallback } from "react";
import { COLORS } from "@riven/shared";

const WORLD_BOUNDS = {
  minLat: -85,
  maxLat: 85,
  minLng: -180,
  maxLng: 180,
};

function latToMercatorY(lat: number): number {
  const latRad = (lat * Math.PI) / 180;
  return Math.log(Math.tan(Math.PI / 4 + latRad / 2));
}

function lngToX(lng: number, width: number): number {
  return ((lng - WORLD_BOUNDS.minLng) / (WORLD_BOUNDS.maxLng - WORLD_BOUNDS.minLng)) * width;
}

function latToY(lat: number, height: number): number {
  const maxMercY = latToMercatorY(WORLD_BOUNDS.maxLat);
  const minMercY = latToMercatorY(WORLD_BOUNDS.minLat);
  const mercY = latToMercatorY(lat);
  return ((maxMercY - mercY) / (maxMercY - minMercY)) * height;
}

export function MapCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const drawMap = useCallback((canvas: HTMLCanvasElement) => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height } = canvas;

    // Ocean background
    ctx.fillStyle = COLORS.ocean;
    ctx.fillRect(0, 0, width, height);

    // Grid lines
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 0.5;

    // Longitude lines every 30 degrees
    for (let lng = -180; lng <= 180; lng += 30) {
      const x = lngToX(lng, width);
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    // Latitude lines every 15 degrees
    for (let lat = -75; lat <= 75; lat += 15) {
      const y = latToY(lat, height);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Major shipping route indicators (simplified lines)
    ctx.strokeStyle = COLORS.dim;
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 6]);

    // Suez route indicator
    const suezPoints = [
      { lat: 30, lng: 32 },
      { lat: 12, lng: 45 },
      { lat: 5, lng: 73 },
      { lat: 1, lng: 104 },
      { lat: 22, lng: 114 },
      { lat: 35, lng: 130 },
    ];
    ctx.beginPath();
    suezPoints.forEach((p, i) => {
      const x = lngToX(p.lng, width);
      const y = latToY(p.lat, height);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Cape route indicator
    const capePoints = [
      { lat: 50, lng: -5 },
      { lat: 35, lng: -10 },
      { lat: 5, lng: -5 },
      { lat: -34, lng: 18 },
      { lat: -35, lng: 40 },
      { lat: 5, lng: 73 },
    ];
    ctx.beginPath();
    capePoints.forEach((p, i) => {
      const x = lngToX(p.lng, width);
      const y = latToY(p.lat, height);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    ctx.setLineDash([]);

    // Major port markers
    const ports = [
      { name: "Singapore", lat: 1.3, lng: 103.8 },
      { name: "Shanghai", lat: 31.2, lng: 121.5 },
      { name: "Rotterdam", lat: 51.9, lng: 4.5 },
      { name: "Fujairah", lat: 25.1, lng: 56.3 },
      { name: "Houston", lat: 29.8, lng: -95.4 },
      { name: "Tubarao", lat: -20.3, lng: -40.3 },
      { name: "Qingdao", lat: 36.1, lng: 120.4 },
      { name: "Richards Bay", lat: -28.8, lng: 32.1 },
      { name: "Newcastle", lat: -32.9, lng: 151.8 },
    ];

    ports.forEach((port) => {
      const x = lngToX(port.lng, width);
      const y = latToY(port.lat, height);

      // Port dot
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fillStyle = COLORS.cyan;
      ctx.fill();

      // Port label
      ctx.fillStyle = COLORS.dim;
      ctx.font = "10px 'JetBrains Mono', monospace";
      ctx.textAlign = "left";
      ctx.fillText(port.name, x + 6, y + 3);
    });

    // Equator highlight
    const eqY = latToY(0, height);
    ctx.strokeStyle = COLORS.dim;
    ctx.lineWidth = 0.5;
    ctx.setLineDash([2, 4]);
    ctx.beginPath();
    ctx.moveTo(0, eqY);
    ctx.lineTo(width, eqY);
    ctx.stroke();
    ctx.setLineDash([]);

    // "Awaiting vessel data" overlay
    ctx.fillStyle = COLORS.sub;
    ctx.font = "12px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillText("Awaiting vessel data feed...", width / 2, height - 24);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.scale(dpr, dpr);
      // Reset canvas dimensions for drawing (logical size)
      canvas.width = rect.width;
      canvas.height = rect.height;
      drawMap(canvas);
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [drawMap]);

  return (
    <div ref={containerRef} className="absolute inset-0">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}
