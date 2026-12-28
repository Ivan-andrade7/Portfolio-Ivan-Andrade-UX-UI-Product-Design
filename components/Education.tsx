import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Course {
  name: string;
  /** Ruta bajo /certificados. Solo se completa si el archivo existe en public/certificados. */
  href?: string;
}

const DIPLOMATURA_TOPICS = [
  "Modelos de lenguaje y Context Engineering",
  "Webs con IA y deploy",
  "Automatizaciones con n8n y Make",
  "Agentes con skills y MCP",
  "IA multimodal",
  "Gobernanza y datos personales",
];

const COURSES: { institution: string; date: string; courses: Course[] }[] = [
  {
    institution: "Coderhouse",
    date: "2024 — 2026",
    courses: [
      { name: "Diseño UX/UI", href: "/certificados/coderhouse-diseno-ux-ui.pdf" },
      { name: "Diseño UX/UI Avanzado", href: "/certificados/coderhouse-ux-ui-avanzado.pdf" },
      { name: "UX Research", href: "/certificados/coderhouse-ux-research.pdf" },
      { name: "UI Design", href: "/certificados/coderhouse-ui.png" },
      { name: "Prototipado", href: "/certificados/coderhouse-prototipado.pdf" },
      { name: "Product Manager", href: "/certificados/coderhouse-product-manager.pdf" },
    ],
  },
  {
    institution: "Talento Tech",
    date: "2025",
    courses: [
      { name: "Diseño UI", href: "/certificados/talento-tech-diseno-ui.pdf" },
      { name: "Introducción a la IA", href: "/certificados/talento-tech-introduccion-a-la-ia.pdf" },
    ],
  },
  {
    institution: "Código Facilito",
    date: "Nov 2026",
    courses: [{ name: "Curso profesional de Git", href: "/certificados/codigo-facilito-curso-profesional-de-git.pdf" }],
  },
  {
    institution: "Desafío Latam",
    date: "2024",
    courses: [{ name: "Introducción al Desarrollo Web" }],
  },
];

export default function Education() {
  return (
    <section id="educacion" className="home-section home-container edu-layout" aria-labelledby="education-heading">
      <div className="home-section-heading"><p className="home-kicker">06 / Formación</p><h2 id="education-heading">Una práctica en construcción.</h2><p>Una diplomatura universitaria en IA, cursos de diseño y producto, y desarrollo web en curso.</p></div>
      <div className="edu-content">
        <article className="edu-feature">
          <div className="edu-feature-head"><span className="edu-badge">Universidad de Buenos Aires · Abr — Oct 2026</span><span className="edu-grade">Aprobada con 9</span></div>
          <h3>Diplomatura en Inteligencia Artificial Aplicada a Entornos Digitales de Gestión</h3>
          <p className="edu-org">Facultad de Ciencias Económicas · Cursada en el CUCH, Chivilcoy</p>
          <ul className="edu-topics" aria-label="Contenidos de la diplomatura">{DIPLOMATURA_TOPICS.map(topic => <li key={topic}>{topic}</li>)}</ul>
          <Link href="/proyectos/freelancer-crm" className="edu-final"><span><small>Trabajo final</small><strong>Freelancer CRM</strong></span><ArrowRight size={18} aria-hidden="true" /></Link>
        </article>

        <article className="edu-now">
          <span className="edu-live" aria-hidden="true" />
          <div><p className="edu-now-label">En curso · desde dic 2026 · 10 semanas</p><h3>Desarrollo Web</h3><p className="edu-org">Coderhouse</p></div>
        </article>

        <div className="edu-courses">
          <p className="edu-courses-title">Cursos completados <span>· cada curso con ↗ abre su certificado</span></p>
          <ul>
            {COURSES.map(group => (
              <li key={group.institution} className="edu-course-row">
                <div className="edu-course-org"><strong>{group.institution}</strong><span>{group.date}</span></div>
                <ul className="edu-chips">
                  {group.courses.map(course => (
                    <li key={course.name}>
                      {course.href ? (
                        <a href={course.href} target="_blank" rel="noopener noreferrer">{course.name}<span aria-hidden="true"> ↗</span><span className="sr-only"> (ver certificado, se abre en otra pestaña)</span></a>
                      ) : <span>{course.name}</span>}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
