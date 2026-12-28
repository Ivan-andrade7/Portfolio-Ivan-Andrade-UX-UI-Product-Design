import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Role {
  period: string;
  role: string;
  org: string;
  type: string;
  desc: string;
  links?: { href: string; label: string }[];
  projects?: { name: string; period: string; text: string; href: string }[];
}

const ROLES: Role[] = [
  {
    period: "Dic 2026 — actualidad",
    role: "Diseñador y desarrollador web freelance",
    org: "Profesional independiente · Remoto",
    type: "Trabajo real",
    desc: "Diseñé y publiqué la web de pedidos de Gaara, conectada al sistema de gestión comercial que construyo para negocios chicos. Ofrezco landings, sitios institucionales, webs con pedidos y mantenimiento mensual.",
    links: [{ href: "/proyectos/gaara", label: "Ver caso de Gaara" }, { href: "/servicios-web", label: "Ver servicios web" }],
  },
  {
    period: "Ago 2026",
    role: "Web Designer Fellow",
    org: "No Country · Remoto",
    type: "Trabajo real · Fellowship",
    desc: "Diseñé y documenté una landing mobile-first para el área de Comunicación / Sales & Marketing, con branding definido y en coordinación continua con desarrollo.",
    links: [{ href: "/proyectos/fellowship", label: "Ver caso" }],
  },
  {
    period: "Sep 2025 — Abr 2026",
    role: "UX/UI Designer",
    org: "No Country · Remoto",
    type: "Simulaciones laborales",
    desc: "Cuatro simulaciones con equipos multidisciplinarios, tres de ellas como único diseñador UX/UI.",
    projects: [
      { name: "ChatCRM", period: "Mar — Abr 2026", text: "CRM para centralizar conversaciones y seguimiento, en un equipo de 5.", href: "/proyectos/crm" },
      { name: "GardenAds", period: "Ene — Mar 2026", text: "SaaS B2B de analytics para detectar fallos de tracking, con benchmark de 6 competidores.", href: "/proyectos/garden-ads" },
      { name: "Multi-Brand Design System", period: "Nov — Dic 2025", text: "Tokens compartidos para dos marcas EdTech, como 1 de 4 diseñadores.", href: "/proyectos/multi-brand" },
      { name: "Fintech PYME", period: "Sep — Nov 2025", text: "Créditos B2B con onboarding KYC y paneles según el rol.", href: "/proyectos/fintech" },
    ],
  },
  {
    period: "Jun — Oct 2025",
    role: "Junior UX/UI Designer",
    org: "TrainiT · Remoto",
    type: "Práctica formativa",
    desc: "Lideré el workstream de UI Components durante sprints concretos y coordiné a dos diseñadoras: nomenclatura, estados, tamaños e íconos del sistema colaborativo.",
    links: [{ href: "/proyectos/trainit", label: "Ver caso" }],
  },
];

export default function Experience() {
  return (
    <section id="experiencia" className="home-section home-container home-experience-layout" aria-labelledby="experience-heading">
      <div className="home-section-heading"><p className="home-kicker">05 / Experiencia y práctica</p><h2 id="experience-heading">Aprender.<br />Colaborar.<br /><em>Hacer.</em></h2><p>Freelance, fellowship, simulaciones laborales y práctica formativa. Cada aporte, en su contexto.</p></div>
      <ol className="exp-timeline">
        {ROLES.map(item => (
          <li key={item.role + item.period} className="exp-role">
            <div className="exp-meta"><span className="exp-period">{item.period}</span><span className="exp-type">{item.type}</span></div>
            <h3>{item.role}</h3>
            <p className="exp-org">{item.org}</p>
            <p className="exp-desc">{item.desc}</p>
            {item.projects && (
              <ul className="exp-projects" aria-label={`Proyectos en ${item.org}`}>
                {item.projects.map(project => (
                  <li key={project.href}>
                    <Link href={project.href}>
                      <span><strong>{project.name}</strong><small>{project.period}</small><em>{project.text}</em></span>
                      <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {item.links && <div className="exp-links">{item.links.map(link => <Link key={link.href} href={link.href} className="home-text-link">{link.label} →</Link>)}</div>}
          </li>
        ))}
      </ol>
    </section>
  );
}
