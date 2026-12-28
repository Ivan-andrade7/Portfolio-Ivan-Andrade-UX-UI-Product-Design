import Link from "next/link";
import { ArrowRight } from "lucide-react";

const BUILT = [
  { href: "/proyectos/gaara", name: "Gaara", note: "Web de pedidos publicada, conectada a mi sistema" },
  { href: "/proyectos/sistema-gestion", name: "Sistema de gestión comercial", note: "Para kioscos, almacenes y negocios chicos" },
  { href: "/proyectos/freelancer-crm", name: "Freelancer CRM", note: "Trabajo final de la Diplomatura en IA (UBA)" },
  { href: "/proyectos/panel-decisiones", name: "Panel de decisiones", note: "Busca oportunidades y publica solo lo que apruebo" },
];

const VALUES = [
  { title: "Entender antes de resolver", text: "Investigo el contexto, las tareas y las restricciones antes de proponer una pantalla." },
  { title: "Pensar en sistemas", text: "Diseño flujos, componentes y estados conectados, con documentación clara." },
  { title: "Diseñar cerca de la ejecución", text: "Del Figma a la web: construyo con IA, colaboro con desarrollo y reviso lo que se publica." },
];

export default function About() {
  return (
    <section id="sobre-mi" className="home-section home-container" aria-labelledby="about-heading">
      <div className="home-about-layout">
        <div className="home-section-heading"><p className="home-kicker">03 / Sobre mí</p><h2 id="about-heading">Una mirada de diseño.<br /><em>Distintos contextos.</em></h2></div>
        <div className="home-about-copy">
          <p>Soy Iván, Product Designer (UX/UI) y trabajo con IA aplicada al diseño y al producto. Busco sumarme a un equipo, full-time o part-time, para trabajar en productos, servicios y plataformas de distintos sectores.</p>
          <p>Mis casos de diseño incluyen SaaS B2B, fintech, CRM y sistemas de componentes. Me interesa entender el problema, ordenar la información y diseñar interfaces claras.</p>
          <p>Lo que me diferencia es que no me quedo en el diseño: con IA (Claude y Claude Code) llevo mis ideas a productos que funcionan, y armo automatizaciones con n8n. Hoy tengo en marcha:</p>
          <ul className="home-about-built" aria-label="Productos que diseñé y construí">
            {BUILT.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>
                  <span><strong>{item.name}</strong><small>{item.note}</small></span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <a href="#experiencia" className="home-text-link">Conocer mi recorrido</a>
        </div>
      </div>
      <ol className="home-values" aria-label="Cómo pienso el diseño">
        {VALUES.map((value, i) => (
          <li key={value.title}><span className="home-kicker">{String(i + 1).padStart(2, "0")}</span><h3>{value.title}</h3><p>{value.text}</p></li>
        ))}
      </ol>
    </section>
  );
}
