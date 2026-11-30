/**
 * Vistas comerciales de los casos que se muestran en /servicios-web.
 * Lenguaje de negocio, sin jerga. No incluye métricas ni resultados comerciales que no estén documentados:
 * lo que el negocio "gana" se describe como beneficio práctico de lo entregado, no como resultado medido.
 */
export interface CommercialShot { src: string; width: number; height: number; alt: string; caption: string; fit?: "cover" | "contain" }
export interface CommercialCase {
  slug: "nodo" | "fellowship";
  title: string;
  /** Una línea que dice qué clase de trabajo es (honestidad sobre su naturaleza). */
  nature: string;
  summary: string;
  need: { lead: string; points: string[] };
  built: { lead: string; deliverables: string[]; shots: CommercialShot[] };
  gain: { lead: string; points: string[]; note: string };
  live?: { href: string; label: string };
  technicalHref: string;
}

export const COMMERCIAL_CASES: CommercialCase[] = [
  {
    slug: "nodo",
    title: "NODO Arquitectura",
    nature: "Proyecto conceptual personal · no representa un cliente ni resultados comerciales",
    summary: "Un sitio web para un estudio de arquitectura, pensado para que se vean los proyectos y se entienda qué ofrece el estudio.",
    need: {
      lead: "Un estudio de arquitectura vive de mostrar su trabajo, pero quien llega a su web también quiere saber qué hace, cómo trabaja y cómo contactarlo.",
      points: [
        "Que los proyectos tengan protagonismo, con imágenes grandes y bien presentadas.",
        "Que quien visita entienda rápido qué servicios ofrece el estudio.",
        "Que se vea bien y se pueda recorrer cómodamente desde el celular.",
      ],
    },
    built: {
      lead: "Armé el sitio completo, desde cómo se ve hasta que funcione en pantallas de distintos tamaños.",
      deliverables: [
        "Cinco páginas: inicio, proyectos, servicios, sobre el estudio y contacto.",
        "Cuatro páginas de detalle, una por proyecto, con su contexto y sus imágenes.",
        "Un estilo visual propio y coherente en todas las páginas.",
        "Adaptación a celular, tablet y computadora.",
        "Un formulario de contacto con avisos claros si falta algún dato.",
        "El sitio publicado y navegable.",
      ],
      shots: [
        { src: "/projects/nodo/05-sobre-nodo-introduccion-desktop.jpg", width: 1425, height: 670, fit: "cover", alt: "Página Sobre NODO en computadora: texto del estudio junto a una imagen grande", caption: "Presentación del estudio, con texto e imagen en equilibrio." },
        { src: "/projects/nodo/01-proyectos-desktop.jpg", width: 1424, height: 2095, fit: "cover", alt: "Listado de proyectos de NODO en computadora con filtros y cuatro proyectos", caption: "Listado de proyectos con filtros por categoría." },
        { src: "/projects/nodo/04-casa-patio-desarrollo-desktop.jpg", width: 1425, height: 1851, fit: "cover", alt: "Página de detalle de un proyecto de NODO", caption: "Detalle de un proyecto: contexto, materiales y organización del espacio." },
        { src: "/projects/nodo/02-proyectos-mobile.jpg", width: 375, height: 815, fit: "contain", alt: "Listado de proyectos de NODO en el celular", caption: "El mismo listado, pensado para el celular." },
      ],
    },
    gain: {
      lead: "Lo que un negocio gana con un sitio construido así:",
      points: [
        "Sus trabajos se ven primero y se entienden sin esfuerzo.",
        "Agregar un proyecto nuevo no obliga a rediseñar nada: todas las páginas siguen la misma lógica.",
        "Quien visita desde el celular tiene la misma experiencia clara que desde la computadora.",
        "Una forma simple de que el interesado deje su consulta.",
      ],
      note: "NODO es un proyecto conceptual propio: no hubo cliente ni se midieron resultados comerciales. Muestra cómo trabajo, no cifras.",
    },
    live: { href: "https://nodo-arquitectura-five.vercel.app/", label: "Ver web en vivo" },
    technicalHref: "/proyectos/nodo",
  },
  {
    slug: "fellowship",
    title: "Landing para empresas · No Country",
    nature: "Trabajo real colaborativo · Fellowship con No Country",
    summary: "Una página para que empresas entiendan cómo contratar talento junior con No Country, diseñada para verse bien en computadora y celular.",
    need: {
      lead: "No Country necesitaba una página dirigida a empresas que quieren incorporar talento junior, que explicara su propuesta con claridad y respetara la identidad que ya tenía.",
      points: [
        "Explicar la propuesta de forma comprensible para quien decide contratar.",
        "Mantener la identidad visual existente de la organización.",
        "Que la página funcione igual de bien en computadora y en celular.",
        "Que el equipo de desarrollo pudiera construirla sin dudas sobre cómo debía comportarse.",
      ],
    },
    built: {
      lead: "Diseñé la página y dejé documentado cómo debía verse y comportarse para que el equipo de desarrollo la construyera.",
      deliverables: [
        "Distintas versiones de la estructura de la página hasta encontrar la que mejor explicaba la propuesta.",
        "El diseño final para computadora y para celular.",
        "Una sección que explica el proceso paso a paso, adaptada a ambos tamaños.",
        "Un formulario para que las empresas dejen su requerimiento.",
        "Documentación para desarrollo: cómo se adapta cada parte según el tamaño de pantalla.",
      ],
      shots: [
        { src: "/projects/fellowship-editorial/aperturaDesktop.webp", width: 740, height: 412, fit: "cover", alt: "Apertura de la página para empresas en computadora: titular y botón de acción", caption: "Apertura en computadora: mensaje claro y acción junto al titular." },
        { src: "/projects/fellowship-editorial/aperturaMobile.webp", width: 342, height: 404, fit: "contain", alt: "Apertura de la página para empresas en celular", caption: "La misma apertura en celular." },
        { src: "/projects/fellowship-editorial/procesoDesktop.webp", width: 1280, height: 330, fit: "contain", alt: "Proceso en cuatro pasos presentado en columnas", caption: "El proceso en cuatro pasos, en columnas." },
        { src: "/projects/fellowship-editorial/formularioDesktop.webp", width: 676, height: 604, fit: "contain", alt: "Formulario para que las empresas indiquen qué perfil buscan", caption: "Formulario de requerimiento, parte de la entrega de diseño." },
      ],
    },
    gain: {
      lead: "Lo que gana una organización con una página trabajada así:",
      points: [
        "Una propuesta que se entiende de un vistazo, también desde el celular.",
        "Un equipo de desarrollo que sabe exactamente qué construir, con menos idas y vueltas.",
        "Identidad de marca respetada en una pieza nueva.",
        "Un camino claro para que la empresa interesada se ponga en contacto.",
      ],
      note: "Mi aporte fue el diseño y la documentación; la construcción estuvo a cargo del equipo de desarrollo de No Country. No hay pruebas con usuarios ni resultados de conversión documentados.",
    },
    live: { href: "https://www.nocountry.tech/para-empresas/contratar/", label: "Ver web en vivo" },
    technicalHref: "/proyectos/fellowship",
  },
];

export function getCommercialCase(slug: string) {
  return COMMERCIAL_CASES.find(item => item.slug === slug);
}
