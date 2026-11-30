"use client";

import { useEffect } from "react";

/**
 * Da nombre a la pestaña actual para que los enlaces con `target` nombrado (ivan-portfolio /
 * ivan-servicios-web) reutilicen esa pestaña en lugar de abrir otra. El nombre sobrevive a las
 * navegaciones del mismo sitio dentro de la pestaña.
 */
export const WINDOW_PORTFOLIO = "ivan-portfolio";
export const WINDOW_SERVICES = "ivan-servicios-web";

export default function WindowName({ name }: { name: typeof WINDOW_PORTFOLIO | typeof WINDOW_SERVICES }) {
  useEffect(() => { window.name = name; }, [name]);
  return null;
}
