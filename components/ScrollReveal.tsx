"use client";

import { useEffect } from "react";

/**
 * S1 · Revelado al entrar al viewport, una sola vez.
 * Seguro por diseño: sin JavaScript, sin IntersectionObserver o con movimiento reducido
 * no se arma nada y el contenido queda visible. Solo se arman los elementos que todavía
 * están por debajo del viewport, así que nada visible parpadea al cargar.
 */
const SELECTOR = ".portfolio-home .home-section-heading, .portfolio-home .home-project, .portfolio-home .bento-tile, .portfolio-home .skills-bento > *, .portfolio-home .sw-head, .portfolio-home .sw-card, .portfolio-home .sw-steps > li, .portfolio-home .sw-mode, .portfolio-home .sw-faq-list > *, .portfolio-home .sw-checks, .portfolio-home .sw-form, .portfolio-home .swc-stage, .portfolio-home .swc-bento > *, .portfolio-home .swc-explorer, .portfolio-home .swc-values > *, .portfolio-home .swc-closing";

export default function ScrollReveal() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = [...document.querySelectorAll<HTMLElement>(SELECTOR)];
    const observer = new IntersectionObserver((entries) => {
      let order = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        // Escalonado: los que entran juntos (p. ej. dos cards de una fila) llegan con un desfase corto.
        element.style.setProperty("--reveal-index", String(Math.min(order++, 3)));
        element.dataset.reveal = "shown";
        observer.unobserve(element);
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    for (const element of targets) {
      if (element.getBoundingClientRect().top < window.innerHeight) continue;
      element.dataset.reveal = "armed";
      observer.observe(element);
    }
    // Si el observer deja de responder, nada queda escondido: se muestra todo lo armado.
    const failsafe = window.setTimeout(() => {
      for (const element of targets) if (element.dataset.reveal === "armed") element.dataset.reveal = "shown";
    }, 8000);
    return () => { observer.disconnect(); window.clearTimeout(failsafe); for (const element of targets) delete element.dataset.reveal; };
  }, []);
  return null;
}
