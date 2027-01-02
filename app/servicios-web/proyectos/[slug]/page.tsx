import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Compass, LayoutTemplate, MessageCircle, PackageCheck, Smartphone, Star, Inbox } from "lucide-react";
import CaseStage from "@/components/services/CaseStage";
import CaseExplorer from "@/components/services/CaseExplorer";
import { CLOSING_STEPS, COMMERCIAL_CASES, VALUE_CARDS, getCommercialCase } from "@/lib/commercial-cases";

export function generateStaticParams() {
  return COMMERCIAL_CASES.map(item => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getCommercialCase(slug);
  if (!item) return {};
  const title = `${item.title} — Servicios web | Iván Andrade`;
  const canonical = `/servicios-web/proyectos/${item.slug}`;
  const image = { url: item.stage.desktop.src, alt: item.stage.desktop.alt };
  return {
    title,
    description: item.metaDescription,
    alternates: { canonical },
    openGraph: { type: "article", locale: "es_AR", url: canonical, title, description: item.metaDescription, siteName: "Iván Andrade — Product Designer", images: [image] },
    twitter: { card: "summary_large_image", title, description: item.metaDescription, images: [image.url] },
  };
}

const VALUE_ICONS = { phone: Smartphone, message: MessageCircle, inbox: Inbox } as const;

export default async function CommercialCasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getCommercialCase(slug);
  if (!item) notFound();
  return (
    <main id="contenido-principal" tabIndex={-1} className="swc">
      <header id="inicio" className="swc-wrap swc-hero">
        <Link href="/servicios-web#proyectos" className="swc-back">← Volver a servicios</Link>
        <div className="swc-hero-layout">
          <div className="swc-hero-copy">
            <span className="swc-pill">{item.category}</span>
            <h1>{item.headline}</h1>
            <p className="swc-lead">{item.lead}</p>
            <p className="swc-honesty" role="note">{item.honesty}</p>
            <div className="swc-actions">
              <Link href="/servicios-web#contacto" className="home-button home-button-primary">Quiero algo similar →</Link>
              <a href={item.live.href} target="_blank" rel="noopener noreferrer" className="home-button home-button-secondary">{item.live.label} <ArrowUpRight size={18} aria-hidden /><span className="sr-only"> (se abre en otra pestaña)</span></a>
            </div>
          </div>
          <CaseStage item={item} />
        </div>
      </header>

      <section className="swc-wrap swc-section" aria-labelledby="swc-summary">
        <p className="swc-label">Resumen del proyecto</p>
        <h2 id="swc-summary" className="sr-only">Resumen del proyecto</h2>
        <div className="swc-bento">
          <article className="swc-tile"><span className="swc-icon"><LayoutTemplate size={22} strokeWidth={1.5} aria-hidden /></span><p className="swc-tile-label">Tipo de web</p><p className="swc-tile-text">{item.summary.type}</p></article>
          <article className="swc-tile"><span className="swc-icon"><Compass size={22} strokeWidth={1.5} aria-hidden /></span><p className="swc-tile-label">Qué resolvía</p><p className="swc-tile-text">{item.summary.solved}</p></article>
          <article className="swc-tile"><span className="swc-icon"><PackageCheck size={22} strokeWidth={1.5} aria-hidden /></span><p className="swc-tile-label">Qué incluyó</p><ul className="swc-tile-list">{item.summary.included.map(point => <li key={point}>{point}</li>)}</ul></article>
          <article className="swc-tile swc-tile-wide"><span className="swc-icon"><Star size={22} strokeWidth={1.5} aria-hidden /></span><div><p className="swc-tile-label">Lo más importante</p><p className="swc-tile-key">{item.summary.key}</p></div></article>
        </div>
      </section>

      <section className="swc-wrap swc-section" aria-labelledby="swc-explore">
        <div className="swc-head"><p className="swc-label">Recorrido</p><h2 id="swc-explore">Cómo está pensada la web por dentro</h2><p>Elegí cómo mirarla y recorré los tres momentos que hacen que un visitante termine escribiendo.</p></div>
        <CaseExplorer item={item} />
      </section>

      <section className="swc-wrap swc-section" aria-labelledby="swc-value">
        <div className="swc-head"><p className="swc-label">Para tu proyecto</p><h2 id="swc-value">Qué significa este nivel de trabajo para tu proyecto</h2></div>
        <div className="swc-values">
          {VALUE_CARDS.map(card => { const Icon = VALUE_ICONS[card.icon]; return (
            <article key={card.id} className={`swc-value swc-value-${card.id}`}><span className="swc-icon"><Icon size={22} strokeWidth={1.5} aria-hidden /></span><h3>{card.title}</h3><p>{card.text}</p></article>
          ); })}
        </div>
      </section>

      <section className="swc-wrap swc-section swc-end" aria-labelledby="swc-close">
        <div className="swc-closing">
          <h2 id="swc-close">¿Querés una web así para tu negocio o proyecto?</h2>
          <ol className="swc-flow">{CLOSING_STEPS.map((text, i) => <li key={text}><span>{i + 1}.</span> {text}</li>)}</ol>
          <div className="swc-actions">
            <Link href="/servicios-web#contacto" className="home-button home-button-primary">Quiero algo similar →</Link>
            <a href={item.live.href} target="_blank" rel="noopener noreferrer" className="home-button home-button-secondary">{item.live.label} <ArrowUpRight size={18} aria-hidden /><span className="sr-only"> (se abre en otra pestaña)</span></a>
          </div>
        </div>
        <p className="swc-foot"><a href={item.technicalHref} target="ivan-portfolio">Ver caso técnico de diseño (Portfolio) <ArrowUpRight size={14} aria-hidden /><span className="sr-only"> (se abre en su propia pestaña)</span></a></p>
      </section>
    </main>
  );
}
