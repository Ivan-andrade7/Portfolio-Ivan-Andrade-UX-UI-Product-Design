/**
 * Vistas comerciales de los casos que se muestran en /servicios-web.
 * Lenguaje de negocio, sin jerga. Sin métricas ni resultados que no estén documentados: lo que el negocio "gana"
 * se describe como intención y beneficio práctico de lo entregado, nunca como resultado medido.
 */
export interface CommercialShot {
  src: string; width: number; height: number; alt: string;
  /** "cover" recorta desde arriba (capturas altas); "contain" muestra la pieza completa sobre `bg`. */
  fit: "cover" | "contain";
  bg: string;
  /** Región que el callout resalta, en % del marco (x, y, ancho, alto). */
  focus: { x: number; y: number; w: number; h: number };
}
export interface CommercialStep {
  title: string;
  lead: string;
  sees: string;
  doubt: string;
  gain: string;
  caption?: string;
  desktop: CommercialShot;
  mobile: CommercialShot;
}
export interface CommercialCase {
  slug: "nodo" | "fellowship" | "gaara";
  title: string;
  /** Nombre corto para chips y botones. */
  name: string;
  category: string;
  /** Aclaración honesta sobre la naturaleza del trabajo. */
  honesty: string;
  headline: string;
  lead: string;
  chips: [string, string, string];
  summary: { type: string; solved: string; included: string[]; key: string };
  steps: [CommercialStep, CommercialStep, CommercialStep];
  live: { href: string; label: string };
  technicalHref: string;
  /** Capturas del escenario del hero. */
  stage: { desktop: CommercialShot; mobile: CommercialShot };
  metaDescription: string;
}

export const VALUE_CARDS = [
  { id: "celular", icon: "phone", title: "Pensada para el celular primero", text: "La mayoría de tus clientes entran desde el teléfono: todo se lee y se toca cómodo." },
  { id: "mensaje", icon: "message", title: "Mensaje directo en segundos", text: "Una estructura que ordena tu propuesta para que nadie tenga que adivinar qué ofrecés." },
  { id: "consultas", icon: "inbox", title: "Lista para generar consultas", text: "Botones y recorridos pensados para llevarte interesados reales a tu WhatsApp o formulario." },
] as const;

export const CLOSING_STEPS = ["Me contás qué necesitás", "Armamos estructura y diseño", "Publicamos tu web"] as const;

const f = (src: string, width: number, height: number, alt: string, fit: "cover" | "contain", bg: string, focus: CommercialShot["focus"]): CommercialShot => ({ src, width, height, alt, fit, bg, focus });

const N = "/projects/nodo/";
const F = "/projects/fellowship-editorial/";
const G = "/projects/propios/evidencia/";

