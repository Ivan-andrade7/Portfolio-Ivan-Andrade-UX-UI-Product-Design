/**
 * Los cinco actos que comparten los siete casos. El acto 01 (Apertura) es el encabezado y la ficha de contexto;
 * los actos 02 a 05 agrupan las secciones de cada caso. Una misma sección conserva su texto y su evidencia:
 * lo que cambia es dónde se lee y bajo qué rótulo.
 */
export type ActId = "problema" | "decisiones" | "sistema" | "cierre";

export const ACTS: Record<ActId, { number: string; label: string }> = {
  problema: { number: "02", label: "Problema y contexto" },
  decisiones: { number: "03", label: "Decisiones clave" },
  sistema: { number: "04", label: "Sistema y flujos" },
  cierre: { number: "05", label: "Resultado y aprendizajes" },
};

/** Acto de cada sección, en el orden en que aparece en cada caso. */
export const CASE_ACTS = {
  gaara: ["problema", "decisiones", "decisiones", "sistema", "cierre"],
  "sistema-gestion": ["problema", "decisiones", "decisiones", "sistema", "cierre"],
  "freelancer-crm": ["problema", "decisiones", "sistema", "cierre"],
  "panel-decisiones": ["problema", "decisiones", "sistema", "cierre"],
  fintech: ["problema", "decisiones", "decisiones", "sistema", "cierre"],
  "garden-ads": ["problema", "decisiones", "decisiones", "decisiones", "sistema", "sistema", "cierre"],
  crm: ["problema", "decisiones", "decisiones", "decisiones", "decisiones", "sistema", "sistema", "cierre"],
  "multi-brand": ["problema", "decisiones", "decisiones", "decisiones", "sistema", "cierre"],
  trainit: ["problema", "decisiones", "sistema", "cierre"],
  fellowship: ["problema", "decisiones", "decisiones", "sistema", "sistema", "cierre"],
  nodo: ["problema", "decisiones", "sistema", "sistema", "cierre"],
} as const satisfies Record<string, readonly ActId[]>;
