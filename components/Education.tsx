interface EduCourse {
  name: string;
  /** Ruta bajo /certificados. Solo se completa si el archivo existe en public/certificados. */
  href?: string;
}

interface EduItem {
  courses: EduCourse[];
  institution: string;
  status: "Próximo" | "En curso" | "Completado";
  date: string;
}

const UPCOMING: EduItem[] = [
  {
    courses: [{ name: "Desarrollo Web" }],
    institution: "Coderhouse",
    status: "En curso",
    date: "Desde dic 2026 · 10 semanas",
  },
];

const COMPLETED: EduItem[] = [
  {
    courses: [{ name: "Curso profesional de Git", href: "/certificados/codigo-facilito-curso-profesional-de-git.pdf" }],
    institution: "Código Facilito",
    status: "Completado",
    date: "Nov 2026",
  },
  {
    courses: [{ name: "Diplomatura en Inteligencia Artificial Aplicada a Entornos Digitales de Gestión" }],
    institution: "Universidad de Buenos Aires · Facultad de Ciencias Económicas · Cursada en el CUCH, Chivilcoy",
    status: "Completado",
    date: "Abr 2026 — Oct 2026 · Aprobada con 9",
  },
  {
    courses: [
      { name: "Diseño UX/UI", href: "/certificados/coderhouse-diseno-ux-ui.pdf" },
      { name: "Diseño UX/UI Avanzado", href: "/certificados/coderhouse-ux-ui-avanzado.pdf" },
      { name: "UX Research", href: "/certificados/coderhouse-ux-research.pdf" },
      { name: "UI", href: "/certificados/coderhouse-ui.png" },
      { name: "Prototipado con Figma", href: "/certificados/coderhouse-prototipado.pdf" },
      { name: "Product Manager", href: "/certificados/coderhouse-product-manager.pdf" },
    ],
    institution: "Coderhouse",
    status: "Completado",
    date: "2024 — 2026",
  },
  {
    courses: [
      { name: "Introducción a la IA", href: "/certificados/talento-tech-introduccion-a-la-ia.pdf" },
      { name: "Diseño UI", href: "/certificados/talento-tech-diseno-ui.pdf" },
    ],
    institution: "Talento Tech",
    status: "Completado",
    date: "2025",
  },
  {
    courses: [{ name: "Introducción al Desarrollo Web" }],
    institution: "Desafío Latam",
    status: "Completado",
    date: "2024",
  },
];

const COLUMNS = [
  [{ title: "Completado", items: COMPLETED }],
  [{ title: "En curso", items: UPCOMING }],
];

function CourseTitle({ courses }: { courses: EduCourse[] }) {
  return (
    <h4>
      {courses.map((course, index) => (
        <span key={course.name}>
          {index > 0 && <span className="home-course-separator" aria-hidden="true"> | </span>}
          {course.href ? (
            <a className="home-course-link" href={course.href} target="_blank" rel="noopener noreferrer">
              {course.name}
              <span className="home-course-arrow" aria-hidden="true"> ↗</span>
              <span className="sr-only"> (ver certificado, se abre en otra pestaña)</span>
            </a>
          ) : (
            course.name
          )}
        </span>
      ))}
    </h4>
  );
}

export default function Education() {
  return (
    <section id="educacion" className="home-section home-container home-education" aria-labelledby="education-heading">
      <div className="home-section-heading"><p className="home-kicker">06 / Formación</p><h2 id="education-heading">Una práctica en construcción.</h2></div>
      <div className="home-education-grid">
        {COLUMNS.map((column, index) => (
          <div key={index}>
            {column.map(group => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                {group.items.map(item => (
                  <article key={item.courses.map(course => course.name).join("|")}>
                    <div><CourseTitle courses={item.courses} /><span className="home-status">{item.status}</span></div>
                    <p>{item.institution}</p>
                    <p className="home-education-date">{item.date}</p>
                  </article>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