export const COMMERCIAL_CASES: CommercialCase[] = [
  {
    slug: "gaara",
    title: "Gaara · Web de pedidos",
    name: "Gaara",
    category: "Web con pedidos · Conectada al sistema",
    honesty: "Trabajo real y publicado para un emprendimiento de Chivilcoy. Hice el diseño y el desarrollo; las fotos y los precios son del negocio. No hay métricas de ventas publicadas.",
    headline: "Una web para que te encarguen sin preguntar todo por mensaje",
    lead: "Tus productos con su precio, el pedido armado con día y forma de entrega, y todo llega por WhatsApp. Los productos y precios se actualizan desde el sistema de gestión.",
    chips: ["Diseño a medida", "Pedidos por WhatsApp", "Conectada al sistema"],
    summary: {
      type: "Web de pedidos por encargo para un emprendimiento gastronómico.",
      solved: "Que el cliente sepa qué hay, cuánto sale y cuándo lo recibe antes de escribir, y que el pedido llegue completo.",
      included: ["Catálogo con precios por variante", "Carrito con retiro o envío y calendario de entrega", "Pedido armado por WhatsApp", "Productos cargados desde el sistema de gestión"],
      key: "El pedido llega completo: producto, día, forma de entrega y datos de contacto.",
    },
    steps: [
      {
        title: "Primera impresión clara",
        lead: "Qué entiende el cliente apenas entra.",
        sees: "Cada producto con su foto, su precio por pack y dos botones: ver el producto o cómo encargar.",
        doubt: "«¿Qué venden y cuánto sale?»",
        gain: "El cliente ve el precio sin tener que preguntarlo.",
        desktop: f(G + "gaara-inicio-desktop.webp", 1389, 868, "Portada de Gaara en computadora con el producto, su precio y los botones de acción", "contain", "var(--capture-paper)", { x: 5, y: 26, w: 40, h: 54 }),
        mobile: f(G + "gaara-inicio-mobile.webp", 500, 992, "Portada de Gaara en el celular con el selector de familias y el precio", "cover", "var(--capture-paper)", { x: 4, y: 62, w: 92, h: 22 }),
      },
      {
        title: "Información ordenada",
        lead: "Cómo elige sin perderse.",
        sees: "El catálogo por familias y cada producto con sus opciones: tamaño y si lleva muzza.",
        doubt: "«¿Qué opciones tengo?»",
        gain: "Elige la variante correcta antes de pedir.",
        desktop: f(G + "gaara-catalogo-desktop.webp", 1389, 868, "Catálogo de Gaara con pizzetas y panes saborizados y sus precios", "contain", "var(--capture-paper)", { x: 6, y: 28, w: 88, h: 52 }),
        mobile: f(G + "gaara-producto-mobile.webp", 500, 992, "Página de producto en el celular con fotos y opciones", "cover", "var(--capture-paper)", { x: 4, y: 20, w: 92, h: 50 }),
      },
      {
        title: "Pedido sin vueltas",
        lead: "Cómo pasa de mirar a encargar.",
        sees: "Retiro o envío, un calendario que solo muestra días posibles y el resumen con el botón para mandar el pedido por WhatsApp.",
        doubt: "«¿Para cuándo lo puedo tener?»",
        gain: "El pedido llega completo y con un día posible.",
        caption: "Pedido de prueba armado para la captura: no se envió.",
        desktop: f(G + "gaara-pedido-desktop.webp", 1389, 868, "Pantalla Tu pedido con entrega, calendario y resumen", "contain", "var(--capture-paper)", { x: 58, y: 23, w: 36, h: 50 }),
        mobile: f(G + "gaara-pedido-mobile.webp", 500, 992, "Pantalla Tu pedido en el celular con retiro o envío y calendario", "cover", "var(--capture-paper)", { x: 4, y: 40, w: 92, h: 50 }),
      },
    ],
    live: { href: "https://gaara-web.vercel.app", label: "Ver web en vivo" },
    technicalHref: "/proyectos/gaara",
    stage: {
      desktop: f(G + "gaara-inicio-desktop.webp", 1389, 868, "Portada de Gaara en computadora", "contain", "var(--capture-paper)", { x: 0, y: 0, w: 0, h: 0 }),
      mobile: f(G + "gaara-inicio-mobile.webp", 500, 992, "Portada de Gaara en el celular", "cover", "var(--capture-paper)", { x: 0, y: 0, w: 0, h: 0 }),
    },
    metaDescription: "Web de pedidos por encargo para un emprendimiento de Chivilcoy: catálogo, calendario de entrega y pedido por WhatsApp, conectada al sistema de gestión.",
  },
  {
    slug: "fellowship",
    title: "Landing para empresas · No Country",
    name: "No Country",
    category: "Landing comercial · Captación de clientes",
    honesty: "Trabajo real con No Country. Mi parte fue el diseño de la página y su documentación para el equipo que la construyó; no hay métricas publicadas.",
    headline: "Una página que explica cómo contratar talento junior",
    lead: "Pensada para que una empresa entienda la propuesta en segundos y sepa cómo dar el siguiente paso, tanto desde la computadora como desde el celular.",
    chips: ["Diseño a medida", "Optimizada para celular", "Contacto directo"],
    summary: {
      type: "Landing para captar empresas interesadas en contratar talento junior.",
      solved: "Una propuesta nueva para quien decide contratar: había que hacerla comprensible, respetando la identidad existente.",
      included: ["Diseño para computadora y celular", "Sección del proceso en cuatro pasos", "Formulario de requerimiento", "Guía para el equipo que la construyó"],
      key: "Una propuesta que se entiende de un vistazo y deja claro cómo ponerse en contacto.",
    },
    steps: [
      {
        title: "Primera impresión clara",
        lead: "Qué entiende el visitante apenas entra.",
        sees: "Un titular directo sobre talento junior con evidencia real y un botón para ver cómo funciona.",
        doubt: "«¿De qué se trata esto y es para mí?»",
        gain: "Quien llega sabe qué se ofrece sin tener que buscarlo.",
        desktop: f(F + "aperturaDesktop.webp", 740, 412, "Apertura de la página en computadora: titular y botón de acción", "contain", "var(--capture-night)", { x: 4, y: 26, w: 60, h: 52 }),
        mobile: f(F + "aperturaMobile.webp", 342, 404, "Apertura de la página en celular: mensaje y acción apilados", "contain", "var(--capture-night)", { x: 6, y: 26, w: 88, h: 56 }),
      },
      {
        title: "Información ordenada",
        lead: "Cómo encuentra lo que busca sin perderse.",
        sees: "El proceso en cuatro pasos: reunión, catálogo, entrevistas y arranque.",
        doubt: "«¿Cómo sería trabajar con ellos?»",
        gain: "La empresa ve el camino completo antes de escribir.",
        desktop: f(F + "procesoDesktop.webp", 1280, 330, "Proceso en cuatro pasos presentado en columnas", "contain", "var(--capture-lavender)", { x: 3, y: 30, w: 94, h: 42 }),
        mobile: f(F + "procesoMobile01.webp", 342, 672, "Primeros dos pasos del proceso apilados en el celular", "cover", "var(--capture-lavender)", { x: 6, y: 8, w: 88, h: 40 }),
      },
      {
        title: "Contacto sin vueltas",
        lead: "Cómo pasa de mirar a escribir o consultar.",
        sees: "Un formulario corto: email de trabajo, rol buscado, fecha y detalles.",
        doubt: "«¿Qué tengo que mandar para empezar?»",
        gain: "Pasar de mirar a consultar en pocos campos.",
        caption: "El formulario forma parte de la entrega de diseño; la web publicada ofrece contacto por WhatsApp.",
        desktop: f(F + "formularioDesktop.webp", 676, 604, "Formulario para que las empresas indiquen qué perfil buscan", "contain", "var(--capture-sky)", { x: 8, y: 14, w: 84, h: 70 }),
        mobile: f(F + "formularioMobile.webp", 368, 658, "Formulario de requerimiento en el celular", "cover", "var(--capture-sky)", { x: 6, y: 12, w: 88, h: 70 }),
      },
    ],
    live: { href: "https://www.nocountry.tech/para-empresas/contratar/", label: "Ver web en vivo" },
    technicalHref: "/proyectos/fellowship",
    stage: {
      desktop: f(F + "aperturaDesktop.webp", 740, 412, "Apertura de la página en computadora", "contain", "var(--capture-night)", { x: 0, y: 0, w: 0, h: 0 }),
      mobile: f(F + "aperturaMobile.webp", 342, 404, "Apertura de la página en celular", "contain", "var(--capture-night)", { x: 0, y: 0, w: 0, h: 0 }),
    },
    metaDescription: "Landing para que empresas entiendan cómo contratar talento junior, diseñada para computadora y celular.",
  },
  {
    slug: "nodo",
    title: "NODO Arquitectura",
    name: "NODO",
    category: "Web comercial · Catálogo y consultas",
    honesty: "NODO es una propuesta conceptual de muestra: no hay un cliente real ni resultados comerciales medidos.",
    headline: "Una web que muestra tus proyectos y facilita la consulta",
    lead: "Propuesta de muestra para un estudio de arquitectura: los trabajos se ven primero, los servicios se entienden rápido y escribir al estudio es simple.",
    chips: ["Diseño a medida", "Optimizada para celular", "Contacto directo"],
    summary: {
      type: "Web comercial para un estudio de arquitectura: catálogo de proyectos y consultas.",
      solved: "Mostrar los trabajos con protagonismo y explicar qué ofrece el estudio sin que quien visita se pierda.",
      included: ["Cinco páginas y cuatro fichas de proyecto", "Versión para celular, tablet y computadora", "Formulario de contacto con avisos claros", "Sitio publicado"],
      key: "Los trabajos se ven primero y escribirle al estudio es simple.",
    },
    steps: [
      {
        title: "Primera impresión clara",
        lead: "Qué entiende el visitante apenas entra.",
        sees: "La presentación del estudio: un texto claro junto a una imagen grande de su trabajo.",
        doubt: "«¿Quiénes son y qué hacen?»",
        gain: "El visitante entiende de qué estudio se trata desde el primer vistazo.",
        desktop: f(N + "05-sobre-nodo-introduccion-desktop.jpg", 1425, 670, "Presentación del estudio en computadora: texto junto a una imagen grande", "contain", "var(--capture-paper)", { x: 4, y: 22, w: 46, h: 62 }),
        mobile: f(N + "02-proyectos-mobile.jpg", 375, 815, "Inicio del listado de proyectos en el celular", "cover", "var(--capture-paper)", { x: 6, y: 15, w: 88, h: 22 }),
      },
      {
        title: "Información ordenada",
        lead: "Cómo encuentra lo que busca sin perderse.",
        sees: "Un listado de proyectos con filtros por categoría y fotos grandes.",
        doubt: "«¿Dónde veo trabajos parecidos a lo que busco?»",
        gain: "Quien visita encuentra proyectos similares sin perderse.",
        desktop: f(N + "01-proyectos-desktop.jpg", 1424, 2095, "Listado de proyectos en computadora con filtros y cuatro proyectos", "cover", "var(--capture-paper)", { x: 5, y: 18, w: 90, h: 34 }),
        mobile: f(N + "02-proyectos-mobile.jpg", 375, 815, "Listado de proyectos en el celular con filtros y primera ficha", "cover", "var(--capture-paper)", { x: 6, y: 40, w: 88, h: 22 }),
      },
      {
        title: "Contacto sin vueltas",
        lead: "Cómo pasa de mirar a escribir o consultar.",
        sees: "Un formulario con pocos campos y avisos claros si falta algún dato.",
        doubt: "«¿Qué me falta completar?»",
        gain: "Quien quiere escribir sabe qué completar.",
        caption: "La validación de la muestra es local: no envía ni guarda datos.",
        desktop: f(N + "08-contacto-error-desktop.jpg", 1425, 1121, "Formulario de contacto en computadora con avisos debajo de los campos", "cover", "var(--capture-paper)", { x: 8, y: 28, w: 62, h: 50 }),
        mobile: f(N + "10-contacto-success-mobile.jpg", 375, 1079, "Formulario de contacto en el celular", "cover", "var(--capture-paper)", { x: 6, y: 10, w: 88, h: 40 }),
      },
    ],
    live: { href: "https://nodo-arquitectura-five.vercel.app/", label: "Ver web en vivo" },
    technicalHref: "/proyectos/nodo",
    stage: {
      desktop: f(N + "05-sobre-nodo-introduccion-desktop.jpg", 1425, 670, "Presentación del estudio en computadora", "contain", "var(--capture-paper)", { x: 0, y: 0, w: 0, h: 0 }),
      mobile: f(N + "02-proyectos-mobile.jpg", 375, 815, "Listado de proyectos en el celular", "cover", "var(--capture-paper)", { x: 0, y: 0, w: 0, h: 0 }),
    },
    metaDescription: "Propuesta de muestra de una web comercial para un estudio de arquitectura: catálogo de proyectos y consultas.",
  },
];

export function getCommercialCase(slug: string) {
  return COMMERCIAL_CASES.find(item => item.slug === slug);
}
