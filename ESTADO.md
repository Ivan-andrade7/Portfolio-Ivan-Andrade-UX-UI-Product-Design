# ESTADO — Portfolio-rediseno-2026-11

Registro de cierre de bloques de este repositorio (ver la «Regla de cierre de bloque» al final de `AGENTS.md`). Cada bloque nuevo se agrega arriba del anterior.


## Bloque perfil coherente · 28/12/2026 · Claude (sesión en la nube, no en IVAN ni IVANANDRADE)

Rama local `perfil-coherente-2026-12-28` desde `main` en `1dfac23`. Commit y push de la rama con el sí de Iván del 28/12 («Subir a vista previa»); sin unir a `main` ni publicar.

**Segunda pasada · 28/12 mediodía (pedido de Iván del 28/12 10:49 ART)**
- Proyectos de la Home: la lista larga pasó a un recorrido (`components/ProjectExplorer.tsx`): filtros por tipo, un proyecto en escena con transición, flechas, contador y tira de miniaturas. Respeta movimiento reducido.
- Casos nuevos dentro del portfolio para Gaara, Sistema de gestión, Freelancer CRM y Panel de decisiones (`lib/own-cases-editorial.ts`, `components/OwnEditorialCase.tsx`), con la misma estructura de actos y navegación entre los 11 casos. Ya no enlazan a LinkedIn ni a la tienda.
- Tarjetas propias rehechas con monitor (y celular en Gaara) sobre fondo transparente, como las demás; sin la franja oscura. Capturas reales en `public/projects/propios/evidencia/`.
- Servicios: caso comercial de Gaara en `/servicios-web/proyectos/gaara`; «Tres formas de trabajar» reescrito para todos los servicios; pie sin «tiendas online».
- Sobre mí: el CRM figura como «que empiezo a usar», igual que en el «Acerca de» de LinkedIn (corregido el 28/12).
- Pendiente: capturas internas del sistema de gestión (hoy solo la pantalla de ingreso); la pantalla de ingreso en producción dice «Laboratorio local».

**Qué se hizo (pedido de Iván del 28/12 y textos aprobados el 27/12 en el doc «Presencia profesional»)**
- CV descargable reemplazado por el CV general del 28/12 (mismo nombre de archivo, así no cambian los enlaces).
- Portfolio: hero «Diseño productos digitales y los llevo a la web.», etiqueta y meta nuevas; Sobre mí con el texto de LinkedIn; experiencia freelance desde dic 2026; formación con Desarrollo Web en curso y la diplomatura aprobada con 9; grupo nuevo «Construido por mí» con Gaara, Sistema de gestión, Freelancer CRM y Panel de decisiones (imágenes en `public/projects/propios/`).
- /servicios-web: servicios en 4 grupos por tipo de cliente (negocios que venden, profesionales, mantenimiento, empresas), hero y bento nuevos, Gaara primero en Trabajos, pregunta frecuente de mantenimiento, opciones del formulario alineadas. Sin precios, como pidió Iván.

**Verificación**: `npx tsc --noEmit` y `npm run build` en verde el 28/12 (lint no corre: el repo no tiene eslint.config). Revisión visual en la vista previa de Vercel.

**Próximo paso**: con el sí de Iván, commit de estos archivos, push de la rama y revisión en la vista previa de Vercel antes de unir a `main`.

## Cierre de Etapa 1 · 07/12/2026 · Claude en IVANANDRADE (C:\Users\Ivan)

Fuente: `git branch -a -vv`, `git log --all` y `git show --stat` leídos en esta PC el 07/12/2026. No se ejecutaron build, tests ni navegador en este bloque.

**Ramas**
- Rama activa: `main`, en `ed4eb7f` y al día con `origin/main`.
- `servicios-web-v2` apunta al mismo commit que `main` (`ed4eb7f`): su trabajo ya está integrado.
- `ui-pro-max-v3` quedó en `f1d3cfe` (28/11/2026), 4 commits detrás de `main`; todo su contenido ya está en `main`.

