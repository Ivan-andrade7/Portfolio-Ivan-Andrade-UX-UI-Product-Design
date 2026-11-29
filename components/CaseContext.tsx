import { getCaseMeta, type CaseSlug } from "@/lib/case-meta";

/**
 * Ficha de contexto común a los 7 casos (parte del acto 01). Las cuatro celdas salen de lib/case-meta.ts;
 * `extra` suma los datos propios de cada caso (período, entrega, colaboración) y `scope` el alcance declarado.
 */
export default function CaseContext({ slug, extra = [], scope }: { slug: CaseSlug; extra?: readonly (readonly [string, string])[]; scope?: string }) {
  const meta = getCaseMeta(slug);
  const rows: [string, string, boolean?][] = [
    ["Naturaleza", meta.nature],
    ["Mi rol", meta.role],
    ["Contexto de equipo", meta.team],
    ["Decisión central", meta.decision, true],
    ...extra.map(([label, value]) => [label, value] as [string, string]),
  ];
  return (
    <section className="case-context home-container" aria-labelledby={`case-context-${slug}`}>
      <h2 id={`case-context-${slug}`}>Contexto y alcance</h2>
      <dl>{rows.map(([label, value, wide]) => <div key={label} data-wide={wide ? "" : undefined}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      {scope && <p className="case-scope" role="note">{scope}</p>}
    </section>
  );
}
