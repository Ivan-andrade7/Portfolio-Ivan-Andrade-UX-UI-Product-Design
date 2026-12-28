/**
 * Casos de los proyectos construidos por Iván (diseño y desarrollo).
 * Mismo esqueleto editorial que los demás casos: apertura, problema, decisiones, sistema y cierre.
 * Sin métricas inventadas: cada afirmación sale de la pieza publicada, del producto o de lo que Iván decidió.
 */
import type { OwnCaseSlug } from "@/lib/case-meta";

export interface OwnAsset { file: string; src: string; title: string; alt: string; caption: string; width: number; height: number }
export interface OwnSection { label: string; title: string; body: string[]; points?: string[]; assets?: OwnAsset[]; layout?: "comparison" | "sequence" }
export interface OwnCase {
  title: string;
  intro: string;
  period: string;
  delivery: string;
  stack: string;
  scope: string;
  presentationAlt: string;
  links: { href: string; label: string }[];
  sections: OwnSection[];
}

const E = "/projects/propios/evidencia/";
const a = (file: string, width: number, height: number, title: string, alt: string, caption: string): OwnAsset => ({ file, src: `${E}${file}.webp`, width, height, title, alt, caption });
const D = [1389, 868] as const, M = [500, 992] as const, W = [1536, 639] as const;

