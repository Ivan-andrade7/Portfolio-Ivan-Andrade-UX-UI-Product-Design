"use client";

import { useId, useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import { DesktopFrame, PhoneFrame, ShotImage } from "@/components/services/CaseDevices";
import type { CommercialCase } from "@/lib/commercial-cases";

type View = "desktop" | "mobile";

/** Explorador: alterna computadora/celular y recorre tres pasos que explican por qué la web funciona. */
export default function CaseExplorer({ item }: { item: CommercialCase }) {
  const [view, setView] = useState<View>("desktop");
  const [step, setStep] = useState(0);
  const panelId = useId();
  const current = item.steps[step];

  const layers = (kind: View) => item.steps.map((s, i) => {
    const shot = s[kind];
    const active = i === step;
    return (
      <div key={i} className="swc-layer" data-active={active} aria-hidden={!active} style={{ background: shot.bg }}>
        <ShotImage shot={shot} alt={active && view === kind ? shot.alt : ""} sizes={kind === "desktop" ? "(max-width: 899px) 92vw, 52vw" : "(max-width: 899px) 50vw, 18vw"} />
        <span className="swc-ring" style={{ left: `${shot.focus.x}%`, top: `${shot.focus.y}%`, width: `${shot.focus.w}%`, height: `${shot.focus.h}%` }}><b>0{i + 1}</b></span>
      </div>
    );
  });

  return (
    <div className="swc-explorer">
      <div className="swc-exp-stage-col">
        <div className="swc-toggle" role="group" aria-label="Ver la web en">
          <button type="button" aria-pressed={view === "desktop"} onClick={() => setView("desktop")}><Monitor size={16} strokeWidth={1.5} aria-hidden /> Computadora</button>
          <button type="button" aria-pressed={view === "mobile"} onClick={() => setView("mobile")}><Smartphone size={16} strokeWidth={1.5} aria-hidden /> Celular</button>
        </div>
        <div className="swc-exp-stage" data-view={view}>
          <span className="swc-glow" aria-hidden="true" />
          <div className="swc-exp-desk"><DesktopFrame bg={current.desktop.bg}>{layers("desktop")}</DesktopFrame></div>
          <div className="swc-exp-phone"><PhoneFrame bg={current.mobile.bg}>{layers("mobile")}</PhoneFrame></div>
        </div>
      </div>
      <div className="swc-exp-side">
        <ol className="swc-steps-list">
          {item.steps.map((s, i) => (
            <li key={s.title}>
              <button type="button" aria-pressed={i === step} aria-controls={panelId} onClick={() => setStep(i)}>
                <span className="swc-step-n">0{i + 1}</span>
                <span className="swc-step-t"><strong>{s.title}</strong><small>{s.lead}</small></span>
              </button>
            </li>
          ))}
        </ol>
        <div className="swc-step-card" id={panelId} role="region" aria-live="polite" aria-label={`Paso ${step + 1}: ${current.title}`} key={step}>
          <dl>
            <div><dt>Qué ve el cliente</dt><dd>{current.sees}</dd></div>
            <div><dt>Qué duda resuelve</dt><dd>{current.doubt}</dd></div>
            <div><dt>Qué logra el negocio</dt><dd>{current.gain}</dd></div>
          </dl>
          {current.caption && <p className="swc-step-caption">{current.caption}</p>}
        </div>
      </div>
    </div>
  );
}
