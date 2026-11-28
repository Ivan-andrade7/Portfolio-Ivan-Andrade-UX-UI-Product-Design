/**
 * Fuente única de naturaleza, rol, contexto de equipo y decisión de cada caso.
 * La consumen las cards de la Home, la navegación entre casos y el bloque "Contexto y alcance".
 * Sin fechas ni duraciones: el período, si hace falta, vive en el cuerpo de cada caso.
 */
export type CaseSlug = "fintech" | "garden-ads" | "multi-brand" | "crm" | "trainit" | "fellowship" | "nodo";

export interface CaseMeta {
  slug: CaseSlug;
  /** Título corto para la navegación entre casos. */
  navTitle: string;
  nature: string;
  /** Rol de Iván. */
  role: string;
  /** Contexto de equipo en el que trabajó. */
  team: string;
  /** Decisión de diseño que resume el caso (una oración). */
  decision: string;
  links?: { figma?: string; showcase?: string };
}

export const CASE_META: readonly CaseMeta[] = [
  {
    slug: "fintech", navTitle: "Fintech PYME — Plataforma de Créditos B2B",
    nature: "Simulación laboral · No Country",
    role: "UX/UI Designer", team: "único diseñador del workstream",
    decision: "Separé el portal de la PyME de la superficie operativa de revisión, según lo que cada persona necesita hacer.",
  },
  {
    slug: "garden-ads", navTitle: "GardenAds — Attribution & Tracking Health",
    nature: "Simulación laboral · No Country",
    role: "UX/UI Designer", team: "único diseñador en un equipo multidisciplinario",
    decision: "Tracking Health como funcionalidad central del MVP: diagnóstico y prevención antes que otra vista de reporting histórico.",
    links: { figma: "https://www.figma.com/design/8SMwklByslExRkjFk8P9U2", showcase: "https://www.nocountry.tech/showcase/simulacion-laboral-febrero-2026/equipo-03-web-app-development" },  },
  {
    slug: "multi-brand", navTitle: "Multi-Brand Design System",
    nature: "Simulación colaborativa · No Country",
    role: "UX/UI Designer", team: "1 de 4 UX/UI en un equipo de cinco",
    decision: "Base compartida con identidad propia por marca: tokens paralelos para que cada identidad evolucione sin arrastrar a la otra.",
  },
  {
    slug: "crm", navTitle: "ChatCRM — CRM para PyMEs",
    nature: "Simulación laboral · No Country",
    role: "UX/UI Designer", team: "único diseñador en un equipo de cinco",
    decision: "Recorte propuesto: contactos, conversaciones y seguimiento manual, sin IA generativa ni automatizaciones avanzadas.",
    links: { figma: "https://www.figma.com/design/WfehLZHqanlAyZy5qPrlcV", showcase: "https://www.nocountry.tech/showcase/simulacion-laboral-marzo-2026/equipo-02-web-app-development" },  },
  {
    slug: "trainit", navTitle: "TrainiT — Gestión de Proyectos",
    nature: "Práctica formativa · TrainiT",
    role: "Junior UX/UI Designer", team: "Grupo 1 · workstream UI Components",
    decision: "Convención común Tipo / Componente / Variante, con estados, tamaños y paddings normalizados.",
    links: { figma: "https://www.figma.com/design/mRTUkA0fo9kmxB94q6y57N/TrainiT-%E2%80%94-Gesti%C3%B3n-de-Proyectos" },  },
  {
    slug: "fellowship", navTitle: "Fellowship / No Country",
    nature: "Trabajo real · Fellowship No Country",
    role: "Web Designer Fellow", team: "equipo de Comunicación / Sales & Marketing",
    decision: "Una landing para una audiencia concreta —empresas y reclutadores— sin resolver a la vez la comunicación para talento o instituciones.",
  },
  {
    slug: "nodo", navTitle: "NODO Arquitectura",
    nature: "Proyecto personal conceptual",
    role: "Diseñador UI", team: "proyecto individual: dirección visual, diseño y revisión",
    decision: "Sostener una misma lógica en estructura, componentes, contenido y comportamiento, sin multiplicar versiones para cada ajuste.",
  },
];

export function getCaseMeta(slug: string): CaseMeta {
  const meta = CASE_META.find(item => item.slug === slug);
  if (!meta) throw new Error(`Unknown case: ${slug}`);
  return meta;
}

export const roleLabel = (meta: CaseMeta) => `${meta.role} · ${meta.team}`;
