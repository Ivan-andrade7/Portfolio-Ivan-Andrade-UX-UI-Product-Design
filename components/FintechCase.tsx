import CaseContext from "@/components/CaseContext";
import { CaseNavigation, SectionHeader } from "@/components/CaseStudyUI";
import { CaseActs, CaseHero } from "@/components/CaseShell";
import DocumentaryEvidence from "@/components/DocumentaryEvidence";
import { fintechReferences } from "@/lib/case-documentary";
import CaseEvidence from "@/components/CaseEvidence";
import {
  fintechEditorial as copy, fintechEvidence as evidence, fintechCaptions as captions,
  fintechTranscripts, fintechLimits, fintechButtonStates, fintechFieldStates,
} from "@/lib/fintech-editorial";
import type { NavItem } from "@/lib/cases";

function Transcript({ id, lines }: { id: string; lines: readonly string[] }) {
  return <div id={id} className="fintech-transcript">
    <p className="fintech-label">Texto de la pantalla</p>
    <ul>{lines.map(line => <li key={line}>{line}</li>)}</ul>
  </div>;
}

export default function FintechCase({ prev, next }: { prev?: NavItem; next?: NavItem }) {
  return (
    <main id="contenido-principal" tabIndex={-1} className="case-main fintech-case">
      <CaseHero slug="fintech" title={copy.title} intro={copy.intro}
        links={[{ href: "https://www.figma.com/design/ryoPAtXnEr6GqFaWHXPTvO?node-id=6735-1410", label: "Ver diseño en Figma ↗" }]}
        presentationAlt="Mi diseño Fintech: portal PyME y superficie operativa en dos monitores completos" />
      <CaseContext slug="fintech" scope={copy.scope} extra={copy.facts.filter(f => ["Año", "Contribución"].includes(f.label)).map(f => [f.label, f.value] as const)} />
      <article className="case-body" aria-label="Decisiones y evidencia de Fintech PYME">
        <CaseActs slug="fintech" items={copy.sections} last={<CaseNavigation prev={prev} next={next} />} render={(section, index) => (
          <section key={section.id} id={section.id} aria-label={section.heading}>
            <div className="case-editorial-row">
            <SectionHeader eyebrow={["Dos superficies", "KYC y recuperación", "Revisión y reglas", "Entrega", "Aprendizaje"][index]} heading={section.heading} />
            <div className="fintech-prose" data-evidence={section.id === "superficies" ? "E02" : section.id === "revision" ? "E05" : undefined}>
              {section.paragraphs.map((paragraph, p) => {
                if (section.id === "revision" && p === 0) {
                  const rule = "una solicitud sólo puede aprobarse cuando la identidad está verificada.";
                  const [before] = paragraph.split(rule);
                  return <p key={paragraph}>{before.trimEnd()}{" "}<strong className="fintech-rule">{rule}</strong></p>;
                }
                if (section.id === "entrega" && p === 2) return null;
                return <p key={paragraph}>{paragraph}</p>;
              })}
            </div>
            </div>
            {section.id === "kyc" && <><figure className="fintech-kyc-start"><CaseEvidence variant="fintech" sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 80vw, 1104px" asset={evidence.pyme} caption="Inicio del KYC: carga del frente y dorso del DNI; es un recorrido diferente de solicitar un crédito."/><figcaption className="fintech-caption">Inicio del KYC: documentos, selfie, validación y resultado. Mi diseño, con campos vacíos para cargar documentación.</figcaption></figure><DocumentaryEvidence {...fintechReferences}/></>}
            {section.id === "superficies" && <>
              <div className="fintech-cover" data-evidence="E01">
                <div className="fintech-dual">
                  <figure aria-labelledby="fintech-pyme-label" aria-describedby="fintech-cover-caption">
                    <figcaption id="fintech-pyme-label" className="fintech-label">{evidence.portal.title}</figcaption>
                    <CaseEvidence variant="fintech" sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 80vw, 1104px" asset={evidence.portal} caption={captions.cover} describedBy="fintech-cover-caption" priority />
                    <p className="fintech-image-key">Solicitudes activas, documentación adicional requerida y acceso a una nueva solicitud. La verificación de identidad se explica en KYC.</p>
                  </figure>
                  <figure aria-labelledby="fintech-operation-label" aria-describedby="fintech-cover-caption">
                    <figcaption id="fintech-operation-label" className="fintech-label">{evidence.supervisor.title}</figcaption>
                    <CaseEvidence variant="fintech" sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 80vw, 1104px" asset={evidence.supervisor} caption={captions.cover} describedBy="fintech-cover-caption" priority />
                    <p className="fintech-image-key">Distribución por estados, solicitudes sin asignar y acceso a solicitudes recientes. Las cifras son contenido del escenario simulado.</p>
                  </figure>
                </div>
                <p id="fintech-cover-caption" className="fintech-caption">{captions.cover}</p>
              </div>
            </>}
            {section.id === "kyc" && <div className="fintech-recovery">
              <figure data-evidence="E03">
                <CaseEvidence variant="fintech" sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 80vw, 1104px" asset={evidence.camera} caption={captions.camera} describedBy="fintech-camera-caption fintech-camera-transcript" />
                <figcaption id="fintech-camera-caption" className="fintech-caption">{captions.camera}</figcaption>
                <Transcript id="fintech-camera-transcript" lines={fintechTranscripts.camera} />
              </figure>
              <figure data-evidence="E04">
                <CaseEvidence variant="fintech" sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 80vw, 1104px" asset={evidence.identity} caption={captions.identity} describedBy="fintech-identity-caption fintech-identity-transcript" />
                <figcaption id="fintech-identity-caption" className="fintech-caption">{captions.identity}</figcaption>
                <Transcript id="fintech-identity-transcript" lines={fintechTranscripts.identity} />
              </figure>
            </div>}
            {section.id === "revision" && <figure className="fintech-operation-summary"><CaseEvidence variant="fintech" sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 80vw, 1104px" asset={evidence.operation} caption="Panorámica operativa original conservada: distribución de solicitudes por estado."/><figcaption className="fintech-caption">Panorámica operativa original: resumen por estados, con cantidades de ejemplo. Complementa el dashboard completo sin acreditar un flujo funcional entre las capturas.</figcaption></figure>}
            {section.id === "entrega" && <>
              <figure data-evidence="E06" className="fintech-states">
                <div className="fintech-states-desktop">
                  <CaseEvidence variant="fintech" sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 80vw, 1104px" asset={evidence.buttons} caption={captions.states} describedBy="fintech-states-caption" />
                  <CaseEvidence variant="fintech" sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 80vw, 1104px" asset={evidence.fields} caption={captions.states} describedBy="fintech-states-caption" />
                </div>
                <div className="fintech-states-mobile">
                  <div className="fintech-button-cells">{fintechButtonStates.map(asset => <div key={asset.src}>
                    <p className="fintech-label">{asset.title}</p>
                    <CaseEvidence variant="fintech" sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 80vw, 1104px" asset={asset} caption={captions.states} />
                  </div>)}</div>
                  <div className="fintech-field-cells">{fintechFieldStates.map(asset => <div key={asset.src}>
                    <p className="fintech-label">{asset.title}</p>
                    <CaseEvidence variant="fintech" sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 80vw, 1104px" asset={asset} caption={captions.states} />
                  </div>)}</div>
                </div>
                <figcaption id="fintech-states-caption" className="fintech-caption">{captions.states}</figcaption>
                <p className="fintech-image-key fintech-state-key">
                  Botones: Default (predeterminado), Hover & Active (hover y activo), Focus (foco), Disabled (deshabilitado).
                  Campos: Empty (vacío), Placeholder, Value (con contenido), Focus (foco), Error, Error Focus (error con foco), Disabled (deshabilitado).
                </p>
              </figure>
              <div className="case-editorial-followup"><div className="fintech-prose"><p>{section.paragraphs[2]}</p></div></div>
            </>}
            {section.id === "aprendizaje" && <div className="case-editorial-followup"><div data-evidence="E07" className="fintech-edge-cases">
              <p id="fintech-limits-caption" className="fintech-caption">{captions.limits}</p>
              <ul aria-labelledby="fintech-limits-caption">{fintechLimits.map(item => <li key={item}>{item}</li>)}</ul>
            </div></div>}
          </section>
        )} />
      </article>
    </main>
  );
}