**1) Qué se completó**
- Rediseño de Home, Hero y Bento:
  - `22d5cd7` (28/11): rediseño 2026-11 de Home, casos unificados, `/servicios-web`, Bloque 4 y certificados.
  - `9e4df3e` (28/11): pulido visual editorial, spotlight y microinteracciones nativas.
  - `f1d3cfe` (28/11): salto visual Bento, showcase multicapa y casos de estudio unificados en 4 actos (`CaseShell`, `CaseCompare`, `case-system.css`; se retiraron los CSS editoriales por caso).
  - `59a994e` (30/11): nivelación Bento, simetría del Hero (`components/Hero.tsx`, `lib/hero-composition.ts`) y apertura en pestaña nueva.
- Alineación de `/servicios-web`:
  - `f9ad5df` (30/11): pestañas con nombre (`WindowName`), hover multicapa y primeras vistas comerciales en `app/servicios-web/proyectos/[slug]`.
  - `ed4eb7f` (30/11): vistas comerciales Bento con explorador interactivo (`CaseExplorer`, `CaseStage`, `CaseDevices`).
- Casos comerciales: `lib/commercial-cases.ts` define dos casos, Fellowship («Landing para empresas · No Country») y NODO Arquitectura, que se ven en `/servicios-web/proyectos/fellowship` y `/servicios-web/proyectos/nodo`. Los casos de estudio completos siguen en `/proyectos/fellowship` y `/proyectos/nodo`.
- Formación: `7405b6d` (30/11) suma Prototipado con Figma y los nombres oficiales de los cursos.

**2) Archivos modificados en este bloque**
- `AGENTS.md`: regla de cierre al final, apuntando a este `ESTADO.md` en la raíz. Backup previo fuera del repo: `OneDrive\Claude\90-Transicion\2026-12-06-Reorganizacion\backups-agents-md\Portfolio-rediseno-2026-11__AGENTS.md.IVANANDRADE-antes-regla-ESTADO-2026-12-07.bak`.
- `ESTADO.md`: archivo nuevo, este.

**3) Decisiones técnicas y de diseño registradas**
- Stack: Next 16.2.9, React 19.2.4, Tailwind 4, TypeScript 5. Sitio estático, sin backend; el contacto abre un mailto.
- Tokens: fuente de verdad en `app/tokens.css` (decidido por Iván el 27/11/2026, según `CLAUDE.md`); sin valores hardcodeados.
- Casos de estudio con una estructura común de 4 actos en lugar de un CSS editorial por caso (`f1d3cfe`).
- Los casos comerciales viven aparte de los casos de estudio, con datos propios en `lib/commercial-cases.ts`.
- Estrategia, evidencia y narrativa viven fuera del repo, en la carpeta canónica que indica `AGENTS.md`.

**4) Próximo paso exacto**
1. Revisión final de `/servicios-web` y de sus vistas comerciales (`/servicios-web/proyectos/fellowship` y `/servicios-web/proyectos/nodo`) en 1440, 834 y 390.
2. Build de producción: `npx tsc --noEmit` y `npm run build`.
3. Deploy.

## Recomendaciones en pila 3D · 28/12 tarde
- Pedido de Iván (14:16 UTC): sección más chica, una tarjeta al frente y las otras dos detrás.
- Hecho: components/Testimonials.tsx con frase textual de cada recomendación, texto completo desplegable, flechas, números, deslizar y teclado; estilos .tq-* en app/home.css.
- En compu las de atrás se ven giradas a los costados; en celular se asoman por debajo (c556936).
- Comprobado en vista previa ngxho9vao (28/12): compu 1440 y celular 500. Rama perfil-coherente-2026-12-28, sin publicar.

## Controles de recomendaciones y Sobre mí · 28/12 mediodía
- Pedido de Iván (14:29 UTC): números y flechas no deben verse iguales; revisar Sobre mí y los tres principios, con efecto al pasar el mouse.
- Recomendaciones: números como pasos con línea a la izquierda; flechas redondas a la derecha, mismo estilo que el recorrido de proyectos.
- Sobre mí: el párrafo largo pasó a una lista de 4 productos con enlace a su caso; título fijo al bajar en pantallas grandes.
- Principios: textos en primera persona (el 03 suma construir con IA); al pasar el mouse crece la línea de arriba y se corren número y título.
- Commits 2350985 y 7d0fd11. La primera vista previa falló por la descarga de una fuente de Google en Vercel; la volví a armar sin cambios y salió bien.

