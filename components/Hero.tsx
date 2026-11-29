import HeroComposition from "@/components/HeroComposition";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="inicio" className="home-hero" aria-labelledby="hero-heading">
      <HeroComposition caption={<><span>Chivilcoy, Provincia de Buenos Aires</span><span>Remoto o híbrido</span></>}>
        <p className="home-kicker">Iván Andrade · Product Designer UX/UI · IA aplicada</p>
        <h1 id="hero-heading"><span className="hw" style={{ "--i": 0 } as React.CSSProperties}>Diseño</span>{" "}<span className="hw" style={{ "--i": 1 } as React.CSSProperties}>experiencias</span><br className="home-desktop-break" />{" "}<span className="hw" style={{ "--i": 2 } as React.CSSProperties}>digitales</span>{" "}<em className="hw" style={{ "--i": 3 } as React.CSSProperties}>claras.</em></h1>
        <p className="home-hero-intro">En productos, servicios y plataformas.<br />Y en webs que conectan una propuesta con las personas.</p>
        <div className="home-hero-actions">
          <a href="#proyectos" className="home-button home-button-primary">Ver proyectos <ArrowDown size={18} aria-hidden /></a>
        </div>
      </HeroComposition>
      <div className="home-bento home-container" aria-label="Disponibilidad y áreas de trabajo">
        <article className="bento-tile bento-status">
          <p className="bento-live"><i aria-hidden />Abierto a oportunidades</p>
          <p className="bento-big">Full-time o part-time</p>
          <p className="bento-sub">Remoto o híbrido, desde Chivilcoy.</p>
        </article>
        <article className="bento-tile bento-pillars">
          <span className="home-kicker">Diseño y capacidades</span>
          <ul>
            <li><b>Producto</b><span>Flujos e interfaces, de la estructura al detalle.</span></li>
            <li><b>Sistemas</b><span>Variables, tokens, componentes y estados.</span></li>
            <li><b>IA</b><span>En la investigación, el prototipado y la automatización.</span></li>
          </ul>
        </article>
        <article className="bento-tile bento-scope">
          <p className="bento-big">Product Design, UX/UI e IA aplicada</p>
          <p className="bento-sub">Diseño e implementación web. Abierto a distintos sectores y contextos.</p>
        </article>
      </div>
    </section>
  );
}
