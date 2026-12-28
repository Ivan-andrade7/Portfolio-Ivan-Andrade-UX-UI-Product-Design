import { HeroSection } from "@/components/Hero";
import ContactAlternatives from "@/components/services/ContactAlternatives";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import ServiceRow from "@/components/services/ServiceRow";
import CommercialContact from "@/components/services/CommercialContact";
import ProjectCard from "@/components/ProjectCard";
import CursorChip from "@/components/CursorChip";
const SERVICE_GROUPS = [
  { title: "Negocios que venden productos", lead: "Kiosco, almacén, gastronomía o ropa: para vender online, con o sin un sistema para tu caja y tu stock.", items: [
    { name: "Tienda con pedidos por WhatsApp", text: "Tu catálogo online con carrito: el cliente elige y te llega el pedido armado por WhatsApp. Yo cargo tus productos al armarla y los cambios después los hago con el mantenimiento.", project: "Tienda, web con pedidos o sistema de gestión" },
    { name: "Web con pedidos conectada al sistema", text: "Diseño propio, catálogo, carrito y pedido por WhatsApp. Tus productos se cargan desde el sistema: altas, bajas, precios y el stock que se descuenta con cada venta.", project: "Tienda, web con pedidos o sistema de gestión" },
    { name: "Sistema de gestión", text: "Un programa para tu negocio: cobrás, facturás, ves cuánto vendiste y qué te falta reponer. Planes mensuales; próximamente, con una semana de prueba gratis.", project: "Tienda, web con pedidos o sistema de gestión" },
  ] },
  { title: "Profesionales, estudios y marcas personales", lead: "Para que te encuentren, entiendan qué hacés y te consulten.", items: [
    { name: "Página única (landing)", text: "Una sola página que explica lo que hacés y lleva a que te consulten, te reserven o te escriban.", project: "Landing, sitio o portfolio" },
    { name: "Sitio con varias secciones", text: "Quién sos, qué ofrecés, cómo trabajás y contacto, cada cosa en su lugar.", project: "Landing, sitio o portfolio" },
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
const PROBLEMS = [
  { pain: "Te preguntan precios por WhatsApp todo el día", fix: "Una web con tu catálogo: el cliente elige y te llega el pedido armado por WhatsApp.", service: "Tienda con pedidos" },
  { pain: "No sabés bien cuánto vendiste ni qué te falta reponer", fix: "Un sistema para la caja y el stock, que usás desde la compu o el celular.", service: "Sistema de gestión" },
  { pain: "Te buscan y no encuentran nada claro de tu negocio", fix: "Una página que explica qué hacés y hace que te consulten.", service: "Página o sitio web" },
  { pain: "Tenés una web, pero nadie la actualiza", fix: "La mantengo segura y al día, con cambios chicos todos los meses.", service: "Mantenimiento" },
];
const STEPS = [
  { title: "Charlamos", text: "Me contás de tu negocio y qué te gustaría resolver. Vemos qué tenés: fotos, textos, logo o una web vieja.", stages: "Sin costo" },
  { title: "Te paso la propuesta", text: "Te digo por escrito qué incluye, cuánto sale y cuándo está listo. Empezamos solo si estás de acuerdo.", stages: "Por escrito" },
  { title: "Lo diseño y lo armo", text: "Te muestro avances y lo ajustamos con tus comentarios. Se ve bien en celular y en computadora.", stages: "Con tus comentarios" },
  { title: "Lo publico y te enseño", text: "Reviso que todo funcione, lo pongo en línea y te enseño a usarlo. Te acompaño los primeros días.", stages: "Listo para usar" },
];
const DEPTHS = [
  { title: "Esencial", tag: "Vamos directo", text: "Ya sabés qué necesitás. Definimos el contenido juntos y lo diseño y construyo con eso.", forWhat: "Para una landing o un cambio puntual" },
  { title: "Estándar", tag: "Primero entendemos a tus clientes", text: "Antes de diseñar, vemos cómo trabaja tu negocio y cómo te compran o te consultan.", forWhat: "Lo más común para una web con pedidos o un sitio" },
  { title: "Completo", tag: "De punta a punta", text: "Investigación, flujos, diseño, desarrollo, pruebas y puesta en marcha.", forWhat: "Para un sistema o un producto digital" },
];
const PRICE_GROUPS = [
  { title: "Tienda con pedidos por WhatsApp", badge: "Sin sistema", lead: "Tu catálogo online con carrito y pedido por WhatsApp. Yo cargo tus productos al armarla.", rows: [
    { name: "Simple", text: "Hasta 40 productos, carrito y pedido por WhatsApp.", price: "$190.000" },
    { name: "Media", text: "De 41 a 150 productos, con categorías y filtros.", price: "$320.000" },
  ], foot: "Es un pago único. Para cambiar precios o productos después, usás el mantenimiento o me pedís el cambio. Si más adelante querés el sistema, conectamos tu tienda." },
  { title: "Web con pedidos", badge: "Con el sistema", lead: "Tu catálogo online conectado al sistema: los productos, precios y stock se actualizan solos.", rows: [
    { name: "Simple", text: "Hasta 40 productos, carrito y pedido por WhatsApp.", price: "$290.000" },
    { name: "Media", text: "De 41 a 300 productos, con categorías y filtros.", price: "$495.000" },
    { name: "Compleja", text: "Más de 300 productos, o productos con opciones: talles, colores o zonas de envío.", price: "Desde $750.000" },
  ], foot: "Es un pago único: diseño y construyo tu web, la conecto al sistema y te dejo todo andando. Después pagás solo el plan mensual del sistema." },
  { title: "Sistema de gestión", badge: "Próximamente", lead: "Pagás por mes y elegís el plan según tu negocio. Vas a poder probarlo una semana gratis.", rows: [
    { name: "Emprende", text: "Para emprendimientos que venden por pedido.", price: "$18.000/mes" },
    { name: "Básico", text: "Caja y factura electrónica.", price: "$28.000/mes" },
    { name: "Intermedio", text: "Básico más gastos, fiado y proveedores.", price: "$39.000/mes" },
    { name: "Premium", text: "Intermedio más tienda online y encargos.", price: "$55.000/mes" },
  ], foot: "Alta: $0 si lo configurás vos, o $50.000 si te lo dejo andando y te enseño a usarlo." },
  { title: "Mantenimiento de tu web", lead: "Para que tu web siga andando y segura, sin que te tengas que acordar.", rows: [
    { name: "Cuidado", text: "Seguridad, copias, control mensual y 1 cambio chico.", price: "$25.000/mes" },
    { name: "Activo", text: "Cuidado más hasta 4 cambios chicos y respuesta en 48 h hábiles.", price: "$45.000/mes" },
    { name: "Prioritario", text: "Hasta 10 cambios, una mejora por mes y respuesta en 24 h hábiles.", price: "$80.000/mes" },
    { name: "A demanda", text: "Sin abono: pagás solo los cambios que pedís.", price: "Por cambio" },
  ], foot: "Un cambio chico es un texto, una foto, un precio, un horario o un dato de contacto." },
];
const FAQ = [
  { q: "¿Cuánto cuesta y cómo se paga?", a: "La tienda, la web con pedidos, el sistema y el mantenimiento tienen precio fijo: están en la sección Precios. Las webs a medida y el diseño se cotizan según lo que necesitás, con una propuesta por escrito antes de empezar." },
  { q: "¿Necesito el sistema para tener una tienda online?", a: "No. Podés tener la tienda con pedidos por WhatsApp sola. La diferencia es quién actualiza los productos: sin sistema, los cambios los hago yo con el mantenimiento; con el sistema, los cargás vos y el stock se descuenta solo con cada venta." },
  { q: "¿Cuánto tarda y cuántas revisiones incluye?", a: "Depende del alcance, los materiales y los tiempos de feedback. La estimación y las instancias de revisión se detallan en la propuesta. Los cambios nuevos se evalúan por separado." },
  { q: "¿Qué necesito tener para comenzar?", a: "Una explicación de tu actividad, qué necesitás resolver y el material disponible: textos, imágenes, identidad, web o referencias. Si faltan elementos, los identificamos antes de cerrar la propuesta." },
  { q: "¿Y si todavía no tengo textos o imágenes definitivas?", a: "Podemos evaluar el proyecto con lo que tengas. La propuesta deja claro qué contenido necesitás aportar, qué trabajo puedo incluir y qué falta resolver antes de diseñar o publicar." },
  { q: "¿El dominio y el hosting están incluidos?", a: "El dominio (por ejemplo, tunegocio.com.ar) queda a tu nombre y lo pagás vos. El alojamiento de la web lo configuro yo y te explico qué necesitás antes de empezar." },
  { q: "¿Podés trabajar sobre una web o un diseño existente?", a: "Sí, después de revisar su estado, los materiales disponibles y las condiciones técnicas. Así definimos qué puede conservarse, qué se adapta y qué necesita rehacerse." },
  { q: "¿Quién cuida mi web después?", a: "Te entrego la web andando y te acompaño los primeros días. Después podés sumar un plan de mantenimiento mensual (Cuidado, Activo o Prioritario) o pedirme cambios cuando los necesites." },
];
export default function ServicesLanding(){ return <main id="contenido-principal" tabIndex={-1}><HeroSection
  kicker="Iván Andrade · Webs y sistemas para negocios"
  words={[{ text: "Webs" }, { text: "que" }, { text: "explican", br: true }, { text: "lo" }, { text: "que" }, { text: "hacés.", em: true }]}
  intro={<>Diseño y construyo webs para negocios y profesionales, y el sistema para que vendas con tu stock al día.<br />Diseño propio, hecho en Chivilcoy, con soporte después.</>}
  actions={<a className="home-button home-button-primary" href="#contacto">Contame sobre tu proyecto <ArrowUpRight size={18} aria-hidden /></a>}
  caption={<><span>Iván Andrade</span><span>Diseño e implementación web</span></>}
  bentoLabel="Trabajo real y áreas de trabajo"
  bento={<>
    <article className="bento-tile bento-status">
      <span className="home-kicker">Trabajo real · Publicado</span>
      <p className="bento-big">Gaara ya toma pedidos con su web</p>
      <p className="bento-sub">Pizzetas y panes de Chivilcoy, con productos y precios cargados desde mi sistema. <a href="/servicios-web/proyectos/gaara" className="home-text-link">Ver el caso <ArrowUpRight size={16} aria-hidden /></a></p>
    </article>
    <article className="bento-tile bento-pillars">
      <span className="home-kicker">Qué diseño y construyo</span>
      <ul>
        <li><b>Webs para tu marca</b><span>Páginas, sitios y portfolios.</span></li>
        <li><b>Tienda online para tu negocio</b><span>Pedidos por WhatsApp, con o sin sistema de stock.</span></li>
        <li><b>Mantenimiento de tu web</b><span>Seguridad, copias y cambios chicos cada mes.</span></li>
      </ul>
    </article>
    <article className="bento-tile bento-scope">
      <p className="bento-big">Todo por escrito antes de empezar</p>
      <p className="bento-sub">Qué incluye, cuánto sale y cuándo está listo. Funciona en celular y computadora. <a href="#proceso" className="home-text-link">Ver cómo trabajo <ArrowDown size={16} aria-hidden /></a></p>
    </article>
  </>}
/>
<section id="problemas" className="sw-wrap sw-section sw-problems-section" aria-labelledby="problems-title"><div className="sw-head"><span className="sw-eyebrow">¿Te pasa alguna de estas?</span><h2 id="problems-title">Esto es lo que te puedo resolver.</h2></div><ul className="sw-problems">{PROBLEMS.map(item => <li key={item.pain}><p className="sw-problem-pain">“{item.pain}”</p><p className="sw-problem-fix">{item.fix}</p><span className="sw-problem-service">{item.service}</span></li>)}</ul></section>
<section id="servicios" className="sw-wrap sw-section" aria-labelledby="services-title"><div className="sw-head"><span className="sw-eyebrow">Servicios</span><h2 id="services-title">¿Qué tipo de negocio tenés?</h2><p>Elegí el grupo que se parece a tu caso y contame qué necesitás.</p></div>
<div className="sw-cards">{SERVICE_GROUPS.map(group => <article className="sw-card" key={group.title}><h3>{group.title}</h3><p className="sw-card-lead">{group.lead}</p><div className="sw-rows">{group.items.map(item => <ServiceRow key={item.name} name={item.name} text={item.text} project={item.project} />)}</div></article>)}</div>
<p className="sw-aside">Si ya tenés una web o un diseño, lo revisamos y vemos qué conservar. Las tiendas en Tiendanube, Shopify o WooCommerce también se pueden evaluar.</p></section>
<section id="trabajos" className="sw-wrap sw-section" aria-labelledby="work-title"><div className="sw-head" id="proyectos"><span className="sw-eyebrow">Trabajos</span><h2 id="work-title">Trabajos reales y proyectos propios.</h2><p>Cada caso indica su contexto y su atribución.</p></div>
<div className="sw-work"><ProjectCard context="services" compact href="/servicios-web/proyectos/gaara" ctaLabel="Ver proyecto" chipLabel="Ver proyecto" project={{ id: "gaara", index: "", category: "Web con pedidos", nature: "Trabajo real · Publicado", title: "Gaara", tags: [], longDesc: "Web de pedidos para un emprendimiento de pizzetas de Chivilcoy, conectada a mi sistema de gestión.", role: "Diseño y desarrollo", images: { image: "/projects/propios/gaara-card-1200.webp", treatment: "device" } }} /><ProjectCard context="services" compact href="/proyectos/sistema-gestion" ctaLabel="Ver proyecto" chipLabel="Ver proyecto" project={{ id: "sistema-gestion", index: "", category: "Sistema de gestión", nature: "Producto propio · En pruebas con negocios", title: "Sistema de gestión comercial", tags: [], longDesc: "Caja, stock, pedidos y facturación en un solo lugar. Es el sistema que alimenta la web de Gaara y el que vas a poder usar en tu negocio.", role: "Diseño y desarrollo · producto propio", images: { image: "/projects/propios/sistema-gestion-card-1200.webp", treatment: "device" } }} /><ProjectCard context="services" compact href="/servicios-web/proyectos/nodo" ctaLabel="Ver proyecto" chipLabel="Ver proyecto" project={{ id: "nodo", index: "", category: "Diseño e implementación web", nature: "Proyecto conceptual personal", title: "NODO", tags: [], longDesc: "Web para un estudio de arquitectura: identidad, diseño y publicación, lista para celular y computadora.", role: "No representa un cliente ni resultados comerciales.", images: { image: "/projects/devices/nodo-card-sistema-1200.webp", treatment: "device" } }} /><ProjectCard context="services" compact href="/servicios-web/proyectos/fellowship" ctaLabel="Ver proyecto" chipLabel="Ver proyecto" project={{ id: "fellowship", index: "", category: "Diseño web responsive", nature: "Trabajo real colaborativo · No Country", title: "Landing para No Country", tags: [], longDesc: "Diseñé la página de una empresa de tecnología, trabajando en equipo con los programadores que la construyeron.", role: "Diseño y entrega para desarrollo · No Country", images: { image: "/projects/devices/fellowship-card-1200.webp", treatment: "device" } }} /></div><CursorChip label="Ver proyecto" /></section>
<section id="proceso" className="sw-band" aria-labelledby="process-title"><div className="sw-wrap sw-section"><div className="sw-head"><span className="sw-eyebrow">Cómo trabajo</span><h2 id="process-title">Cuatro pasos, de la charla a tu web andando.</h2><p>Sin vueltas y sin sorpresas: sabés qué vas a recibir antes de empezar.</p></div>
<ol className="sw-steps">{STEPS.map((step, index) => <li key={step.title}><span className="sw-step">0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p><span className="sw-step-stages">{step.stages}</span></li>)}</ol>
<div className="sw-modes-block"><h3>¿Cuánto investigamos antes de diseñar?</h3><p className="sw-modes-intro">Depende de tu proyecto. En la primera charla te recomiendo una de estas tres formas; ninguna cambia la calidad del trabajo.</p><ol className="sw-depth">{DEPTHS.map((depth, index) => <li key={depth.title}><span className="sw-depth-level" aria-hidden>{Array.from({ length: 3 }, (_, dot) => <i key={dot} data-on={dot <= index} />)}</span><strong>{depth.title}</strong><span className="sw-depth-tag">{depth.tag}</span><p>{depth.text}</p><span className="sw-depth-for">{depth.forWhat}</span></li>)}</ol><p className="sw-note">Lo que no entra en el alcance se acuerda aparte y por escrito, antes de hacerlo.</p><a className="sw-modes-cta" href="#contacto">Contame tu proyecto y te digo cuál conviene</a></div></div></section>
<section id="precio" className="sw-wrap sw-section" aria-labelledby="price-title"><div className="sw-head"><span className="sw-eyebrow">Precios</span><h2 id="price-title">Precios claros desde el principio.</h2><p>Lo que tiene precio fijo está acá. Las webs a medida y el diseño se cotizan según lo que necesitás, siempre por escrito antes de empezar.</p></div>
<div className="sw-prices">{PRICE_GROUPS.map(group => <article className="sw-price-card" key={group.title}><div className="sw-price-top"><h3>{group.title}</h3>{group.badge && <span className="sw-price-badge">{group.badge}</span>}</div><p className="sw-price-lead">{group.lead}</p><ul className="sw-price-list">{group.rows.map(row => <li key={row.name}><span><strong>{row.name}</strong><small>{row.text}</small></span><b>{row.price}</b></li>)}</ul>{group.foot && <p className="sw-price-foot">{group.foot}</p>}</article>)}</div>
<div className="sw-quote"><h3>Webs a medida y diseño</h3><p>Las páginas y sitios, los portfolios, el diseño UX/UI y las automatizaciones se cotizan según lo que necesitás. Te paso una propuesta por escrito con qué incluye, cuánto sale y cuándo está listo.</p><a className="home-text-link" href="#contacto">Pedir una propuesta <ArrowDown size={16} aria-hidden /></a></div>
<p className="sw-note sw-exclusions-note"><strong>No incluido, salvo que lo cotice aparte:</strong> logo e identidad completa, fotos, textos largos, cuentas de usuario para tus clientes, pagos online, envíos, publicidad y posicionamiento en Google mes a mes.</p></section>
<section id="preguntas" className="sw-wrap sw-section sw-faq-layout" aria-labelledby="faq-title"><div className="sw-head"><span className="sw-eyebrow">Preguntas frecuentes</span><h2 id="faq-title">Antes de dar el primer paso.</h2></div><div className="sw-faq-list">{FAQ.map(item => <details className="sw-disclosure" key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div></section>

<section id="contacto" className="sw-wrap sw-section sw-contact" aria-labelledby="contact-title"><div className="sw-contact-copy"><span className="sw-eyebrow">Primera consulta</span><h2 id="contact-title">Contame sobre tu proyecto.</h2><p>Con tres datos ya puedo orientarte: quién sos, qué necesitás y cómo contactarte.</p><div className="sw-next"><p>Te respondo con un siguiente paso concreto: qué te conviene y cómo seguimos.</p></div><ContactAlternatives /></div><CommercialContact /></section></main>; }