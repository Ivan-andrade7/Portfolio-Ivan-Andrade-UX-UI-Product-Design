"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import ResilientImage from "@/components/ResilientImage";

export type LightboxAsset = { src: string; title: string; alt: string; width: number; height: number };

/**
 * Visor único de imágenes de los casos. Usa <dialog> nativo: el navegador atrapa el foco,
 * cierra con Esc y devuelve el foco al elemento que lo abrió.
 */
export default function CaseLightbox({ open, onClose, asset, caption, position, onPrev, onNext, unoptimized = true }: {
  open: boolean;
  onClose: () => void;
  asset: LightboxAsset;
  caption?: string;
  position?: { index: number; total: number };
  onPrev?: () => void;
  onNext?: () => void;
  unoptimized?: boolean;
}) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [naturalSize, setNaturalSize] = useState(false);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) {
      delete element.dataset.closing;
      element.showModal();
      closeButton.current?.focus();
    }
    if (!open && element.open) {
      // Salida animada: data-closing activa la transición de salida; el cierre real espera su duración (token).
      const exit = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--motion-duration-exit")) || 160;
      element.dataset.closing = "";
      const timer = window.setTimeout(() => { if (element.open) element.close(); delete element.dataset.closing; }, exit + 40);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  function close() { setNaturalSize(false); onClose(); }
  function keys(event: KeyboardEvent<HTMLDialogElement>) {
    if (!position) return;
    if (event.key === "ArrowLeft") { event.preventDefault(); onPrev?.(); }
    if (event.key === "ArrowRight") { event.preventDefault(); onNext?.(); }
  }

  return (
    <dialog ref={dialog} className="case-dialog" aria-labelledby={`${id}-title`} aria-describedby={caption ? `${id}-caption` : undefined}
      onKeyDown={keys} onCancel={event => { event.preventDefault(); close(); }} onClose={() => { if (open) close(); }}
      onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <div className="case-dialog-toolbar">
        <h3 id={`${id}-title`}>{asset.title}</h3>
        {position && (
          <>
            <button type="button" onClick={onPrev} disabled={position.index === 0} aria-label="Pantalla anterior">←</button>
            <span className="case-dialog-counter" aria-live="polite">{String(position.index + 1).padStart(2, "0")} / {String(position.total).padStart(2, "0")}</span>
            <button type="button" onClick={onNext} disabled={position.index === position.total - 1} aria-label="Pantalla siguiente">→</button>
          </>
        )}
        <button type="button" aria-pressed={naturalSize} onClick={() => setNaturalSize(value => !value)}>
          {naturalSize ? "Ajustar a ventana" : "Tamaño original"}
        </button>
        <button type="button" ref={closeButton} onClick={close}>Cerrar</button>
      </div>
      <div className={`case-dialog-viewport ${naturalSize ? "is-natural" : ""}`} tabIndex={0} role="region" aria-label="Imagen ampliada; desplázate si supera la ventana">
        <ResilientImage src={asset.src} alt={asset.alt} width={asset.width} height={asset.height} unoptimized={unoptimized}
          style={naturalSize ? { width: asset.width, maxWidth: "none" } : undefined} />
      </div>
      {caption && <p id={`${id}-caption`} className="case-dialog-caption">{caption}</p>}
    </dialog>
  );
}
