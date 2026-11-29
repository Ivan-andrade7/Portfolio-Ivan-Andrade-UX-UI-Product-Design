import CaseContext from "@/components/CaseContext";
import { CaseNavigation, SectionHeader } from "@/components/CaseStudyUI";
import CaseEvidence from "@/components/CaseEvidence";
import DocumentaryEvidence from "@/components/DocumentaryEvidence";
import copy from "@/lib/pending-cases-editorial.json";
import { getCaseMeta } from "@/lib/case-meta";
import { getCaseNavigation } from "@/lib/case-navigation";
import { CaseActs, CaseHero } from "@/components/CaseShell";

export type PendingCaseSlug = keyof typeof copy;
export default function PendingEditorialCase({ slug }: { slug: PendingCaseSlug }) {
  const caseData = { slug, links: getCaseMeta(slug).links ?? {}, ...getCaseNavigation(slug) };
  const c = copy[caseData.slug as PendingCaseSlug];
  const dimension = (file: string) => file.startsWith("trainit") ? {width:1366,height:file.includes("card-detail")?1094:file.includes("home")?1210:768} : {width:1440,height:1024};
  return <main id="contenido-principal" tabIndex={-1} className={`case-main pending-case pending-${caseData.slug}`}>
    <CaseHero slug={caseData.slug as PendingCaseSlug} title={c.title} intro={c.intro}
      links={[...(caseData.links.figma ? [{ href: caseData.links.figma, label: "Ver diseño en Figma ↗" }] : []), ...(caseData.links.showcase ? [{ href: caseData.links.showcase, label: "Showcase del equipo ↗" }] : [])]}
      presentationAlt={caseData.slug === "trainit" ? "TrainiT: vista de Backlog del equipo en una composición de presentación desktop" : caseData.slug === "crm" ? "ChatCRM: bandeja de conversaciones y contexto del contacto en una composición desktop" : "GardenAds: vista desktop de Salud de Tracking en una composición de presentación"} />
    <CaseContext slug={caseData.slug as PendingCaseSlug} scope={c.scope} extra={[["Período", c.period], ["Entrega de diseño", c.delivery]]} />
    <article className="case-body" aria-label={`Decisiones y evidencia de ${c.title}`}>
    <CaseActs slug={caseData.slug as PendingCaseSlug} items={c.sections as readonly unknown[]} last={<CaseNavigation prev={caseData.prev} next={caseData.next}/>} render={(section,index)=>{
        const s = section as {label:string;title:string;body:string[];layout?:string;assets?:{file:string;src:string;title:string;alt:string;caption:string;width?:number;height?:number}[];documents?:{title:string;note:string;items:string[][];artifacts?:{src:string;title:string;alt:string;caption:string;width:number;height:number}[]}[];table?:{headers:string[];rows:string[][];note:string}};
        return <section key={s.title} className={`pending-section pending-layout-${s.layout || (s.assets && s.assets.length > 1 ? "comparison" : "sequence")}`} id={`caso-${index+1}`}>
          <div className="pending-argument"><SectionHeader eyebrow={s.label.replace(/^\d+\s*·\s*/, "")} heading={s.title}/><div className="pending-prose">{s.body.map(p=><p key={p}>{p}</p>)}</div></div>
          {s.documents?.map(d=><DocumentaryEvidence key={d.title} {...d}/>)}
          {s.table&&<div className="pending-document"><table><caption>{s.title} · síntesis documental</caption><thead><tr>{s.table.headers.map(h=><th scope="col" key={h}>{h}</th>)}</tr></thead><tbody>{s.table.rows.map(row=><tr key={row[0]}><th scope="row">{row[0]}</th><td>{row[1]}</td></tr>)}</tbody></table><p className="pending-caption">{s.table.note}</p></div>}
          {s.assets && <div className="pending-evidence-group">{s.assets.map(a=><figure key={a.file} className="pending-figure"><CaseEvidence variant="pending" asset={{...dimension(a.file),...a}} caption={a.caption}/><figcaption className="pending-caption">{a.caption}</figcaption></figure>)}</div>}
        </section>;
      }} />
    </article>
  </main>;
}
