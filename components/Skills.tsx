"use client";

import { useEffect, useRef, useState } from "react";

const GROUPS = [
  { title: "Investigación y estructura", items: "Desk research y benchmark · Arquitectura de información · User flows · Wireframes · Pruebas de usabilidad", tools: ["FigJam", "Maze", "Notion"] },
  { title: "Interfaces y sistemas", items: "UI responsive · Componentes, variantes y estados · Variables y tokens · Accesibilidad (WCAG) · Prototipado", tools: ["Figma"], probe: true },
  { title: "Desarrollo web", items: "Landings, sitios y sistemas con desarrollo asistido por IA, publicados y mantenidos por mí", tools: ["Next.js", "Supabase", "Vercel", "Git y GitHub"] },
  { title: "IA y automatización", items: "Investigar, prototipar, documentar e implementar con revisión propia · Agentes con skills y MCP · Flujos con webhooks y APIs", tools: ["Claude", "Claude Code", "n8n", "Make"] },
];

/** Inspector: lee los tokens reales de este portfolio con getComputedStyle; cambia solo si cambia el tema. */
const TABS = [
  { id: "color", label: "Color", tokens: ["--bg-primary", "--bg-secondary", "--text-primary", "--text-secondary", "--text-accent", "--brand-soft", "--border-default", "--border-interactive"] },
  { id: "tipografia", label: "Tipografía", tokens: ["--case-fs-display", "--case-fs-h2", "--case-fs-h3", "--case-fs-lead", "--case-fs-body", "--case-fs-small", "--case-fs-label"] },
  { id: "movimiento", label: "Movimiento", tokens: ["--motion-duration-feedback", "--motion-duration-transition", "--motion-duration-entrance", "--motion-duration-exit", "--motion-stagger"] },
  { id: "estados", label: "Estados", tokens: [] },
] as const;
const STATES = [["rest", "Reposo"], ["hover", "Hover"], ["focus", "Foco"], ["active", "Presionado"], ["disabled", "Deshabilitado"]] as const;
const EASES = ["--motion-easing-default", "--motion-easing-expressive", "--motion-easing-exit"] as const;

export default function Skills() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("color");
  const [state, setState] = useState<(typeof STATES)[number][0]>("rest");
  const [values, setValues] = useState<Record<string, string>>({});
  const [ease, setEase] = useState<(typeof EASES)[number]>("--motion-easing-expressive");
  const [played, setPlayed] = useState(false);
  const [theme, setTheme] = useState("");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    const read = () => {
      const cs = getComputedStyle(root);
      const next: Record<string, string> = {};
      for (const name of [...TABS.flatMap(t => t.tokens), ...EASES]) next[name] = cs.getPropertyValue(name).trim();
      setValues(next);
      setTheme(root.classList.contains("light") ? "claro" : "oscuro");
    };
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const current = TABS.find(t => t.id === tab)!;
  function onKey(event: React.KeyboardEvent, index: number) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (index + step + TABS.length) % TABS.length;
    setTab(TABS[next].id); tabRefs.current[next]?.focus();
  }

  return (
    <section className="home-capabilities home-container" aria-labelledby="capabilities-heading">
      <div className="home-capabilities-title"><p className="home-kicker">04 / Herramientas y método</p><h2 id="capabilities-heading">Cómo lo trabajo</h2></div>
      <div className="skills-bento">
        {GROUPS.map(group => (
          <div key={group.title} className="bento-tile skills-group">
            <h3>{group.title}</h3><p>{group.items}</p>
            <ul className="skills-tools" aria-label={`Herramientas de ${group.title}`}>{group.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
            {"probe" in group && group.probe && <button type="button" className="skills-probe" onClick={() => { setTab("color"); document.getElementById("token-inspector")?.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }}>Ver los tokens de este sitio ↓</button>}
          </div>
        ))}
        <div className="bento-tile skills-inspector" id="token-inspector">
          <div className="skills-inspector-head">
            <div><span className="home-kicker">Inspector en vivo</span><p>Lee los tokens de este mismo portfolio · tema {theme || "—"}</p></div>
            <div role="tablist" aria-label="Categorías de tokens" className="skills-tabs">
              {TABS.map((t, i) => <button key={t.id} ref={el => { tabRefs.current[i] = el; }} role="tab" id={`tab-${t.id}`} aria-selected={tab === t.id} aria-controls="inspector-panel" tabIndex={tab === t.id ? 0 : -1} onClick={() => setTab(t.id)} onKeyDown={e => onKey(e, i)}>{t.label}</button>)}
            </div>
          </div>
          <div id="inspector-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="skills-panel">
            {tab === "estados" ? (
              <div className="skills-states">
                <div role="group" aria-label="Estado a mostrar" className="skills-state-picker">
                  {STATES.map(([id, label]) => <button key={id} type="button" aria-pressed={state === id} onClick={() => setState(id)}>{label}</button>)}
                </div>
                <div className="skills-state-stage"><button type="button" className="skills-demo" data-state={state} disabled={state === "disabled"} tabIndex={-1} aria-label={`Botón de ejemplo en estado ${STATES.find(s => s[0] === state)![1]}`}>Ver proyectos</button></div>
                <p className="skills-note">Cada estado usa solo tokens de color, borde y foco del sitio; el estado se fuerza para poder compararlo.</p>
              </div>
            ) : (
              <ul className="skills-tokens">
                {current.tokens.map(name => (
                  <li key={name}>
                    {tab === "color" && <i style={{ background: `var(${name})` }} aria-hidden />}
                    {tab === "tipografia" && <b style={{ fontSize: `var(${name})` }} aria-hidden>Aa</b>}
                    <code>{name}</code><span>{values[name] || "—"}</span>
                  </li>
                ))}
              </ul>
            )}
            {tab === "movimiento" && (
              <div className="skills-motion">
                <div role="group" aria-label="Curva a probar">{EASES.map(e => <button key={e} type="button" aria-pressed={ease === e} onClick={() => { setEase(e); setPlayed(false); }}>{e.replace("--motion-easing-", "")}</button>)}</div>
                <div className="skills-track" aria-hidden><span data-played={played} style={{ transitionTimingFunction: `var(${ease})` }} /></div>
                <button type="button" className="skills-play" onClick={() => setPlayed(p => !p)}>{played ? "Volver" : "Reproducir"} con la duración de entrada</button>
                <p className="skills-note">Curva: <code>{values[ease] || "—"}</code></p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
