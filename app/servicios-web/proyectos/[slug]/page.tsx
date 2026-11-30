import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import ResilientImage from "@/components/ResilientImage";
import { COMMERCIAL_CASES, getCommercialCase } from "@/lib/commercial-cases";

export function generateStaticParams() {
  return COMMERCIAL_CASES.map(item => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getCommercialCase(slug);
  if (!item) return {};
  return {
    title: `${item.title} — Servicios web | Iván Andrade`,
    description: item.summary,
    alternates: { canonical: `/servicios-web/proyectos/${item.slug}` },
  };
}

export default async function CommercialCasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getCommercialCase(slug);
  if (!item) notFound();
  return (
    <main id="contenido-principal" tabIndex={-1} className="swc">
      <header className="sw-wrap sw-section swc-hero">
        <Link href="/servicios-web#trabajos" className="home-text-link swc-back">← Volver a los trabajos</Link>
        <span className="sw-eyebrow">{item.nature}</span>
        <h1 className="swc-title">{item.title}</h1>
        <p className="swc-summary">{item.summary}</p>
      </header>

      <section className="sw-wrap sw-section swc-block" aria-labelledby="swc-need">
        <div className="sw-head"><span className="sw-eyebrow">01</span><h2 id="swc-need">Qué necesitaba el negocio</h2><p>{item.need.lead}</p></div>
        <ul className="swc-list">{item.need.points.map(point => <li key={point}>{point}</li>)}</ul>
      </section>

      <section className="sw-wrap sw-section swc-block" aria-labelledby="swc-built">
        <div className="sw-head"><span className="sw-eyebrow">02</span><h2 id="swc-built">Qué construimos</h2><p>{item.built.lead}</p></div>
        <ul className="swc-list">{item.built.deliverables.map(point => <li key={point}>{point}</li>)}</ul>
        <div className="swc-gallery">
          {item.built.shots.map(shot => (
            <figure key={shot.src} className="swc-shot">
              <div className={`swc-frame${shot.fit === "contain" ? " swc-frame-contain" : ""}`} style={shot.width / shot.height >= 1.5 ? { aspectRatio: `${shot.width} / ${shot.height}` } : undefined}>
                <ResilientImage src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} sizes="(max-width: 767px) 100vw, 50vw" />
              </div>
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
        {item.live && <p className="swc-live"><a className="home-text-link" href={item.live.href} target="_blank" rel="noopener noreferrer">{item.live.label} <ArrowUpRight size={16} aria-hidden /><span className="sr-only"> (se abre en otra pestaña)</span></a></p>}
      </section>

      <section className="sw-wrap sw-section swc-block" aria-labelledby="swc-gain">
        <div className="sw-head"><span className="sw-eyebrow">03</span><h2 id="swc-gain">Qué gana el negocio</h2><p>{item.gain.lead}</p></div>
        <ul className="swc-list">{item.gain.points.map(point => <li key={point}>{point}</li>)}</ul>
        <p className="swc-note">{item.gain.note}</p>
        <div className="swc-actions">
          <Link href="/servicios-web#contacto" className="home-button home-button-primary">Quiero algo similar →</Link>
          <a href={item.technicalHref} target="ivan-portfolio" className="swc-secondary">Ver caso técnico de diseño (Portfolio) <ArrowUpRight size={14} aria-hidden /><span className="sr-only"> (se abre en su propia pestaña)</span></a>
        </div>
      </section>
    </main>
  );
}
