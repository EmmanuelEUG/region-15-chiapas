"use client";

import React, { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { ArrowUp, ArrowUpRight, Compass, Download, QrCode, X } from "lucide-react";
import { MEDIA_ATTRIBUTIONS, REGION_OVERVIEW, ROSAYABA_URL } from "@/data/region15";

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
      color: { dark: "#241C14", light: "#FFFFFF" },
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
    <footer className="relative border-t border-[#FFF994]/15 bg-[#241C14] py-16 text-[#FCF8EE]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[#FFF994]/15 pb-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.24em] text-[#FFE04A]">
              <Compass className="h-4 w-4 text-[#FF9781]" />
              <span>
                {REGION_OVERVIEW.code} · {REGION_OVERVIEW.state}
              </span>
            </div>
            <h2 className="font-display mt-2 text-3xl font-semibold sm:text-4xl">
              {REGION_OVERVIEW.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#FCF8EE]/72">
              Página interactiva de exhibición cultural y geográfica diseñada
              para padres de familia y visitantes del evento.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={ROSAYABA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#FFE04A] px-5 py-2.5 text-xs font-bold text-[#241C14] shadow-md transition hover:bg-[#FFF994]"
            >
              <span>Nuestra empresa: Rosayaba</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#E95543] px-5 py-2.5 text-xs font-semibold text-[#FCF8EE] shadow-md transition hover:bg-[#D44432]"
            >
              <QrCode className="h-4 w-4" />
              Mostrar código QR
            </button>
            <a
              href="#inicio"
              className="inline-flex items-center gap-2 rounded-full border border-[#FFF994]/35 bg-[#35291E] px-5 py-2.5 text-xs font-medium text-[#FFF994] transition hover:bg-[#FFE04A] hover:text-[#241C14]"
            >
              <ArrowUp className="h-4 w-4" />
              Volver arriba
            </a>
          </div>
        </div>

        <details className="mt-6 rounded-2xl border border-[#FFF994]/12 bg-[#35291E]/55 p-4 text-xs text-[#FCF8EE]/65">
          <summary className="cursor-pointer font-mono-code text-[11px] uppercase tracking-wider text-[#FFF994]/85">
            Créditos geográficos y atribuciones fotográficas
          </summary>
          <ul className="mt-3 list-disc space-y-1.5 pl-4">
            <li>
              Datos territoriales y climáticos basados en INEGI y CEIEG Chiapas
              (Región XV Meseta Comiteca Tojolabal).
            </li>
            {MEDIA_ATTRIBUTIONS.map((credit) => (
              <li key={credit}>{credit}</li>
            ))}
          </ul>
        </details>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-xs text-[#FCF8EE]/55">
          <span>Región XV · Meseta Comiteca Tojolabal · Chiapas, México</span>
          <span className="font-mono-code text-[#CFD55F]">
            {REGION_OVERVIEW.coordinates}
          </span>
        </div>
      </div>

      {qrOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#241C14]/82 p-4 backdrop-blur-sm"
          onClick={() => setQrOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Código QR para compartir la página"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm overscroll-contain rounded-3xl border-2 border-[#FFE04A]/40 bg-[#FCF8EE] p-6 text-center text-[#241C14] shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#939947]">
                Comparte la exhibición
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setQrOpen(false)}
                aria-label="Cerrar código QR"
                className="rounded-full bg-[#F4ECDC] p-1.5 text-[#241C14] hover:bg-[#E95543] hover:text-[#FCF8EE]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex justify-center rounded-2xl border border-[#939947]/25 bg-white p-4">
              {qrDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={qrDataUrl}
                  alt="Código QR de esta página"
                  className="h-56 w-56"
                />
              ) : qrError ? (
                <div className="flex h-56 w-56 items-center justify-center px-4 text-xs text-[#991B1B]">
                  No se pudo generar el código QR. Copia directamente el enlace
                  de abajo.
                </div>
              ) : (
                <div className="flex h-56 w-56 items-center justify-center text-xs text-[#241C14]">
                  Generando código QR...
                </div>
              )}
            </div>

            <p className="font-mono-code mt-4 break-all text-[11px] text-[#3B3024]/80">
              {currentUrl}
            </p>

            {qrDataUrl && (
              <a
                href={qrDataUrl}
                download="qr-region-15-chiapas.png"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E95543] px-4 py-2.5 text-xs font-semibold text-[#FCF8EE] transition hover:bg-[#D44432]"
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
