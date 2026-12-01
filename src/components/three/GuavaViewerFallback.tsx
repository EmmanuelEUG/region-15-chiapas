import React from "react";

export function GuavaViewerFallback() {
  return (
    <div
      data-testid="guava-3d-fallback"
      className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-[#E86F68]/25 bg-[radial-gradient(circle_at_50%_45%,rgba(232,111,104,0.22),rgba(7,26,23,0.95)_70%)] p-6 text-center"
    >
      <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#D9A441]/40 bg-gradient-to-br from-[#A8C95B] via-[#E8C44F] to-[#E86F68] shadow-[0_0_45px_rgba(232,111,104,0.28)]">
        <div className="h-16 w-16 rounded-full bg-[#E86F68]/85 ring-4 ring-[#F7F3EB]/60" />
      </div>
      <p className="font-mono-code mt-4 text-[11px] uppercase tracking-[0.2em] text-[#5EEAD4]">
        Psidium guajava
      </p>
      <p className="mt-1 text-xs text-white/70">
        Vista botánica estilizada · Fruta elegida
      </p>
    </div>
  );
}
