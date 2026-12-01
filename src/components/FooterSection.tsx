"use client";

import React, { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { ArrowUp, Compass, Download, QrCode, X } from "lucide-react";
import { MEDIA_ATTRIBUTIONS, REGION_OVERVIEW } from "@/data/region15";

export function FooterSection() {
  const [qrOpen, setQrOpen] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [qrError, setQrError] = useState<boolean>(false);
  const [currentUrl, setCurrentUrl] = useState<string>("");
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!qrOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const url =
      typeof window !== "undefined"
        ? window.location.origin
        : "https://region-15-chiapas.vercel.app";

    let cancelled = false;
    QRCode.toDataURL(url, {
      width: 512,
      margin: 2,
      errorCorrectionLevel: "H",
      color: { dark: "#071A17", light: "#FFFFFF" },
    })
      .then((dataUrl) => {
        if (!cancelled) {
          setCurrentUrl(url);
          setQrError(false);
          setQrDataUrl(dataUrl);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setCurrentUrl(url);
          setQrDataUrl("");
          setQrError(true);
        }
      });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQrOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelled = true;
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [qrOpen]);

  return (
    <footer className="relative border-t border-white/10 bg-[#050C0B] py-16 text-[#F7F3EB]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.25em] text-[#5EEAD4]">
              <Compass className="h-4 w-4 text-[#D9A441]" />
              <span>
                {REGION_OVERVIEW.code} · {REGION_OVERVIEW.state}
              </span>
            </div>
            <h2 className="font-display mt-2 text-3xl font-semibold sm:text-4xl">
              {REGION_OVERVIEW.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/65">
              Página interactiva de exhibición cultural y geográfica diseñada para
              padres de familia y visitantes del evento.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[#14B8A6]/45 bg-[#14B8A6]/15 px-5 py-2.5 text-xs font-semibold text-[#5EEAD4] transition hover:bg-[#14B8A6] hover:text-[#050C0B]"
            >
              <QrCode className="h-4 w-4" />
              Mostrar código QR
            </button>
            <a
              href="#inicio"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-medium text-white/85 transition hover:border-white/35"
            >
              <ArrowUp className="h-4 w-4" />
              Volver arriba
            </a>
          </div>
        </div>

        {/* Media & Archival Photo Attributions */}
        <details className="mt-6 rounded-2xl border border-white/8 bg-white/[0.02] p-4 text-xs text-white/55">
          <summary className="cursor-pointer font-mono-code text-[11px] uppercase tracking-wider text-white/70">
            Créditos geográficos y atribuciones fotográficas
          </summary>
          <ul className="mt-3 space-y-1.5 pl-4 list-disc">
            <li>
              Datos territoriales y climáticos basados en INEGI y CEIEG Chiapas
              (Región XV Meseta Comiteca Tojolabal).
            </li>
            {MEDIA_ATTRIBUTIONS.map((credit) => (
              <li key={credit}>{credit}</li>
            ))}
          </ul>
        </details>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-xs text-white/45">
          <span>Región XV · Meseta Comiteca Tojolabal · Chiapas, México</span>
          <span className="font-mono-code">{REGION_OVERVIEW.coordinates}</span>
        </div>
      </div>

      {/* Dynamic Client-Side QR Modal */}
      {qrOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setQrOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Código QR para compartir la página"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm overscroll-contain rounded-3xl border border-white/15 bg-[#071A17] p-6 text-center shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-xs uppercase tracking-widest text-[#5EEAD4]">
                Comparte la exhibición
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setQrOpen(false)}
                aria-label="Cerrar código QR"
                className="rounded-full bg-white/10 p-1.5 text-white/80 hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex justify-center rounded-2xl bg-white p-4">
              {qrDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={qrDataUrl}
                  alt="Código QR de esta página"
                  className="h-56 w-56"
                />
              ) : qrError ? (
                <div className="flex h-56 w-56 items-center justify-center px-4 text-xs text-[#991B1B]">
                  No se pudo generar el código QR. Copia directamente el enlace de abajo.
                </div>
              ) : (
                <div className="flex h-56 w-56 items-center justify-center text-xs text-[#071A17]">
                  Generando código QR...
                </div>
              )}
            </div>

            <p className="font-mono-code mt-4 break-all text-[11px] text-white/65">
              {currentUrl}
            </p>

            {qrDataUrl && (
              <a
                href={qrDataUrl}
                download="qr-region-15-chiapas.png"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#14B8A6] px-4 py-2.5 text-xs font-semibold text-[#050C0B] transition hover:bg-[#2DD4BF]"
              >
                <Download className="h-4 w-4" />
                Descargar PNG del QR
              </a>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