## Cómo lo trabajo · 28/12 mediodía
- Pedido de Iván (14:52 UTC): analizar la sección y mejorarla.
- Hallazgos: no nombraba ninguna herramienta, faltaba desarrollo web y era la única sección sin número.
- Hecho: 4 grupos (Investigación y estructura, Interfaces y sistemas, Desarrollo web, IA y automatización) con sus herramientas, las mismas del CV; efecto al pasar el mouse; numeración 04 a 07 (Experiencia 05, Formación 06, Contacto 07). El inspector de tokens queda igual.
- CV general: la frase "uso a diario un CRM propio" pasó a "que empiezo a usar con mis proyectos freelance"; actualizado en el portfolio y en OneDrive (archivos -propuesta).

## Experiencia · 28/12 mediodía
- Pedido de Iván (15:09 UTC): ver si Experiencia conviene armarla de otra forma.
- Hallazgos: 7 entradas sueltas (4 eran simulaciones de No Country), fechas en formatos distintos, "UX UI" vs "UX/UI", subtítulo sin freelance, etiquetas definidas que no se mostraban.
- Hecho: línea de tiempo con 4 roles igual que el CV (freelance, Fellow, UX/UI Designer en simulaciones con 4 proyectos dentro, TrainiT); fechas mes y año; tipo de experiencia como etiqueta; cada proyecto lleva a su caso; título fijo al bajar.

## Formación · 28/12 mediodía
- Pedido de Iván (15:19 UTC): seguir con Formación.
- Hallazgos: dos columnas desbalanceadas (5 completados contra 1 en curso), Git antes que la diplomatura, 6 cursos de Coderhouse amontonados en un título con "|", la etiqueta "Completado" repetida bajo el título "Completado".
- Hecho: diplomatura destacada (nota 9, contenidos como en el CV, trabajo final Freelancer CRM con enlace); Desarrollo Web en curso con punto animado; cursos por institución como etiquetas que abren su certificado; mismo armado de dos columnas que Sobre mí y Experiencia.

## Cierre: llamado final, Contacto y pie · 28/12 mediodía
- Pedido de Iván (15:33 UTC): revisar el llamado final, Contacto y el pie.
- Llamado final: tenía un solo camino que llevaba a Contacto, que está justo debajo. Ahora tiene dos: equipos y reclutadores (Escribirme y Descargar CV) y negocios (Ver servicios web, en su propia pestaña).
- Contacto: queda igual (formulario que prepara el correo, canales y zona horaria).
- Pie: suma Servicios web y Descargar CV; el año se toma solo.

## Publicado · 28/12 12:42 ART
- Iván respondió «Publicar» (15:42 UTC). main avanzó de 1dfac23 a de1de26 sin forzar.
- Vercel: despliegue de producción dpl_4F6gucRNNd5JF9fHYaSPrw1imcB2 en READY.
- Comprobado en el navegador (28/12): inicio con el cierre nuevo, /servicios-web y el CV nuevo de una página en portfolio-ivan-andrade-ux-ui-produc.vercel.app.

## Landing de servicios por sección · 28/12 tarde (publicada 28/12 13:58 ART)
- Portada: Gaara como prueba real; tarjeta "Todo por escrito antes de empezar".
- Precios (Iván eligió mostrarlos): sistema Emprende 18.000 / Básico 28.000 / Intermedio 39.000 / Premium 55.000 por mes, alta $0 o $50.000; web con pedidos Simple 290.000 / Media 495.000 / Compleja desde 750.000 (incluye dejar el sistema andando); mantenimiento Cuidado 25.000 / Activo 45.000 / Prioritario 80.000 / a demanda.
- Regla de Iván (28/12): en la landing nada de ofertas, descuentos ni condiciones de contrato (inflación, validez, anticipo). Semana de prueba del sistema: se deja.
- Cómo trabajo: tres formas sin desplegables. Trabajos: suma el sistema de gestión. Repaso de preguntas, contacto y pie.
- Lectura como cliente sin conocimientos técnicos: bloque "¿Te pasa alguna de estas?" con 4 problemas y su solución; pasos, servicios y trabajos en lenguaje simple.
- Lectura como reclutador del portfolio: bien armado. Iván decidió NO sumar "Junior" al título (28/12): queda "Product Designer UX/UI".
- Publicado: main ad39308, deploy dpl_EMD3JfGPsHk2JH7sbb1J4sx8mRhF READY; /servicios-web comprobada en el sitio el 28/12 con el navegador en la nube (formulario activo).

