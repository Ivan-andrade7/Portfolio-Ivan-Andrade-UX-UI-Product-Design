"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ProjectCard, { type Project } from "@/components/ProjectCard";
import type { CaseGroup } from "@/lib/case-meta";

export interface ExplorerProject extends Project { group: CaseGroup }

const FILTERS: { id: "todos" | CaseGroup; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "propios", label: "Construido por mí" },
  { id: "producto", label: "Producto y sistemas" },
  { id: "web", label: "Diseño web" },
];

/**
 * Recorrido de proyectos: en lugar de una lista larga, un proyecto en escena por vez.
 * Se filtra por tipo, se pasa con las flechas o se elige en la tira de miniaturas.
 * El cambio entra con una transición corta; con movimiento reducido, sin animación.
 */
export default function ProjectExplorer({ projects }: { projects: ExplorerProject[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("todos");
  const list = useMemo(() => filter === "todos" ? projects : projects.filter(p => p.group === filter), [filter, projects]);
  const [activeId, setActiveId] = useState(projects[0]?.id);
  const [direction, setDirection] = useState<1 | -1>(1);
  const railRef = useRef<HTMLDivElement>(null);
  const index = Math.max(0, list.findIndex(p => p.id === activeId));
  const active = list[index];

  const select = useCallback((id: string, dir: 1 | -1 = 1) => { setDirection(dir); setActiveId(id); }, []);
  const step = useCallback((delta: 1 | -1) => {
    const next = list[(index + delta + list.length) % list.length];
    if (next) select(next.id, delta);
  }, [index, list, select]);

  useEffect(() => {
    const rail = railRef.current, item = rail?.querySelector<HTMLElement>(`[data-id="${active?.id}"]`);
    if (!rail || !item) return;
    const left = item.offsetLeft - (rail.clientWidth - item.clientWidth) / 2;
    rail.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [active?.id]);

  const onRailKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    step(event.key === "ArrowRight" ? 1 : -1);
    requestAnimationFrame(() => railRef.current?.querySelector<HTMLElement>("[aria-current='true']")?.focus());
  };

  if (!active) return null;
  const count = (id: (typeof FILTERS)[number]["id"]) => id === "todos" ? projects.length : projects.filter(p => p.group === id).length;

  return (
    <div className="pe" data-direction={direction > 0 ? "next" : "prev"}>
      <div className="pe-filters" role="group" aria-label="Tipo de proyecto">
        {FILTERS.map(f => (
          <button key={f.id} type="button" className="pe-filter" aria-pressed={filter === f.id}
            onClick={() => { setFilter(f.id); const first = f.id === "todos" ? projects[0] : projects.find(p => p.group === f.id); if (first) select(first.id); }}>
            {f.label}<span>{String(count(f.id)).padStart(2, "0")}</span>
          </button>
        ))}
      </div>

      <div className="pe-stage" aria-live="polite">
        <div key={active.id} className="pe-slide">
          <ProjectCard project={{ ...active, index: String(index + 1).padStart(2, "0") }} featured context="explorer" ctaLabel="Ver caso" />
        </div>
      </div>

      <div className="pe-controls">
        <p className="pe-counter" aria-hidden="true"><b>{String(index + 1).padStart(2, "0")}</b> / {String(list.length).padStart(2, "0")}</p>
        <div className="pe-progress" aria-hidden="true"><span style={{ width: `${((index + 1) / list.length) * 100}%` }} /></div>
        <div className="pe-arrows">
          <button type="button" className="pe-arrow" onClick={() => step(-1)} aria-label="Proyecto anterior"><ArrowLeft size={18} aria-hidden /></button>
          <button type="button" className="pe-arrow" onClick={() => step(1)} aria-label="Proyecto siguiente"><ArrowRight size={18} aria-hidden /></button>
        </div>
      </div>

      <div className="pe-rail" ref={railRef} role="group" aria-label="Elegir proyecto" onKeyDown={onRailKey}>
        {list.map((p, i) => (
          <button key={p.id} data-id={p.id} type="button" className="pe-thumb" aria-current={p.id === active.id ? "true" : undefined}
            tabIndex={p.id === active.id ? 0 : -1} onClick={() => select(p.id, i >= index ? 1 : -1)}
            aria-label={`${p.title} · ${p.nature}`}>
            <span className="pe-thumb-media"><img src={p.images.image} alt="" loading="lazy" width={240} height={180} /></span>
            <span className="pe-thumb-text"><span className="pe-thumb-index">{String(i + 1).padStart(2, "0")}</span><span className="pe-thumb-title">{p.title}</span><span className="pe-thumb-nature">{p.nature}</span></span>
          </button>
        ))}
      </div>
      <p className="pe-hint">Usá las flechas o elegí un proyecto de la tira. Cada caso tiene, al final, botones para pasar al siguiente.</p>
    </div>
  );
}
