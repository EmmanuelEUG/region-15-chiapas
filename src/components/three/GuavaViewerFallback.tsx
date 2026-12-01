import React from "react";

export function GuavaViewerFallback() {
  return (
    <div
      data-testid="guava-3d-fallback"
      className="flex h-full w-full flex-col items-center justify-center rounded-2xl bg-[radial-gradient(circle_at_50%_45%,rgba(255,224,74,0.3),rgba(36,28,20,0.96)_72%)] p-6 text-center"
    >
      <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#FFF994]/60 bg-gradient-to-br from-[#CFD55F] via-[#FFE04A] to-[#FF9781] shadow-[0_0_40px_rgba(233,85,67,0.3)]">
        <div className="h-16 w-16 rounded-full bg-[#E95543]/90 ring-4 ring-[#FFF994]/70" />
      </div>
      <p className="font-mono-code mt-4 text-[11px] uppercase tracking-[0.2em] text-[#FFE04A]">
        Psidium guajava
      </p>
      <p className="mt-1 text-xs text-[#FCF8EE]/80">
        Vista botánica estilizada · Fruta elegida
      </p>
    </div>
  );
}
