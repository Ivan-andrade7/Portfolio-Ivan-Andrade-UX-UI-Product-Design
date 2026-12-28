import { CASE_SEQUENCE } from "@/lib/case-navigation";
import { getCaseMeta, roleLabel } from "@/lib/case-meta";
import type { Project } from "@/components/ProjectCard";
import ProjectExplorer, { type ExplorerProject } from "@/components/ProjectExplorer";
import CursorChip from "@/components/CursorChip";
import "@/app/fellowship-integration.css";

// Selección local: cada caso mantiene su naturaleza y alcance explícitos.
const PROJECT_RECORDS: Omit<Project, "index" | "nature" | "role" | "decision">[] = [
  {
    id: "fintech",    category: "Product Design",
    title: "Fintech PYME",
    tags: ["Fintech", "SaaS B2B", "KYC"],
    longDesc: "Simulación laboral No Country: diseño UX/UI de una experiencia de solicitud y revisión de créditos PYME.",
    images: { treatment: "device", image: "/projects/devices/fintech-card-dos-caminos-8ea8197a452a.webp" },
  },
  {
    id: "garden-ads",    category: "Product Design",
    title: "GardenAds — Attribution & Tracking Health",
    tags: ["Analytics SaaS", "Dashboard", "Atribución"],
    longDesc: "Simulación laboral de No Country: propuesta de plataforma para detectar fallos de tracking y convertirlos en señales accionables.",
    images: { treatment: "device", image: "/projects/devices/garden-ads-card-1200.webp" },
  },
  {
    id: "crm",    category: "Product Design",
    title: "ChatCRM — CRM para PyMEs",
    tags: ["CRM", "SaaS B2B", "Conversaciones"],
    longDesc: "Simulación laboral de No Country: diseño UX/UI para relacionar conversaciones, contactos y tareas de seguimiento.",
    images: { treatment: "device", image: "/projects/devices/crm-card-1200.webp" },
  },
  {
    id: "multi-brand",    category: "Sistemas de diseño",
    title: "Multi-Brand Design System",
    tags: ["Design System", "EdTech", "Multi-marca"],
    longDesc: "Simulación laboral colaborativa de No Country: arquitectura de tokens compartida para Academy y Kids.",
    images: { treatment: "device", image: "/projects/devices/multi-brand-card-1200.webp" },
  },
  {
    id: "trainit",    category: "UX/UI y componentes",
    title: "TrainiT — Gestión de Proyectos",
    tags: ["Pasantía formativa", "SaaS", "Kanban"],
    longDesc: "Pasantía/práctica formativa del Programa TrainiT: trabajo en el workstream Grupo 1/UI Components.",
    images: { treatment: "device", image: "/projects/devices/trainit-card-1200.webp" },
  },
  {
    id: "nodo",    category: "Diseño e implementación web",
    title: "NODO Arquitectura",
    tags: ["Diseño web", "Responsive", "UI"],
    longDesc: "Proyecto personal conceptual: sitio de arquitectura responsive, con componentes reutilizables y navegación coherente.",
    images: { treatment: "device", image: "/projects/devices/nodo-card-sistema-1200.webp" },
  },
  {
    id: "fellowship",    category: "Diseño web UX/UI",
    title: "Fellowship / No Country",
    tags: ["Diseño web", "Adaptación de marca", "Responsive"],
    longDesc: "Diseñé y documenté una landing para empresas, con una identidad existente, adaptación responsive y coordinación con desarrollo.",
    images: { treatment: "device", image: "/projects/devices/fellowship-card-1200.webp" },
  },
];

const OWN_RECORDS: Omit<Project, "index" | "nature" | "role" | "decision">[] = [
  {
    id: "gaara", category: "Diseño y desarrollo web",
    title: "Gaara — Web de pedidos",
    tags: ["Web con pedidos", "Catálogo", "WhatsApp"],
    longDesc: "Web de pedidos para un emprendimiento de pizzetas y panes de Chivilcoy: catálogo, carrito y pedido por WhatsApp, conectada a mi sistema de gestión.",
    images: { treatment: "device", image: "/projects/propios/gaara-card-1200.webp" },
  },
  {
    id: "sistema-gestion", category: "Producto propio",
    title: "Sistema de gestión comercial",
    tags: ["Caja", "Stock", "Pedidos", "Facturación"],
    longDesc: "Sistema web para kioscos, almacenes y negocios chicos: caja, stock, compras, pedidos desde la web y facturación, con planes mensuales.",
    images: { treatment: "device", image: "/projects/propios/sistema-gestion-card-1200.webp" },
  },
  {
    id: "freelancer-crm", category: "Producto propio",
    title: "Freelancer CRM",
    tags: ["CRM", "Revisión humana", "MCP"],
    longDesc: "CRM para mi trabajo freelance, con clientes, proyectos, finanzas y portal del cliente. Trabajo final de la Diplomatura en IA de la UBA, conectado a Claude por MCP.",
    images: { treatment: "device", image: "/projects/propios/freelancer-crm-card-1200.webp" },
  },
  {
    id: "panel-decisiones", category: "Producto propio",
    title: "Panel de decisiones",
    tags: ["Automatización", "Aprobación humana", "n8n"],
    longDesc: "Panel donde tareas automáticas preparan vacantes, ideas y borradores, y nada avanza sin mi aprobación.",
    images: { treatment: "device", image: "/projects/propios/panel-decisiones-card-1200.webp" },
  },
];

const RECORDS = [...OWN_RECORDS, ...PROJECT_RECORDS];

const PROJECTS: ExplorerProject[] = CASE_SEQUENCE.map((item, index) => {
  const project = RECORDS.find(project => project.id === item.slug);
  if (!project) throw new Error(`Missing project card: ${item.slug}`);
  const meta = getCaseMeta(item.slug);
  return { ...project, group: meta.group, nature: meta.nature, role: roleLabel(meta), decision: meta.decision, index: String(index + 1).padStart(2, "0") };
});

export default function Projects() {
  return (
    <section id="proyectos" className="home-section home-container" aria-labelledby="projects-heading">
      <div className="home-section-heading">
        <p className="home-kicker">01 / Trabajo seleccionado</p>
        <h2 id="projects-heading">El criterio, en práctica.</h2>
        <p>Productos que diseñé y construí, y casos de diseño con sus decisiones. Elegí el tipo de proyecto y recorrelos de a uno: cada caso indica su contexto (trabajo real, producto propio, simulación, práctica formativa o proyecto personal).</p>
      </div>
      <ProjectExplorer projects={PROJECTS} />
      <CursorChip />
    </section>
  );
}
