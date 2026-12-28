import { CASE_SEQUENCE } from "@/lib/case-navigation";
import { getCaseMeta, roleLabel } from "@/lib/case-meta";
import ProjectCard, { type Project } from "@/components/ProjectCard";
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

const PROJECTS: Project[] = CASE_SEQUENCE.map((item, index) => {
  const project = PROJECT_RECORDS.find(project => project.id === item.slug);
  if (!project) throw new Error(`Missing project card: ${item.slug}`);
  const meta = getCaseMeta(item.slug);
  return { ...project, nature: meta.nature, role: roleLabel(meta), decision: meta.decision, index: String(index + 1).padStart(2, "0") };
});

// Productos propios: diseñados y construidos por Iván con desarrollo asistido por IA.
const OWN_PRODUCTS: { project: Project; href: string; ctaLabel: string }[] = [
  {
    project: {
      id: "gaara", index: "01", category: "Diseño y desarrollo web", nature: "Trabajo real · Publicado",
      title: "Gaara — Web de pedidos",
      tags: ["Web con pedidos", "Catálogo", "WhatsApp"],
      longDesc: "Web de pedidos para un emprendimiento gastronómico de Chivilcoy: catálogo, carrito y pedido por WhatsApp, conectada a mi sistema de gestión.",
      role: "Diseño y desarrollo",
      images: { treatment: "screen", image: "/projects/propios/gaara-card-1200.webp" },
    },
    href: "https://gaara-web.vercel.app", ctaLabel: "Ver web publicada",
  },
  {
    project: {
      id: "sistema-gestion", index: "02", category: "Producto propio", nature: "Proyecto propio · En producción",
      title: "Sistema de gestión comercial",
      tags: ["Caja", "Stock", "Pedidos", "Facturación"],
      longDesc: "Sistema web para kioscos, almacenes y negocios chicos: caja, stock, compras, pedidos, facturación y planes por suscripción. Alimenta los productos de la web de Gaara.",
      role: "Diseño y desarrollo",
      images: { treatment: "screen", image: "/projects/propios/sistema-card-1200.webp" },
    },
    href: "/servicios-web", ctaLabel: "Ver servicio",
  },
  {
    project: {
      id: "freelancer-crm", index: "03", category: "Producto propio", nature: "Proyecto propio · En uso",
      title: "Freelancer CRM",
      tags: ["CRM", "Pipeline", "MCP"],
      longDesc: "CRM para mi trabajo freelance, con clientes, proyectos, finanzas y portal de entregables. Trabajo final de la Diplomatura en IA de la UBA; hoy lo uso a diario y lo opero desde Claude vía MCP.",
      role: "Diseño y desarrollo",
      images: { treatment: "screen", image: "/projects/propios/freelancer-crm-card-1200.webp" },
    },
    href: "https://www.linkedin.com/in/ivan-andrade-uxui/details/projects/", ctaLabel: "Ver en LinkedIn",
  },
  {
    project: {
      id: "panel-decisiones", index: "04", category: "Producto propio", nature: "Proyecto propio · En uso",
      title: "Panel de decisiones",
      tags: ["Agentes de IA", "Aprobación humana", "Supabase"],
      longDesc: "Panel propio donde agentes de IA proponen ideas y borradores, y solo se publica lo que yo apruebo.",
      role: "Diseño y desarrollo",
      images: { treatment: "screen", image: "/projects/propios/panel-card-1200.webp" },
    },
    href: "https://www.linkedin.com/in/ivan-andrade-uxui/details/projects/", ctaLabel: "Ver en LinkedIn",
  },
];

export default function Projects() {
  return (
    <section id="proyectos" className="home-section home-container" aria-labelledby="projects-heading">
      <div className="home-section-heading">
        <p className="home-kicker">01 / Trabajo seleccionado</p>
        <h2 id="projects-heading">El criterio, en práctica.</h2>
        <p>Productos que diseñé y construí, y casos de diseño con sus decisiones. Cada proyecto conserva su contexto: trabajo real, producto propio, simulación, práctica formativa o proyecto personal.</p>
      </div>
      <p className="home-group-label">Construido por mí <span>04 proyectos</span></p>
      <div className="home-project-grid">
        {OWN_PRODUCTS.map(({ project, href, ctaLabel }, i) => <ProjectCard key={project.id} project={project} featured={i === 0} context="propios" href={href} ctaLabel={ctaLabel} />)}
      </div>
      <p className="home-group-label">Producto, interfaces y sistemas <span>05 proyectos</span></p>
      <div className="home-project-grid">
        {PROJECTS.filter(p => p.id !== "nodo" && p.id !== "fellowship").map((project, i) => <ProjectCard key={project.id} project={project} featured={i === 0} />)}
      </div>
      <p className="home-group-label">Diseño web <span>02 proyectos</span></p>
      <div className="home-project-grid">
        {PROJECTS.filter(p => p.id === "nodo" || p.id === "fellowship").map(project => <ProjectCard key={project.id} project={project} featured />)}
      </div>
      <CursorChip />
    </section>
  );
}