export const OWN_CASES: Record<OwnCaseSlug, OwnCase> = {
  gaara: {
    title: "Gaara — Web de pedidos",
    intro: "Diseñé y desarrollé la web de Gaara, un emprendimiento de pizzetas y panes saborizados por encargo de Chivilcoy. El cliente ve los productos con su precio, arma el pedido con día y forma de entrega, y lo manda por WhatsApp. Los productos se cargan desde mi sistema de gestión.",
    period: "Diciembre de 2026 · publicada",
    delivery: "Diseño, desarrollo, publicación y conexión con el sistema de gestión",
    stack: "Next.js, Tailwind CSS, Vercel y mi sistema de gestión",
    scope: "Trabajo real para un emprendimiento de Chivilcoy. Hice el diseño y el desarrollo con asistencia de IA; las fotos y los precios son del negocio. No hay métricas de ventas publicadas: lo que se muestra es la web tal como está en línea.",
    presentationAlt: "Gaara: la portada de la web en una pantalla de escritorio y en un celular",
    links: [{ href: "https://gaara-web.vercel.app", label: "Ver la web publicada ↗" }],
    sections: [
      {
        label: "01 · Punto de partida", title: "Un negocio por encargo necesita reglas claras",
        body: [
          "Gaara trabaja por encargo: cada pack se prepara con tiempo y se confirma por WhatsApp. Para que un pedido llegue bien, el cliente tiene que saber antes qué hay, cuánto sale, con cuánta anticipación pedir y cómo lo recibe.",
          "El objetivo fue que la web respondiera esas preguntas sola, desde el celular, sin sumar costos mensuales de plataformas para el negocio.",
        ],
        assets: [
          a("gaara-inicio-desktop", D[0], D[1], "Portada en escritorio", "Portada de Gaara en escritorio: pizzetas clásicas con precio con y sin muzza, botones Ver producto y Cómo encargar.", "Portada publicada en escritorio: cada producto se presenta con su precio por pack y dos acciones claras."),
          a("gaara-inicio-mobile", M[0], M[1], "Portada en celular", "Portada de Gaara en celular con el selector Pizzetas y Panes saborizados, la foto del producto y los precios.", "La misma portada en celular: el selector de familias queda arriba y los precios a la vista."),
        ],
        layout: "comparison",
      },
      {
        label: "02 · Catálogo", title: "El producto primero, con su precio a la vista",
        body: [
          "La portada recorre los productos de a uno, con un selector para cambiar entre pizzetas y panes saborizados. Debajo, el catálogo completo muestra cada pack con sus variantes y su precio, sin tener que entrar a cada producto para saber cuánto sale.",
          "Las condiciones que más se preguntan quedan escritas al lado: precio por pack completo y 24 horas de anticipación desde que se recibe el pedido.",
        ],
        assets: [a("gaara-catalogo-desktop", D[0], D[1], "Catálogo de packs", "Sección Elegí tu pack con dos pizzetas y tres panes saborizados, cada uno con su precio y el botón Ver producto.", "Catálogo publicado: precios por variante y la anticipación indicada antes de elegir.")],
      },
      {
        label: "03 · Pedido", title: "Que el pedido llegue completo",
        body: [
          "En cada producto hay que elegir tamaño y si lleva muzza antes de sumarlo: si falta una opción, la web lo avisa en lugar de mandar un pedido incompleto.",
          "En «Tu pedido» se elige retiro sin costo o envío en Chivilcoy, el día de entrega y una franja preferida. El calendario solo habilita fechas posibles: respeta las 24 horas de anticipación y no ofrece domingos. Con nombre y teléfono, el pedido sale armado por WhatsApp y el pago se hace al recibir.",
        ],
        assets: [
          a("gaara-producto-desktop", D[0], D[1], "Página de producto", "Página de Pizzetas clásicas con galería de fotos, opciones de tamaño y muzzarella, aviso de alérgenos y cantidad de packs.", "Página de producto: las opciones se eligen antes de agregar y el aviso de alérgenos remite a WhatsApp."),
          a("gaara-pedido-desktop", D[0], D[1], "Tu pedido", "Pantalla Tu pedido con un pack, la elección entre retiro y envío, el calendario de entrega y el resumen con el botón Enviar por WhatsApp.", "Pedido de prueba armado por mí para la captura (no se envió): entrega, calendario y resumen en la misma pantalla."),
        ],
        layout: "comparison",
      },
      {
        label: "04 · Conexión", title: "Conectada a mi sistema de gestión",
        body: [
          "La web no tiene los productos escritos en el código: los toma de mi sistema de gestión. Ahí se cargan los productos, las variantes y los precios, y la web se actualiza sola. Lo demás (textos, secciones, diseño) lo cambio yo cuando el negocio lo pide.",
          "Los pedidos quedan registrados en el sistema de pedidos de Gaara, y la web avisa al cliente qué datos se guardan y para qué.",
        ],
        points: ["Diseño responsive pensado primero para el celular.", "Catálogo, carrito y pedido por WhatsApp.", "Productos y precios cargados desde el sistema de gestión.", "Publicada en Vercel, sin costo mensual para el negocio."],
        assets: [a("gaara-pedido-mobile", M[0], M[1], "Pedido en celular", "Pantalla Tu pedido en celular con el pack elegido, retiro o envío y el calendario de entrega.", "El pedido en celular: mismas reglas, una sola columna.")],
      },
      {
        label: "05 · Cierre", title: "Qué quedó y qué sigue",
        body: [
          "La web está publicada y en uso desde diciembre de 2026. Fue el primer trabajo real conectado a mi sistema, y la base para las webs de otros emprendimientos que estoy armando.",
          "Lo que más aprendí: diseñar desde las reglas del negocio (anticipación, entregas, pagos) ordena mejor la web que empezar por la estética.",
        ],
      },
    ],
  },
  "sistema-gestion": {
    title: "Sistema de gestión comercial",
    intro: "Un sistema web para kioscos, almacenes y negocios chicos: caja, stock, compras, pedidos desde la web y facturación en un mismo lugar. Lo diseñé de punta a punta (planes, flujos, pantallas y reglas) y lo construyo con desarrollo asistido por IA.",
    period: "Desde noviembre de 2026 · en producción",
    delivery: "Producto completo: planificación, diseño, desarrollo, pruebas y puesta en marcha",
    stack: "Next.js, PostgreSQL, Railway y pruebas automáticas",
    scope: "Producto propio. La versión en producción ya recibe los pedidos de la web de Gaara; la versión 1 completa está en pruebas antes de ofrecerla a otros negocios. Por privacidad, no muestro pantallas con datos de negocios reales.",
    presentationAlt: "Sistema de gestión comercial: pantalla de ingreso en un monitor",
    links: [{ href: "/servicios-web#servicios", label: "Ver el servicio" }],
    sections: [
      {
        label: "01 · Punto de partida", title: "Un negocio chico, todo en un lugar",
        body: [
          "En un negocio chico la caja, el stock, los pedidos y las compras suelen llevarse en lugares distintos. El sistema junta todo para saber qué hay, qué entró y qué falta cobrar o entregar.",
          "Lo pensé para alguien que atiende el mostrador: pantallas simples, nombres comunes y acciones peligrosas siempre en rojo.",
        ],
        assets: [a("sistema-ingreso-desktop", D[0], D[1], "Pantalla de ingreso", "Pantalla de ingreso del sistema con el mensaje Tu negocio, en orden y el formulario de correo y contraseña.", "Ingreso del sistema en producción. Las cuentas las crea el dueño del negocio: no hay registro público.")],
      },
      {
        label: "02 · Planes", title: "Un mismo sistema que crece con el negocio",
        body: [
          "En lugar de armar una versión distinta para cada rubro, el sistema es uno solo y los planes mensuales suman módulos: la caja y la facturación están en todos; gastos, crédito y proveedores se suman desde el plan Intermedio; la tienda y los encargos, en Premium.",
          "Para emprendimientos que solo necesitan mantener sus productos al día en la web, hay una versión acotada del mismo sistema.",
        ],
      },
      {
        label: "03 · Confianza", title: "Datos del negocio cuidados desde el diseño",
        body: [
          "Las cuentas las crea el dueño, cada persona ve lo que le corresponde y las acciones que no se pueden deshacer piden confirmación. Los datos tienen un respaldo diario cifrado.",
          "La facturación electrónica y los cobros se prueban primero en modo de prueba: el sistema no emite una factura real hasta que el negocio lo habilita.",
        ],
      },
      {
        label: "04 · Sistema", title: "Módulos y forma de trabajo",
        body: [
          "Cada etapa se construye con pruebas automáticas que tienen que pasar antes de seguir. Así puedo cambiar una parte sin romper otra.",
        ],
        points: ["Caja y ventas.", "Stock y productos, con los que se alimenta la web del negocio.", "Pedidos que llegan desde la web.", "Compras, gastos y proveedores.", "Facturación electrónica (en modo de prueba).", "Planes, usuarios y permisos."],
      },
      {
        label: "05 · Cierre", title: "Dónde está hoy",
        body: [
          "La versión en producción recibe los pedidos de la web de Gaara. La versión 1 completa está en pruebas y el siguiente paso es usarla en un negocio real antes de ofrecerla, con una semana de prueba gratis.",
          "Es el proyecto donde más aprendí a pensar como producto: precios, planes, soporte y lo que pasa cuando algo falla.",
        ],
      },
    ],
  },
  "freelancer-crm": {
    title: "Freelancer CRM",
    intro: "Un CRM para gestionar mi trabajo freelance: clientes, oportunidades, proyectos con etapas de UX, finanzas y un portal para cada cliente. Fue mi trabajo final de la Diplomatura en IA de la UBA, aprobado con 9, y después lo conecté con Claude por MCP.",
    period: "Septiembre de 2026 · trabajo final aprobado con 9",
    delivery: "Producto completo: diseño, desarrollo con IA y versión en producción",
    stack: "Next.js, Supabase, Vercel y conexión MCP con Claude",
    scope: "Producto propio y trabajo final individual de la diplomatura. Es una herramienta privada: la muestro con capturas. Los números de la captura son reales y todavía chicos, porque empecé a cargar mis proyectos hace poco.",
    presentationAlt: "Freelancer CRM: resumen del negocio en un monitor",
    links: [],
    sections: [
      {
        label: "01 · Punto de partida", title: "Mi trabajo freelance, en un solo lugar",
        body: [
          "Clientes, propuestas, proyectos y cobros suelen quedar repartidos entre chats, planillas y notas. Quería una herramienta que me mostrara el estado de cada cliente y cada proyecto de un vistazo.",
        ],
      },
      {
        label: "02 · Decisiones", title: "La IA propone, yo reviso",
        body: [
          "Todo lo que propone la IA llega primero a una bandeja de revisión: lo acepto, lo corrijo o lo descarto antes de que se guarde. Cada borrador muestra en qué fuentes del proyecto se apoya.",
          "Los importes se muestran en su moneda, pesos o dólares, sin conversiones automáticas que confundan. Y el cliente tiene un portal donde ve solo lo que decido compartir.",
        ],
        assets: [a("crm-resumen-desktop", W[0], W[1], "Resumen del CRM", "Resumen del Freelancer CRM con el menú lateral y las métricas de empresas, contactos, pipeline y proyectos activos.", "Resumen del negocio con filtro por período. Los importes se muestran por moneda, sin conversión.")],
      },
      {
        label: "03 · Sistema", title: "Módulos y conexión con Claude",
        body: [
          "Después de la entrega lo conecté con Claude por MCP: puedo consultar el contexto de un proyecto y operar el CRM desde la conversación, siempre pasando por la bandeja de revisión.",
        ],
        points: ["Resumen con métricas de negocio y de revisión.", "Clientes, contactos y oportunidades.", "Proyectos con etapas de UX y tareas.", "Finanzas separadas en pesos y dólares.", "Portal del cliente con entregables.", "Bandeja de revisión y conexión MCP."],
      },
      {
        label: "04 · Cierre", title: "Qué quedó y qué sigue",
        body: [
          "Aprobé el trabajo final con 9 y el CRM tiene una primera versión en producción. Ahora lo empiezo a usar con mis proyectos freelance, que es la prueba real.",
          "Lo que más me dejó: diseñar el lugar de la IA dentro de un producto, con un control humano claro y visible.",
        ],
      },
    ],
  },
  "panel-decisiones": {
    title: "Panel de decisiones",
    intro: "Un panel propio donde tareas automáticas buscan vacantes y novedades, preparan ideas y borradores de contenido, y yo decido qué avanza. Nada se publica ni se envía sin mi aprobación.",
    period: "Desde noviembre de 2026 · en uso",
    delivery: "Producto completo: diseño, desarrollo con IA y automatizaciones",
    stack: "Next.js, Supabase, Vercel y tareas automáticas con n8n",
    scope: "Producto propio de uso personal. Es una herramienta privada: la muestro con capturas reales del panel.",
    presentationAlt: "Panel de decisiones: lista de ideas para publicar en un monitor",
    links: [],
    sections: [
      {
        label: "01 · Punto de partida", title: "Automatizar sin perder el control",
        body: [
          "Buscar trabajo y publicar contenido todos los días lleva mucho tiempo de lectura y de armado. Quería que lo repetitivo lo hicieran tareas automáticas, pero sin que nada saliera a mi nombre sin que yo lo viera.",
        ],
      },
      {
        label: "02 · Decisiones", title: "Cada cosa con un estado claro",
        body: [
          "Las ideas, vacantes y publicaciones tienen estados que dicen en qué punto están: por ejemplo, «aprobada para preparar un borrador» o «borrador preparado». Aprobar una idea no la publica: solo habilita el paso siguiente.",
          "El panel también muestra cómo terminó cada tarea automática, incluso cuando algo falló o llegó incompleto, para no confiar en datos que no están.",
        ],
        assets: [
          a("panel-ideas-desktop", W[0], W[1], "Ideas", "Lista de ideas del panel con formato, red y estado de cada una.", "Ideas con su formato, dónde se publicarían y su estado. Aprobar una idea no la publica."),
          a("panel-estado-desktop", W[0], W[1], "Estado del sistema", "Pantalla Estado del sistema con las tareas automáticas y su último resultado: terminó bien, con datos incompletos o tuvo un problema.", "Estado del sistema: cada tarea muestra su último resultado real, también cuando falla."),
        ],
        layout: "comparison",
      },
      {
        label: "03 · Sistema", title: "Secciones y automatizaciones",
        body: ["Las tareas automáticas corren con n8n y guardan sus resultados en el panel, donde los reviso."],
        points: ["Inicio con lo que necesita mi decisión.", "Vacantes y novedades del sector.", "Ideas y publicaciones con aprobación.", "Clientes potenciales.", "Estado del sistema con el historial de cada tarea."],
      },
      {
        label: "04 · Cierre", title: "Qué quedó y qué sigue",
        body: [
          "Lo uso para mi búsqueda laboral y mi contenido. El siguiente paso es que otra persona lo pueda usar sin saber de automatizaciones.",
          "Me dejó una regla que aplico en todo lo que hago con IA: la automatización prepara, la persona decide.",
        ],
      },
    ],
  },
};
