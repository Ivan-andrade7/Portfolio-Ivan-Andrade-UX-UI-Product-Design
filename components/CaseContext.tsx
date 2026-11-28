import { getCaseMeta, type CaseSlug } from "@/lib/case-meta";

/** Bloque común de contexto y alcance de los 7 casos. Todo sale de lib/case-meta.ts. */
export default function CaseContext({ slug }: { slug: CaseSlug }) {
  const meta = getCaseMeta(slug);
  const rows: [string, string][] = [
    ["Naturaleza", meta.nature],
    ["Mi rol", meta.role],
    ["Contexto de equipo", meta.team],
    ["Decisión central", meta.decision],
  ];
  return (
    <section className="case-context home-container" aria-labelledby={`case-context-${slug}`}>
      <h2 id={`case-context-${slug}`}>Contexto y alcance</h2>
      <dl>{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </section>
  );
}
