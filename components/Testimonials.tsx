"use client";

import { useRef, useState, type PointerEvent } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, Quote } from "lucide-react";

function LinkedinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const TESTIMONIALS = [
  {
    paragraphs: [
      "Tuve la oportunidad de participar en una simulación laboral junto a Iván Andrade, quien se desempeñó como UX/UI Designer del equipo.",
      "Es una de las personas más comprometidas que conocí, tanto con su trabajo como con el proyecto y el equipo. Su diseño no solo cumplió con los objetivos, sino que destacó por su calidad, creatividad y enfoque en la mejora continua.",
      "Además de sus capacidades técnicas, sus habilidades blandas sobresalen: tiene una comunicación clara, una excelente predisposición, iniciativa constante y una actitud siempre colaborativa.",
      "Verdaderamente alguien a quien tener en cuenta para sumar a su equipo.",
    ],
    excerpt: "Es una de las personas más comprometidas que conocí, tanto con su trabajo como con el proyecto y el equipo.",
    name: "Alejandro Tomás Perren",
    role: "Desarrollador de Software · No Country · 2025",
    linkedin: "https://www.linkedin.com/in/ivan-andrade-uxui/details/recommendations/",
  },
  {
    paragraphs: [
      '"Tuve la oportunidad de trabajar junto a Ivan en distintos proyectos y siempre destacó por su creatividad, compromiso y profesionalismo en el área de UX/UI. Tiene una gran capacidad para transformar ideas en diseños modernos, intuitivos y funcionales, logrando una excelente experiencia para el usuario.',
      'Además de su talento como diseñador, es una persona muy predispuesta al trabajo en equipo y mantiene una comunicación clara y constante con el área de desarrollo, lo que hace que el trabajo conjunto sea mucho más eficiente y fluido. Sin dudas, recomiendo a Ivan para cualquier proyecto relacionado con diseño UX/UI y desarrollo de productos digitales."',
    ],
    excerpt: "Tiene una gran capacidad para transformar ideas en diseños modernos, intuitivos y funcionales, logrando una excelente experiencia para el usuario.",
    name: "Matias Barisone",
    role: "Desarrollador Frontend · No Country · 2026",
    linkedin: "https://www.linkedin.com/in/ivan-andrade-uxui/details/recommendations/",
  },
  {
    paragraphs: [
      '“Iván participó en el No Country Fellowship como diseñador UX/UI en un contexto exigente: trabajar sobre un producto real con branding definido, mobile-first, y aprendiendo el modelo de negocio en paralelo.',
      'Lo que más valoro de su paso por el programa es su disposición a iterar. Cada semana los wireframes mejoraron, la documentación ganó coherencia y la integración con el equipo de desarrollo avanzó notablemente, algo que no es fácil de lograr cuando diseño y desarrollo trabajan en paralelo sobre el mismo producto.',
      'Tiene buena sensibilidad para los layouts y para adaptar estilos de diseño rápidamente. Su próximo paso es profundizar en la atención al detalle y en pensar en opcionalidades cuando falta información, dos habilidades que se desarrollan con práctica y que van a hacer la diferencia en su carrera.',
      'Iván tiene potencial real en UX/UI. Con más tiempo y continuidad, estoy seguro de que habría entregado trabajo muy sólido.”',
    ],
    excerpt: "Lo que más valoro de su paso por el programa es su disposición a iterar.",
    name: "Leandro Buzeta",
    role: "CEO · No Country",
    linkedin: "https://www.linkedin.com/in/ivan-andrade-uxui/details/recommendations/",
    linkedinLabel: "Ver recomendaciones en LinkedIn",
    authorUrl: "https://www.linkedin.com/in/leandrobuzeta/",
    orgUrl: "https://www.linkedin.com/company/nocountrytalent/home/",
  },
];

/**
 * Recomendaciones en pila: una tarjeta al frente y las otras dos asomando detrás, con profundidad.
 * Al avanzar, la de atrás sube al frente y la actual pasa al fondo. Cada tarjeta muestra una frase
 * textual de la recomendación y el texto completo se despliega dentro de la misma tarjeta.
 * Flechas, números, teclado (← →) y deslizar en pantallas táctiles. Con movimiento reducido, sin giro.
 */
