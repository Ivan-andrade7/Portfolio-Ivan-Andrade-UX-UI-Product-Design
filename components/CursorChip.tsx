"use client";

import { useEffect, useRef } from "react";

/**
 * Chip de cursor contextual: sobre una tarjeta con [data-cursor-chip] sigue al puntero con una
 * inercia corta y muestra «Explorar caso ↗» (o el texto de data-cursor-label de la tarjeta). Es decorativo (aria-hidden): no reemplaza el foco ni
 * el enlace, que sigue siendo la tarjeta. Solo con puntero fino y hover; el resto no lo monta.
 * Con movimiento reducido no hay inercia: el chip aparece pegado al cursor.
 */
export default function CursorChip({ label = "Explorar caso" }: { label?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tx = 0, ty = 0, x = 0, y = 0, frame = 0, inside = false;
    const tick = () => {
      x += (tx - x) * (reduced ? 1 : 0.22); y += (ty - y) * (reduced ? 1 : 0.22);
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.4 ? requestAnimationFrame(tick) : 0;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const card = (event.target as Element | null)?.closest("[data-cursor-chip]");
      if (!card) { if (inside) { inside = false; delete el.dataset.on; } return; }
      const text = `${(card as HTMLElement).dataset.cursorLabel || label} ↗`;
      if (el.textContent !== text) el.textContent = text;
      tx = event.clientX + 18; ty = event.clientY + 18;
      if (!inside) { inside = true; x = tx; y = ty; el.dataset.on = ""; }
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = () => { inside = false; delete el.dataset.on; };
    // Al hacer scroll el puntero queda quieto pero la tarjeta se mueve: se vuelve a comprobar qué hay debajo.
    const rescan = () => { if (inside && !document.elementFromPoint(tx - 18, ty - 18)?.closest("[data-cursor-chip]")) leave(); };
    document.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", rescan, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => { document.removeEventListener("pointermove", move); window.removeEventListener("scroll", rescan); document.documentElement.removeEventListener("pointerleave", leave); cancelAnimationFrame(frame); };
  }, [label]);
  return <span ref={ref} className="cursor-chip" aria-hidden="true">{label} ↗</span>;
}
