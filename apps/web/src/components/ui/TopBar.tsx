"use client";

export function TopBar() {
  return (
    <header className="h-12 flex items-center justify-between px-4 border-b bg-riven-bg/90 backdrop-blur-sm z-50">
      <div className="flex items-center gap-4">
        <h1 className="font-mono text-sm font-bold tracking-[0.2em] text-riven-text uppercase">
          Riven
        </h1>
        <span className="text-xs text-riven-dim">
          Freight Market Intelligence
        </span>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-riven-green animate-pulse" />
          <span className="text-xs font-mono text-riven-sub">LIVE</span>
        </div>
        <nav className="flex items-center gap-4 text-xs text-riven-sub">
          <button className="hover:text-riven-text transition-colors">
            Map
          </button>
          <button className="hover:text-riven-text transition-colors">
            Routes
          </button>
          <button className="hover:text-riven-text transition-colors">
            Signals
          </button>
          <button className="hover:text-riven-text transition-colors">
            Fleet
          </button>
        </nav>
      </div>
    </header>
  );
}
