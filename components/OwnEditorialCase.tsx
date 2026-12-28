import CaseContext from "@/components/CaseContext";
import { CaseNavigation, SectionHeader } from "@/components/CaseStudyUI";
import CaseEvidence from "@/components/CaseEvidence";
import { CaseActs, CaseHero } from "@/components/CaseShell";
import { OWN_CASES, type OwnSection } from "@/lib/own-cases-editorial";
import type { OwnCaseSlug } from "@/lib/case-meta";
import { getCaseNavigation } from "@/lib/case-navigation";

/** Casos de los proyectos construidos por Iván: misma estructura de actos que los casos de diseño. */
export default function OwnEditorialCase({ slug }: { slug: OwnCaseSlug }) {
  const c = OWN_CASES[slug];
  const { prev, next } = getCaseNavigation(slug);
  return <main id="contenido-principal" tabIndex={-1} className={`case-main pending-case own-case own-${slug}`}>
    <CaseHero slug={slug} title={c.title} intro={c.intro} links={c.links} presentationAlt={c.presentationAlt} />
    <CaseContext slug={slug} scope={c.scope} extra={[["Período", c.period], ["Entrega", c.delivery], ["Tecnología", c.stack]]} />
    <article className="case-body" aria-label={`Decisiones y evidencia de ${c.title}`}>
      <CaseActs slug={slug} items={c.sections} last={<CaseNavigation prev={prev} next={next} />} render={(s: OwnSection, index) => (
        <section key={s.title} className={`pending-section pending-layout-${s.layout ?? "sequence"}`} id={`caso-${index + 1}`}>
          <div className="pending-argument">
            <SectionHeader eyebrow={s.label.replace(/^\d+\s*·\s*/, "")} heading={s.title} />
            <div className="pending-prose">{s.body.map(p => <p key={p}>{p}</p>)}</div>
            {s.points && <ul className="own-points">{s.points.map(p => <li key={p}>{p}</li>)}</ul>}
          </div>
          {s.assets && <div className="pending-evidence-group">{s.assets.map(asset => (
            <figure key={asset.file} className={`pending-figure${asset.height > asset.width ? " own-figure-mobile" : ""}`}>
              <CaseEvidence variant="pending" asset={asset} caption={asset.caption} />
              <figcaption className="pending-caption">{asset.caption}</figcaption>
            </figure>
          ))}</div>}
        </section>
      )} />
    </article>
  </main>;
}
