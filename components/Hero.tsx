import type { CSSProperties, ReactNode } from "react";
import HeroComposition from "@/components/HeroComposition";
import { ArrowDown } from "lucide-react";

/** Palabra del titular: entra con el escalonado de `--i`; `em` va en cursiva; `br` corta línea solo en escritorio. */
export type HeroWord = { text: string; em?: boolean; br?: boolean };

type HeroSectionProps = {
  kicker: string;
  words: HeroWord[];
  intro: ReactNode;
  actions: ReactNode;
  caption: ReactNode;
  bento: ReactNode;
  bentoLabel: string;
};

/**
 * Un solo Hero para el portfolio y para /servicios-web: mismo contenedor, mismo marco del retrato,
 * mismas clases y mismo Bento. Cada recorrido aporta solo su contenido.
 */
export function HeroSection({ kicker, words, intro, actions, caption, bento, bentoLabel }: HeroSectionProps) {
  return (
    <section id="inicio" className="home-hero" aria-labelledby="hero-heading">
      <HeroComposition caption={caption}>
        <p className="home-kicker">{kicker}</p>
        <h1 id="hero-heading">
          {words.map((word, index) => {
            const style = { "--i": index } as CSSProperties;
            const Tag = word.em ? "em" : "span";
            return (
              <span key={`${word.text}-${index}`}>
                <Tag className="hw" style={style}>{word.text}</Tag>
                {word.br ? <br className="home-desktop-break" /> : null}
                {index < words.length - 1 ? " " : null}
              </span>
            );
          })}
        </h1>
        <p className="home-hero-intro">{intro}</p>
        <div className="home-hero-actions">{actions}</div>
      </HeroComposition>
      <div className="home-bento home-container" aria-label={bentoLabel}>{bento}</div>
    </section>
  );
}

export default function Hero() {
  return (
    <HeroSection
      kicker="Iván Andrade · Product Design · UX/UI · Webs con IA"
      words={[{ text: "Diseño" }, { text: "productos" }, { text: "digitales", br: true }, { text: "y" }, { text: "los" }, { text: "llevo" }, { text: "a" }, { text: "la" }, { text: "web.", em: true }]}
      intro={<>Product Designer UX/UI. Investigo, diseño en Figma y construyo con IA:<br />desde el primer flujo hasta webs y sistemas publicados.</>}
      actions={<a href="#proyectos" className="home-button home-button-primary">Ver proyectos <ArrowDown size={18} aria-hidden /></a>}
      caption={<><span>Chivilcoy, Provincia de Buenos Aires</span><span>Remoto o híbrido</span></>}
      bentoLabel="Disponibilidad y áreas de trabajo"
      bento={<>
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
      </>}
    />
  );
}
