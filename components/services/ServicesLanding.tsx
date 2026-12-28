import { HeroSection } from "@/components/Hero";
import ContactAlternatives from "@/components/services/ContactAlternatives";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import ServiceRow from "@/components/services/ServiceRow";
import ModeCard from "@/components/services/ModeCard";
import CommercialContact from "@/components/services/CommercialContact";
import ProjectCard from "@/components/ProjectCard";
import CursorChip from "@/components/CursorChip";
const SERVICE_GROUPS = [
  { title: "Negocios que venden productos", lead: "Kiosco, almacén, gastronomía o ropa: para vender online y tener tu negocio bajo control.", items: [
    { name: "Web con pedidos conectada al sistema", text: "Diseño propio, catálogo, carrito y pedido por WhatsApp. Tus productos se cargan desde el sistema: altas, bajas, precios y el stock que se descuenta con cada venta.", project: "Web con pedidos o sistema de gestión" },
    { name: "Sistema de gestión", text: "Caja, stock, pedidos y facturación en un solo lugar, con planes mensuales Básico, Intermedio, Premium y Emprende. Próximamente, con una semana de prueba gratis.", project: "Web con pedidos o sistema de gestión" },
  ] },
  { title: "Profesionales, estudios y marcas personales", lead: "Para que te encuentren, entiendan qué hacés y te consulten.", items: [
    { name: "Landing profesional", text: "Una página con una acción principal: consultar, reservar o contactarte.", project: "Landing, sitio o portfolio" },
    { name: "Sitio institucional", text: "Varias secciones para explicar quién sos, qué hacés y cómo trabajás.", project: "Landing, sitio o portfolio" },
    { name: "Portfolio personal", text: "Para profesionales y creativos que buscan trabajo o clientes.", project: "Landing, sitio o portfolio" },
  ] },
  { title: "Si ya tenés una web: mantenimiento mensual", lead: "Para que tu web siga andando y segura, sin que te tengas que acordar.", items: [
    { name: "Planes Cuidado, Activo y Prioritario", text: "Actualizaciones de seguridad, copias de seguridad, control mensual y cambios chicos incluidos según el plan.", project: "Mantenimiento de mi web" },
    { name: "A demanda", text: "Sin abono: me pedís cambios cuando los necesitás y pagás solo esos.", project: "Mantenimiento de mi web" },
  ] },
  { title: "Empresas y equipos de producto", lead: "Para definir una pantalla, un flujo o un producto digital antes de construirlo.", items: [
    { name: "Diseño UX/UI", text: "Investigación, flujos, pantallas y prototipo, con la profundidad que elijas.", project: "Diseño UX/UI y sistema de diseño" },
    { name: "Sistema de diseño", text: "Tokens, componentes y reglas de uso para que tu producto se mantenga coherente cuando crece.", project: "Diseño UX/UI y sistema de diseño" },
    { name: "Automatizaciones y paneles con IA", text: "Paneles que buscan y ordenan la información, y te dejan solo aprobar.", project: "Automatización o panel a medida" },
  ] },
];
const STEPS = [
  { title: "Entender", text: "Me contás tu actividad y qué necesitás resolver. Revisamos el punto de partida y el material que tenés.", stages: "Consulta" },
  { title: "Definir", text: "Acordamos objetivos, alcance, plazos y precio por escrito antes de empezar.", stages: "Definición · Propuesta" },
  { title: "Diseñar y construir", text: "Estructura, diseño responsive e implementación, con revisiones dentro del alcance acordado.", stages: "Diseño · Desarrollo" },
  { title: "Entregar", text: "Controles finales, publicación, accesos y el soporte inicial acordado.", stages: "Revisión · Publicación" },
];
const MODES = [
  { title: "Esencial", tag: "Ir directo", suggested: "Suele alcanzar para una landing o un cambio puntual", rows: [
    ["Cuándo conviene", "Ya sabés qué necesitás y el trabajo es acotado: una landing, una web simple o un ajuste sobre algo que ya tenés."],
    ["Qué hacemos", "Definimos juntos el contenido y el alcance, y lo diseño y lo construyo con eso."],
    ["Qué recibís", "El trabajo terminado y publicado, dentro del alcance acordado."],
    ["Qué queda afuera", "La investigación previa con tus clientes y las pruebas con personas."],
  ] },
  { title: "Estándar", tag: "Confirmar antes de diseñar", suggested: "Lo más común para una web con pedidos o un sitio profesional", rows: [
    ["Cuándo conviene", "No tenés claro qué mostrar primero, cómo tienen que pedir tus clientes o a quién le hablás."],
    ["Qué hacemos", "Lo del Esencial, más una etapa previa para entender a tus clientes y cómo trabaja tu negocio antes de diseñar."],
    ["Qué recibís", "Una web o un sitio terminado, con decisiones apoyadas en lo que aprendimos."],
    ["Qué queda afuera", "Un sistema a medida o un producto digital completo."],
  ] },
  { title: "Completo", tag: "Sistemas y productos", suggested: "Para un sistema, un producto digital o un sitio grande", rows: [
    ["Cuándo conviene", "Un sistema para tu negocio, un producto digital o un sitio con muchas secciones, donde equivocarse sale caro."],
    ["Qué hacemos", "Recorremos el proceso entero: investigación, flujos, diseño, desarrollo, pruebas y puesta en marcha."],
    ["Qué recibís", "El producto completo, con la estructura y las reglas pensadas de punta a punta."],
    ["Qué queda afuera", "Lo que no está en el alcance firmado; los cambios se acuerdan aparte."],
  ] },
];
const PRICE_GROUPS = [
  { title: "Sistema de gestión", badge: "Próximamente", lead: "Pagás por mes y elegís el plan según tu negocio. Vas a poder probarlo una semana gratis.", rows: [
    { name: "Emprende", text: "Para emprendimientos que venden por pedido.", price: "$18.000/mes" },
    { name: "Básico", text: "Caja y factura electrónica.", price: "$28.000/mes" },
    { name: "Intermedio", text: "Básico más gastos, fiado y proveedores.", price: "$39.000/mes" },
    { name: "Premium", text: "Intermedio más tienda online y encargos.", price: "$55.000/mes" },
  ], foot: "Alta: $0 si lo configurás vos, o $50.000 si te lo dejo andando y te enseño a usarlo." },
  { title: "Web con pedidos", badge: "Con el sistema", lead: "Tu catálogo online conectado al sistema: los productos, precios y stock se actualizan solos.", rows: [
    { name: "Simple", text: "Hasta 40 productos, carrito y pedido por WhatsApp.", price: "$290.000" },
    { name: "Media", text: "De 41 a 300 productos, con categorías y filtros.", price: "$495.000" },
    { name: "Compleja", text: "Más de 300 productos o reglas especiales.", price: "$750.000" },
  ], foot: "Es un pago único de alta, más el plan mensual del sistema que elijas." },
  { title: "Mantenimiento de tu web", lead: "Para que tu web siga andando y segura, sin que te tengas que acordar.", rows: [
    { name: "Cuidado", text: "Seguridad, copias, control mensual y 1 cambio chico.", price: "$25.000/mes" },
    { name: "Activo", text: "Cuidado más hasta 4 cambios chicos y respuesta en 48 h hábiles.", price: "$45.000/mes" },
    { name: "Prioritario", text: "Hasta 10 cambios, una mejora por mes y respuesta en 24 h hábiles.", price: "$80.000/mes" },
    { name: "A demanda", text: "Sin abono: pagás solo los cambios que pedís.", price: "Por cambio" },
  ], foot: "Un cambio chico es un texto, una foto, un precio, un horario o un dato de contacto." },
];
const INCLUDED = [
  "Qué páginas, secciones y funciones incluye el trabajo.",
  "Qué aporta cada parte: textos, imágenes, identidad y accesos.",
  "Plazos, instancias de revisión y controles previos a publicar.",
  "Anticipo, etapas y medios de pago.",
  "Soporte inicial y costos externos (suscripciones, dominios y herramientas), que paga el cliente aparte.",
];
const FAQ = [
  { q: "¿Cuánto cuesta y cómo se paga?", a: "El sistema, la web con pedidos y el mantenimiento tienen precio fijo: están en la sección Precios. Las webs a medida y el diseño se cotizan con una propuesta por escrito que indica el precio, el anticipo, las etapas y los medios de pago antes de empezar." },
  { q: "¿Cuánto tarda y cuántas revisiones incluye?", a: "Depende del alcance, los materiales y los tiempos de feedback. La estimación y las instancias de revisión se detallan en la propuesta. Los cambios nuevos se evalúan por separado." },
  { q: "¿Qué necesito tener para comenzar?", a: "Una explicación de tu actividad, qué necesitás resolver y el material disponible: textos, imágenes, identidad, web o referencias. Si faltan elementos, los identificamos antes de cerrar la propuesta." },
  { q: "¿Y si todavía no tengo textos o imágenes definitivas?", a: "Podemos evaluar el proyecto con lo que tengas. La propuesta deja claro qué contenido necesitás aportar, qué trabajo puedo incluir y qué falta resolver antes de diseñar o publicar." },
  { q: "¿El dominio y el hosting están incluidos?", a: "Se definen en cada propuesta. Si no los tenés, puedo orientarte y contemplar su configuración. Las suscripciones y servicios de terceros se identifican por separado." },
  { q: "¿Podés trabajar sobre una web o un diseño existente?", a: "Sí, después de revisar su estado, los materiales disponibles y las condiciones técnicas. Así definimos qué puede conservarse, qué se adapta y qué necesita rehacerse." },
  { q: "¿Quién cuida mi web después?", a: "La entrega incluye el soporte inicial acordado. Después podés sumar un plan de mantenimiento mensual: actualizaciones, copias de seguridad y cambios chicos incluidos." },
];
export default function ServicesLanding(){ return <main id="contenido-principal" tabIndex={-1}><HeroSection
  kicker="Iván Andrade · Webs y sistemas para negocios"
  words={[{ text: "Webs" }, { text: "que" }, { text: "explican", br: true }, { text: "lo" }, { text: "que" }, { text: "hacés.", em: true }]}
  intro={<>Diseño y construyo webs para negocios y profesionales, y el sistema para que vendas con tu stock al día.<br />Diseño propio, hecho en Chivilcoy, con soporte después.</>}
  actions={<a className="home-button home-button-primary" href="#contacto">Contame sobre tu proyecto <ArrowUpRight size={18} aria-hidden /></a>}
  caption={<><span>Iván Andrade</span><span>Diseño e implementación web</span></>}
  bentoLabel="Primera consulta y áreas de trabajo"
  bento={<>
    <article className="bento-tile bento-status">
      <span className="home-kicker">Trabajo real · Publicado</span>
      <p className="bento-big">Gaara ya toma pedidos con su web</p>
      <p className="bento-sub">Pizzetas y panes de Chivilcoy, con productos y precios cargados desde mi sistema. <a href="/servicios-web/proyectos/gaara" className="home-text-link">Ver el caso <ArrowUpRight size={16} aria-hidden /></a></p>
    </article>
    <article className="bento-tile bento-pillars">
      <span className="home-kicker">Qué diseño y construyo</span>
      <ul>
        <li><b>Webs para tu marca</b><span>Landings, sitios institucionales y portfolios.</span></li>
        <li><b>Web y sistema para tu negocio</b><span>Pedidos online con tus productos y tu stock al día.</span></li>
        <li><b>Mantenimiento de tu web</b><span>Seguridad, copias y cambios chicos cada mes.</span></li>
      </ul>
    </article>
    <article className="bento-tile bento-scope">
      <p className="bento-big">Todo por escrito antes de empezar</p>
      <p className="bento-sub">Qué incluye, cuánto sale y cuándo está listo. Funciona en celular y computadora. <a href="#proceso" className="home-text-link">Ver cómo trabajo <ArrowDown size={16} aria-hidden /></a></p>
    </article>
  </>}
/>
<section id="servicios" className="sw-wrap sw-section" aria-labelledby="services-title"><div className="sw-head"><span className="sw-eyebrow">Servicios</span><h2 id="services-title">¿Qué tipo de negocio tenés?</h2><p>Elegí el grupo que se parece a tu caso y contame qué necesitás.</p></div>
<div className="sw-cards">{SERVICE_GROUPS.map(group => <article className="sw-card" key={group.title}><h3>{group.title}</h3><p className="sw-card-lead">{group.lead}</p><div className="sw-rows">{group.items.map(item => <ServiceRow key={item.name} name={item.name} text={item.text} project={item.project} />)}</div></article>)}</div>
<p className="sw-aside">Si ya tenés una web o un diseño, lo revisamos y vemos qué conservar. Las tiendas en Tiendanube, Shopify o WooCommerce también se pueden evaluar.</p></section>
<section id="trabajos" className="sw-wrap sw-section" aria-labelledby="work-title"><div className="sw-head" id="proyectos"><span className="sw-eyebrow">Trabajos</span><h2 id="work-title">Trabajos reales y proyectos propios.</h2><p>Cada caso indica su contexto y su atribución.</p></div>
<div className="sw-work"><ProjectCard context="services" compact href="/servicios-web/proyectos/gaara" ctaLabel="Ver proyecto" chipLabel="Ver proyecto" project={{ id: "gaara", index: "", category: "Web con pedidos", nature: "Trabajo real · Publicado", title: "Gaara", tags: [], longDesc: "Web de pedidos para un emprendimiento de pizzetas de Chivilcoy, conectada a mi sistema de gestión.", role: "Diseño y desarrollo", images: { image: "/projects/propios/gaara-card-1200.webp", treatment: "device" } }} /><ProjectCard context="services" compact href="/servicios-web/proyectos/nodo" ctaLabel="Ver proyecto" chipLabel="Ver proyecto" project={{ id: "nodo", index: "", category: "Diseño e implementación web", nature: "Proyecto conceptual personal", title: "NODO", tags: [], longDesc: "Trabajé la estrategia, la identidad visual, el diseño responsive, la implementación y la publicación de un sitio para un estudio de arquitectura conceptual.", role: "No representa un cliente ni resultados comerciales.", images: { image: "/projects/devices/nodo-card-sistema-1200.webp", treatment: "device" } }} /><ProjectCard context="services" compact href="/servicios-web/proyectos/fellowship" ctaLabel="Ver proyecto" chipLabel="Ver proyecto" project={{ id: "fellowship", index: "", category: "Diseño web responsive", nature: "Trabajo real colaborativo · No Country", title: "Fellowship · UI Empresas", tags: [], longDesc: "Diseñé la experiencia responsive y preparé la entrega para el equipo de desarrollo de No Country.", role: "Diseño y entrega para desarrollo · No Country", images: { image: "/projects/devices/fellowship-card-1200.webp", treatment: "device" } }} /></div><CursorChip label="Ver proyecto" /></section>
<section id="proceso" className="sw-band" aria-labelledby="process-title"><div className="sw-wrap sw-section"><div className="sw-head"><span className="sw-eyebrow">Cómo trabajo</span><h2 id="process-title">Primero lo definimos. Después lo construimos.</h2><p>Un recorrido simple, de la primera conversación a la publicación. Se adapta a lo que ya tengas: contenido, identidad, diseño o una web existente.</p></div>
<ol className="sw-steps">{STEPS.map((step, index) => <li key={step.title}><span className="sw-step">0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p><span className="sw-step-stages">{step.stages}</span></li>)}</ol>
<div className="sw-modes-block"><h3>Tres formas de trabajar, según lo que necesite tu proyecto</h3><p className="sw-modes-intro">Sirven para cualquiera de los servicios de arriba: cambian cuánto investigamos antes de diseñar, no la calidad del trabajo. En la primera conversación te digo cuál te recomiendo y por qué. El mantenimiento mensual va aparte, con su propio plan.</p><div className="sw-modes">{MODES.map(mode => <ModeCard key={mode.title} mode={mode} />)}</div><p className="sw-note">Si elegís menos de lo que tu proyecto pide, lo dejamos por escrito: qué se omite y qué implica. Así decidís con toda la información.</p><a className="sw-modes-cta" href="#contacto">Contame tu proyecto y te digo cuál conviene</a></div></div></section>
<section id="precio" className="sw-wrap sw-section" aria-labelledby="price-title"><div className="sw-head"><span className="sw-eyebrow">Precios</span><h2 id="price-title">Precios claros desde el principio.</h2><p>Lo que tiene precio fijo está acá. Las webs a medida y el diseño se cotizan según lo que necesitás, siempre por escrito antes de empezar.</p></div>
<div className="sw-prices">{PRICE_GROUPS.map(group => <article className="sw-price-card" key={group.title}><div className="sw-price-top"><h3>{group.title}</h3>{group.badge && <span className="sw-price-badge">{group.badge}</span>}</div><p className="sw-price-lead">{group.lead}</p><ul className="sw-price-list">{group.rows.map(row => <li key={row.name}><span><strong>{row.name}</strong><small>{row.text}</small></span><b>{row.price}</b></li>)}</ul>{group.foot && <p className="sw-price-foot">{group.foot}</p>}</article>)}</div>
<div className="sw-price"><div className="sw-head"><h3>Webs a medida y diseño: propuesta por escrito</h3><p>Landing, sitio institucional, portfolio, diseño UX/UI y automatizaciones se cotizan en pesos, con validez de 15 días. La propuesta indica:</p></div><ul className="sw-checks">{INCLUDED.map(text => <li key={text}><Check size={18} aria-hidden />{text}</li>)}</ul></div>
<p className="sw-note sw-exclusions-note">Precios en pesos argentinos. Los abonos mensuales se actualizan cada 3 meses (enero, abril, julio y octubre) según la inflación del INDEC. Los primeros 5 clientes tienen un descuento de lanzamiento.</p>
<p className="sw-note sw-exclusions-note"><strong>Fuera del alcance inicial, salvo cotización específica:</strong> branding completo, fotografías, redacción extensa, backend personalizado, cuentas de usuario, pagos online, logística, integraciones complejas, campañas y SEO mensual.</p></section>
<section id="preguntas" className="sw-wrap sw-section sw-faq-layout" aria-labelledby="faq-title"><div className="sw-head"><span className="sw-eyebrow">Preguntas frecuentes</span><h2 id="faq-title">Antes de dar el primer paso.</h2></div><div className="sw-faq-list">{FAQ.map(item => <details className="sw-disclosure" key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div></section>

<section id="contacto" className="sw-wrap sw-section sw-contact" aria-labelledby="contact-title"><div className="sw-contact-copy"><span className="sw-eyebrow">Primera consulta</span><h2 id="contact-title">Contame sobre tu proyecto.</h2><p>Con tres datos ya puedo orientarte: quién sos, qué necesitás y cómo contactarte.</p><div className="sw-next"><p>Revisaré tu necesidad y el material disponible para proponerte un siguiente paso.</p></div><ContactAlternatives /></div><CommercialContact /></section></main>; }