export default function Testimonials() {
  const n = TESTIMONIALS.length;
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const startX = useRef<number | null>(null);
  const go = (to: number) => { setActive(((to % n) + n) % n); setOpen(false); };
  const onDown = (e: PointerEvent<HTMLDivElement>) => { if (e.pointerType !== "mouse") startX.current = e.clientX; };
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current; startX.current = null;
    if (Math.abs(dx) > 48) go(active + (dx < 0 ? 1 : -1));
  };

  return (
    <section className="home-section home-container home-testimonials" aria-labelledby="testimonials-heading">
      <div className="home-section-heading"><p className="home-kicker">02 / Recomendaciones</p><h2 id="testimonials-heading">Diseñar también es colaborar.</h2><p>Testimonios de personas con las que trabajé. Conservados con su atribución y contexto.</p></div>
      <div role="region" aria-roledescription="carousel" aria-label="Recomendaciones del equipo" tabIndex={0} className="tq"
        onKeyDown={event => { if (event.key === "ArrowLeft") { event.preventDefault(); go(active - 1); } if (event.key === "ArrowRight") { event.preventDefault(); go(active + 1); } }}>
        <div className="tq-deck" onPointerDown={onDown} onPointerUp={onUp} onPointerCancel={() => { startX.current = null; }}>
          {TESTIMONIALS.map((item, index) => {
            const rel = (index - active + n) % n;
            const pos = rel === 0 ? "front" : rel === 1 ? "next" : "prev";
            const isFront = pos === "front";
            return (
              <article key={item.name} className="tq-card" data-pos={pos} aria-hidden={!isFront} inert={!isFront}
                aria-roledescription="recomendación" aria-label={`${index + 1} de ${n}: ${item.name}`}>
                <Quote size={26} aria-hidden className="tq-icon" />
                <blockquote className="tq-excerpt"><p>{item.excerpt}</p></blockquote>
                <div className="tq-full" data-open={isFront && open ? "" : undefined} id={`tq-full-${index}`}>
                  <div>{item.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}</div>
                </div>
                <button type="button" className="tq-toggle" aria-expanded={isFront && open} aria-controls={`tq-full-${index}`} onClick={() => setOpen(v => !v)}>
                  {isFront && open ? "Ocultar recomendación completa" : "Leer recomendación completa"}<ChevronDown size={16} aria-hidden />
                </button>
                <footer className="tq-author">
                  <div>{item.authorUrl ? <a href={item.authorUrl} target="_blank" rel="noopener noreferrer">{item.name} ↗</a> : <strong>{item.name}</strong>}<p>{item.orgUrl ? <a href={item.orgUrl} target="_blank" rel="noopener noreferrer">{item.role}</a> : item.role}</p></div>
                  <a href={item.linkedin} target="_blank" rel="noopener noreferrer" className="home-text-link"><LinkedinIcon />{item.linkedinLabel ?? "Ver en LinkedIn"}</a>
                </footer>
              </article>
            );
          })}
          {TESTIMONIALS.map((item, index) => {
            const rel = (index - active + n) % n;
            if (rel === 0) return null;
            return <button key={`peek-${item.name}`} type="button" className="tq-peek" data-pos={rel === 1 ? "next" : "prev"} onClick={() => go(index)} aria-label={`Traer al frente la recomendación de ${item.name}`} />;
          })}
        </div>
        <div className="tq-controls">
          <div role="group" aria-label="Seleccionar recomendación" className="tq-steps">
            {TESTIMONIALS.map((item, i) => (
              <button key={item.name} type="button" aria-label={`Mostrar recomendación de ${item.name}`} aria-pressed={active === i} onClick={() => go(i)}>
                <span className="tq-step-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="tq-step-bar" aria-hidden />
              </button>
            ))}
          </div>
          <div className="tq-arrows">
            <button type="button" className="tq-arrow" onClick={() => go(active - 1)} aria-label="Recomendación anterior"><ChevronLeft size={20} aria-hidden /></button>
            <button type="button" className="tq-arrow" onClick={() => go(active + 1)} aria-label="Siguiente recomendación"><ChevronRight size={20} aria-hidden /></button>
          </div>
        </div>
        <p className="sr-only" aria-live="polite">Recomendación {active + 1} de {n}: {TESTIMONIALS[active].name}</p>
      </div>
    </section>
  );
}
