"use client";

import type { MouseEvent } from "react";
import { ArrowUpRight } from "lucide-react";

function goToContact(event: MouseEvent<HTMLAnchorElement>) {
  const section = document.getElementById("contactos");
  const heading = document.getElementById("contact-heading");
  if (!section || !heading) return;
  event.preventDefault();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  section.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  heading.focus({ preventScroll: true });
  window.history.replaceState(null, "", "#contactos");
}

export default function CtaFinal() {
  return (
    <section className="home-final home-container" aria-labelledby="final-heading">
      <p className="home-kicker">El próximo paso</p>
      <h2 id="final-heading">¿Diseñamos<br /><em>lo que sigue?</em></h2>
      <div className="home-final-paths">
        <div><h3>Oportunidades y colaboración</h3><p>Abierto a oportunidades full-time o part-time y colaboración profesional en Product Design, UX/UI e IA aplicada.</p><a href="#contactos" onClick={goToContact} className="home-text-link">Conversar sobre una oportunidad o colaboración <ArrowUpRight size={18} aria-hidden /></a></div>
      </div>
    </section>
  );
}
