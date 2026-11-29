import type { ReactNode } from "react";
import CasePresentation from "@/components/CasePresentation";
import { BackToPortfolio, CaseExternalLink, TagChip } from "@/components/CaseStudyUI";
import { ACTS, CASE_ACTS, type ActId } from "@/lib/case-acts";
import { getCaseMeta, type CaseSlug } from "@/lib/case-meta";

/** Barra fija de progreso de lectura. Solo CSS (scroll-driven); sin soporte o con movimiento reducido no se muestra. */
export function CaseProgress() {
  return <div className="case-progress" aria-hidden="true"><span /></div>;
}

export interface CaseHeroLink { href: string; label: string; }

/** Encabezado único de los 7 casos: volver, naturaleza, título, resumen, enlaces y visual principal. */
export function CaseHero({ slug, title, intro, subtitle, links, presentationAlt, visual }: {
  slug: CaseSlug; title: string; intro: string; subtitle?: string; links: readonly CaseHeroLink[]; presentationAlt: string; visual?: ReactNode;
}) {
  const meta = getCaseMeta(slug);
  return (
    <header id="inicio" className="case-hero home-container">
      <BackToPortfolio />
      <div className="case-hero-layout">
        <div className="case-hero-copy">
          <div className="case-tags"><TagChip label={meta.nature} accent /></div>
          <h1>{title}</h1>
          {subtitle && <p className="case-subtitle">{subtitle}</p>}
          <p className="case-lead">{intro}</p>
          {links.length > 0 && <div className="case-hero-links">{links.map(link => <CaseExternalLink key={link.href} href={link.href}>{link.label}<span className="sr-only"> (se abre en otra pestaña)</span></CaseExternalLink>)}</div>}
        </div>
        {visual ?? <CasePresentation project={slug} alt={presentationAlt} />}
      </div>
    </header>
  );
}

/** Un acto: riel con su nombre (sticky en desktop) y una única columna de contenido. */
export function CaseAct({ act, children }: { act: ActId; children: ReactNode }) {
  const { number, label } = ACTS[act];
  return (
    <div className="case-act" data-act={act} role="group" aria-label={`${number} · ${label}`}>
      <div className="case-act-rail" aria-hidden="true"><p><span>{number}</span>{label}</p></div>
      <div className="case-act-body">{children}</div>
    </div>
  );
}

/** Agrupa secciones consecutivas del mismo acto bajo un solo rótulo. `render` pinta cada sección tal como era. */
export function CaseActs<T>({ slug, items, render, last }: { slug: keyof typeof CASE_ACTS; items: readonly T[]; render: (item: T, index: number) => ReactNode; last?: ReactNode }) {
  const map = CASE_ACTS[slug] as readonly ActId[];
  const groups: { act: ActId; start: number; end: number }[] = [];
  items.forEach((_, i) => {
    const act = map[i] ?? "cierre";
    const current = groups[groups.length - 1];
    if (current && current.act === act) current.end = i; else groups.push({ act, start: i, end: i });
  });
  return (
    <>
      {groups.map(({ act, start, end }, g) => (
        <CaseAct key={`${act}-${start}`} act={act}>
          {items.slice(start, end + 1).map((item, offset) => render(item, start + offset))}
          {g === groups.length - 1 ? last : null}
        </CaseAct>
      ))}
    </>
  );
}