## Tienda con pedidos por WhatsApp sin sistema · 28/12 (publicada 16:00 ART)
- Iván aprobó sumar una tienda sin sistema para quien no quiere el sistema (28/12). Simple hasta 40 productos $190.000; Media 41 a 150 productos $320.000. Pago único; cambios después por mantenimiento o a demanda; "si más adelante querés el sistema, conectamos tu tienda" (sin precio en la landing).
- Referencias de mercado leídas el 28/12: Ideas Web catálogo con pedido por WhatsApp desde $200.000 (con panel); Pablo Canelo $525.900 (hasta 30 productos); Faro Studio tienda $350.000–700.000 (mayo 2026); ElCatálogo $12.000/mes hecho por el dueño.
- Pendiente de decisión de Iván: cuánto cobrar al conectar una tienda sin sistema al sistema (propuesta: la diferencia, $100.000 en Simple).
- Cambios: precios en 2x2 (tienda, web con sistema, sistema, mantenimiento), servicio nuevo, bento, problema 1, pregunta "¿Necesito el sistema...?", opción del formulario.
- Publicado: main 29477b6, deploy dpl_H492L8vzVa5Bw2iw48YCguTc4936 READY; /servicios-web comprobada en el sitio el 28/12 con el navegador en la nube (formulario activo).

## Precios: sale el plan Emprende · 31/12 13:11 ART (notebook IVAN, Claude Code)
- Decisión de Iván (31/12): el sistema muestra solo los planes del 26/12: Básico 28.000 / Intermedio 39.000 / Premium 55.000 por mes. Se saca Emprende 18.000. Tiendas, webs con pedidos, alta y mantenimiento quedan igual.
- Archivo: components/services/ServicesLanding.tsx (una línea menos).
- Pruebas: next build correcto (incluye TypeScript). /servicios-web vista en local a 1440 y 390 px, sin desborde ni errores de consola. El proyecto no tiene lint ni tests.
- Iván autorizó publicar el 31/12 (13:11 ART).
- Próximo paso: Iván va a revisar los precios más adelante.

## Repaso completo del portfolio y la landing · 31/12 16:25 ART (notebook IVAN, Claude Code) · EN LOCAL, SIN COMMIT
- Pedido de Iván (31/12, 16:05): tener todo terminado y funcionando para probarlo la semana que viene.
- Corregido: el botón «Hablar» de los casos de servicios no llevaba a ningún lado (ahora abre el contacto); «Volver arriba» en esos casos; si alguien enviaba un formulario antes de que terminara de cargar la página, se recargaba y lo escrito quedaba en la dirección (ahora el botón se activa recién cuando está listo).
- Sumado: imagen de vista previa al compartir el portfolio, la landing y los tres casos de servicios; los tres casos en `sitemap.xml`; textos para compartir alineados con el título vigente.
- Propuesto, a revisar por Iván: las dos imágenes (`public/brand/compartir-portfolio.png` y `compartir-servicios.png`) y haber sacado del caso del sistema la frase sobre la «versión acotada» para emprendimientos, que describía el plan Emprende.
- Archivos: app/layout.tsx, app/sitemap.ts, app/servicios-web/page.tsx, app/servicios-web/proyectos/[slug]/page.tsx, components/HomeChrome.tsx, components/Contact.tsx, components/services/CommercialContact.tsx, lib/own-cases-editorial.ts y las dos imágenes.
- Pruebas: next build correcto (incluye TypeScript). 16 páginas en 1440, 834 y 390: sin desborde, imágenes rotas ni botones sin nombre. Enlaces internos y anclas bien. Formulario de servicios probado con el envío interceptado (no salió ningún mensaje); en el de inicio se probó solo la validación. CV descargable idéntico al CV general vigente. Sin lint ni tests: el proyecto no tiene.
- No comprobado: envío real del formulario; LinkedIn y un archivo de Figma (caso NODO) rechazan la revisión automática y hay que abrirlos a mano.
- Sigue pendiente: capturas internas del sistema con datos de demostración; «Laboratorio local» en su pantalla de ingreso (aparece también en la imagen para compartir el portfolio); precio de conectar una tienda al sistema.
- Próximo paso: revisión de Iván y, con su sí, commit, push y publicación.
