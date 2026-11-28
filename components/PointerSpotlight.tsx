"use client";

import { useEffect } from "react";

/**
 * Borde con luz que sigue el cursor. Una sola escucha delegada: publica --spot-x/--spot-y
 * (coordenadas dentro del anillo, con requestAnimationFrame) y marca data-spot-live para que
 * el CSS muestre el anillo recién cuando ya hay una posición. La luz solo se traslada (transform).
 * Inactivo sin hover fino (táctil) o con movimiento reducido: el contenido no depende de este efecto.
 */
export default function PointerSpotlight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let surface: HTMLElement | null = null;
    let x = 0;
    let y = 0;
    const paint = () => {
      frame = 0;
      const ring = surface?.querySelector<HTMLElement>(".spot-ring");
      if (!surface || !ring) return;
      const box = ring.getBoundingClientRect();
      surface.style.setProperty("--spot-x", `${x - box.left}px`);
      surface.style.setProperty("--spot-y", `${y - box.top}px`);
      surface.dataset.spotLive = "";
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      surface = (event.target as Element | null)?.closest<HTMLElement>("[data-spotlight]") ?? null;
      if (!surface) return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => { document.removeEventListener("pointermove", onMove); cancelAnimationFrame(frame); };
  }, []);
  return null;
}
