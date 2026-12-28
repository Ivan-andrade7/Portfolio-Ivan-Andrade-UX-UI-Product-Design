"use client";

import type { MouseEvent } from "react";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";

const CV = "/cv/Iván Andrade - Product Designer UX UI.pdf";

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
        <div className="final-path">
          <p className="final-path-label">Para equipos y reclutadores</p>
          <h3>Busco sumarme a un equipo</h3>
          <p>Full-time o part-time, remoto o híbrido, en Product Design, UX/UI e IA aplicada.</p>
          <div className="final-path-actions">
            <a href="#contactos" onClick={goToContact} className="final-btn final-btn-primary">Escribirme <ArrowRight size={18} aria-hidden /></a>
            <a href={CV} download className="final-btn">Descargar CV <Download size={16} aria-hidden /></a>
          </div>
        </div>
        <div className="final-path">
          <p className="final-path-label">Para negocios y emprendimientos</p>
          <h3>¿Necesitás una web?</h3>
          <p>Landings, sitios institucionales y webs con pedidos, con mantenimiento mensual si lo necesitás.</p>
          <div className="final-path-actions">
            <a href="/servicios-web" target="ivan-servicios-web" className="final-btn">Ver servicios web <ArrowUpRight size={18} aria-hidden /><span className="sr-only"> (se abre en su propia pestaña)</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
