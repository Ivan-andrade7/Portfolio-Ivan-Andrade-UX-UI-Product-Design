"use client";

import { useRef, useState } from "react";
import { Info, Maximize2 } from "lucide-react";
import type { Screen } from "@/lib/cases";
import ResilientImage from "@/components/ResilientImage";
import CaseLightbox from "@/components/CaseLightbox";

export default function UICarousel({
  screens,
  title,
  note,
  galleryAspect,
  keyImagePadding = true,
  captureBackground,
  keyImageSizes = "(max-width: 1024px) 100vw, 70vw",
  evidenceDescription = "Captura de interfaz diseñada; no implica por sí sola un resultado de negocio medido.",
}: {
  screens: Screen[];
  title: string;
  note?: string;
  galleryAspect?: string;
  keyImagePadding?: boolean;
  captureBackground?: string;
  keyImageSizes?: string;
  evidenceDescription?: string;
}) {
  const [idx, setIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const expandBtnRef = useRef<HTMLButtonElement>(null);
  const total = screens.length;
  const keyIndex = Math.max(0, screens.findIndex((screen) => screen.role === "key"));
  const flowScreens = screens.filter((screen) => screen.role === "flow");
  const comparisonScreens = screens.filter((screen) => screen.role === "comparison");
  const galleryScreens = screens.filter((screen) => !screen.role || screen.role === "gallery");
  const idBase = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  function openScreen(screen: Screen, trigger: HTMLButtonElement) {
    expandBtnRef.current = trigger;
    setIdx(screens.indexOf(screen));
    setLightboxOpen(true);
  }

  function previewClass(screen: Screen) {
    const isPortrait = screen.height > screen.width;
    const fit = screen.fit ?? (isPortrait ? "contain" : "contain");
    return fit === "cover" ? "object-cover" : "object-contain";
  }

  function previewStyle(screen: Screen) {
    if (screen.fit !== "cover") return undefined;
    return { objectPosition: screen.objectPosition ?? "center top" };
  }

  return (
    <div className="case-gallery flex flex-col gap-12 w-full">

      {/* Bloque 1 — pantalla clave: se ve completa y tiene contexto antes de pedirle al recruiter que explore. */}
      <section className="flex flex-col gap-6" aria-labelledby={`${idBase}-key-screen`}>
        <div className="flex flex-col gap-2">
          <p className="text-[12px] font-semibold leading-4 tracking-[1px] text-[var(--text-accent)]">01 · Pantalla clave</p>
          <h3 id={`${idBase}-key-screen`} className="text-[24px] font-semibold leading-8 text-[var(--text-primary)]">
            {screens[keyIndex].name}
          </h3>
          <p className="text-[16px] leading-7 text-[var(--text-secondary)]">{screens[keyIndex].task}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(260px,0.75fr)] items-start">
          <button
            ref={expandBtnRef}
            type="button"
            onClick={event => openScreen(screens[keyIndex], event.currentTarget)}
            aria-label={`Ampliar captura: ${title}, ${screens[keyIndex].name}`}
            className="group relative w-full overflow-hidden border border-[var(--border-default)] cursor-zoom-in focus-visible:outline-none focus-visible:shadow-[0_0_0_4px_var(--focus-ring)]"
            style={{ aspectRatio: galleryAspect ?? "800 / 569", background: captureBackground ?? "var(--bg-secondary)" }}
          >
            <ResilientImage
              src={screens[keyIndex].src}
              alt={screens[keyIndex].alt}
              fill
              className={`object-contain ${keyImagePadding ? "p-3 md:p-6 transition-transform duration-300 group-hover:scale-[1.01]" : ""}`}
              sizes={keyImageSizes}
            />
            <span
              aria-hidden
              className="pointer-events-none absolute bottom-3 right-3 flex items-center justify-center size-8 rounded-lg opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
              style={{ background: "var(--overlay-card)", color: "var(--text-primary)" }}
            >
              <Maximize2 size={16} />
            </span>
          </button>

          <div className="case-panel flex flex-col gap-5 p-6 rounded-xl border bg-[var(--bg-secondary)] border-[var(--border-default)]">
            <div className="flex flex-col gap-2">
              <span className="text-[12px] font-semibold leading-4 tracking-[1px] text-[var(--text-tertiary)]">Qué demuestra</span>
              <p className="text-[16px] leading-7 text-[var(--text-secondary)]">{screens[keyIndex].decision}</p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-[12px] font-semibold leading-4 tracking-[1px] text-[var(--text-tertiary)]">Evidencia disponible</span>
              <p className="text-[14px] leading-6 text-[var(--text-secondary)]">{evidenceDescription}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Aviso discreto opcional. */}
      {note && (
        <div
          className="case-gallery-note flex items-start gap-2 px-4 py-3 rounded-lg border text-[14px] leading-5 min-w-0"
          style={{
            background: "var(--feedback-info-bg)",
            borderColor: "var(--feedback-info-border)",
            color: "var(--feedback-info-text)",
          }}
        >
          <Info size={16} className="shrink-0" />
          <span className="min-w-0 break-words">{note}</span>
        </div>
      )}

      <CaseLightbox
        open={lightboxOpen}
        onClose={() => { setLightboxOpen(false); expandBtnRef.current?.focus(); }}
        asset={{ src: screens[idx].src, width: screens[idx].width, height: screens[idx].height, title: `${title} — pantalla ${idx + 1} de ${total}`, alt: `${title} — pantalla ${idx + 1} ampliada` }}
        position={{ index: idx, total }}
        onPrev={() => setIdx((i) => Math.max(0, i - 1))}
        onNext={() => setIdx((i) => Math.min(total - 1, i + 1))}
        unoptimized={false}
      />

      {/* Bloque 2 — flujo: tres pantallas alineadas para explicar una secuencia. */}
      {flowScreens.length > 0 && (
        <section className="flex flex-col gap-6" aria-labelledby={`${idBase}-flow`}>
          <div className="flex flex-col gap-2">
            <p className="text-[12px] font-semibold leading-4 tracking-[1px] text-[var(--text-accent)]">02 · Flujo</p>
            <h3 id={`${idBase}-flow`} className="text-[24px] font-semibold leading-8 text-[var(--text-primary)]">Del problema a la acción</h3>
            <p className="text-[16px] leading-7 text-[var(--text-secondary)]">Una selección breve de pantallas que muestra cómo se recorre la solución.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {flowScreens.slice(0, 3).map((screen, i) => (
              <button
                key={screen.src}
                type="button"
                onClick={event => openScreen(screen, event.currentTarget)}
                aria-label={`Ampliar ${screen.name}`}
                className="group flex flex-col gap-3 text-left border border-[var(--border-default)] bg-[var(--bg-secondary)] overflow-hidden cursor-zoom-in focus-visible:outline-none focus-visible:shadow-[0_0_0_4px_var(--focus-ring)]"
              >
                <span className="relative block w-full aspect-[4/3]" style={{ background: captureBackground ?? "var(--bg-primary)" }}>
                  <ResilientImage src={screen.src} alt={screen.alt} fill className={`${previewClass(screen)} p-3 transition-transform duration-300 group-hover:scale-[1.02]`} style={previewStyle(screen)} sizes="(max-width: 768px) 100vw, 33vw" />
                </span>
                <span className="flex flex-col gap-1 px-4 pb-4">
                  <span className="text-[12px] font-semibold leading-4 tracking-[1px] text-[var(--text-accent)]">0{i + 1}</span>
                  <span className="text-[16px] font-semibold leading-6 text-[var(--text-primary)]">{screen.name}</span>
                  <span className="text-[14px] leading-6 text-[var(--text-secondary)]">{screen.task}</span>
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Bloque 3 — comparación: sólo aparece cuando la evidencia permite comparar dos superficies. */}
      {comparisonScreens.length > 1 && (
        <section className="flex flex-col gap-6" aria-labelledby={`${idBase}-comparison`}>
          <div className="flex flex-col gap-2">
            <p className="text-[12px] font-semibold leading-4 tracking-[1px] text-[var(--text-accent)]">03 · Comparación</p>
            <h3 id={`${idBase}-comparison`} className="text-[24px] font-semibold leading-8 text-[var(--text-primary)]">Una base, dos identidades</h3>
            <p className="text-[16px] leading-7 text-[var(--text-secondary)]">La estructura se conserva mientras cambia la expresión visual de cada marca.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {comparisonScreens.map((screen) => (
              <button key={screen.src} type="button" onClick={event => openScreen(screen, event.currentTarget)} aria-label={`Ampliar ${screen.name}`} className="group flex flex-col gap-3 text-left border border-[var(--border-default)] bg-[var(--bg-secondary)] overflow-hidden cursor-zoom-in focus-visible:outline-none focus-visible:shadow-[0_0_0_4px_var(--focus-ring)]">
                <span className="relative block w-full aspect-[4/3]" style={{ background: captureBackground ?? "var(--bg-primary)" }}>
                  <ResilientImage src={screen.src} alt={screen.alt} fill className={`${previewClass(screen)} p-3 transition-transform duration-300 group-hover:scale-[1.02]`} style={previewStyle(screen)} sizes="(max-width: 768px) 100vw, 50vw" />
                </span>
                <span className="flex flex-col gap-1 px-4 pb-4">
                  <span className="text-[16px] font-semibold leading-6 text-[var(--text-primary)]">{screen.name}</span>
                  <span className="text-[14px] leading-6 text-[var(--text-secondary)]">{screen.task}</span>
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Bloque 4 — galería secundaria: conserva la evidencia restante sin esconderla en un carrusel. */}
      {galleryScreens.length > 0 && (
        <section className="flex flex-col gap-6" aria-labelledby={`${idBase}-gallery`}>
          <div className="flex flex-col gap-2">
            <p className="text-[12px] font-semibold leading-4 tracking-[1px] text-[var(--text-accent)]">04 · Galería secundaria</p>
            <h3 id={`${idBase}-gallery`} className="text-[24px] font-semibold leading-8 text-[var(--text-primary)]">Más pantallas del sistema</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {galleryScreens.map((screen) => (
              <button key={screen.src} type="button" onClick={event => openScreen(screen, event.currentTarget)} aria-label={`Ampliar ${screen.name}`} className="group flex flex-col gap-3 text-left border border-[var(--border-default)] bg-[var(--bg-secondary)] overflow-hidden cursor-zoom-in focus-visible:outline-none focus-visible:shadow-[0_0_0_4px_var(--focus-ring)]">
                <span className="relative block w-full aspect-[4/3]" style={{ background: captureBackground ?? "var(--bg-primary)" }}>
                  <ResilientImage src={screen.src} alt={screen.alt} fill className={`${previewClass(screen)} p-3 transition-transform duration-300 group-hover:scale-[1.02]`} style={previewStyle(screen)} sizes="(max-width: 640px) 100vw, 50vw" />
                </span>
                <span className="flex flex-col gap-1 px-4 pb-4">
                  <span className="text-[16px] font-semibold leading-6 text-[var(--text-primary)]">{screen.name}</span>
                  <span className="text-[14px] leading-6 text-[var(--text-secondary)]">{screen.task}</span>
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
