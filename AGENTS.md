<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Contexto del proyecto Portfolio

Este repositorio contiene la implementacion del sitio del portfolio. La documentacion general, narrativa, evidencia y criterios de publicacion se mantienen en la carpeta canonica:

`%USERPROFILE%\OneDrive\Documentos\ChatGPT\Portfolio` (escritorio: `C:\Users\Ivan\…`; notebook: `C:\Users\ivana\…`)

Antes de modificar el sitio:

1. Lee el `AGENTS.md`, `README.md` y `contexto.md` de la carpeta canonica de Portfolio.
2. Revisa los archivos del repositorio y conserva la fuente de verdad adecuada: codigo aqui; estrategia, evidencia y claims en la carpeta documental.
3. No inventes metricas, experiencia, estados ni resultados.
4. Verifica el resultado en el navegador despues de cambios visuales o funcionales.

No copies la carpeta documental dentro de este repositorio. La relacion entre ambas se mantiene mediante este contexto y sus rutas canonicas.

## Flujo Dual-PC (obligatorio para Claude Code y Codex)

Decidido por Iván el 08/12/2026. Equipos: `IVANANDRADE` (escritorio, `C:\Users\Ivan`) e `IVAN` (notebook, `C:\Users\ivana`). Referencia: `OneDrive\Claude\00-Sistema\PROTOCOLO-DUAL-PC-E-IA.md`. Si algo de esta sección choca con `CLAUDE.md`, se aplica la regla más restrictiva y se avisa a Iván.

### 1. Inicio de sesión (antes de tocar código)
1. Ejecutar `hostname`, `git branch --show-current` y `git status`. Rama esperada: `main`. Si es otra, avisar y no cambiar de rama sin pedido de Iván.
2. Si el working tree está limpio, ejecutar `git pull --ff-only` sin preguntar, para traer lo subido desde la otra PC. Si hay cambios sin commitear, listarlos y preguntar antes del pull. Si el pull no puede avanzar en modo fast-forward, detenerse y avisar: no hacer merge, rebase, stash ni reset por cuenta propia.
3. Leer `ESTADO.md` completo y mostrarle a Iván un resumen de 3 líneas (último bloque cerrado, estado actual y próximo paso) antes de arrancar.

### 2. Entorno local por equipo
- Nunca versionar `.env.local`, `.claude/`, `.claudeignore`, `.local/` ni `_pg-local/`, aunque `.gitignore` no los cubra.
- Este repositorio no usa base de datos local ni variables especiales por equipo. Las rutas de la carpeta canónica de arriba son de `IVANANDRADE`; en `IVAN` comprobar que existan antes de usarlas.

### 3. Cierre de bloque («cerramos bloque»)
Reemplaza la regla de cierre anterior. Se aplica cuando Iván escribe «cerramos bloque», pide cerrar la sesión o al terminar una funcionalidad:
1. Actualizar `ESTADO.md` en la raíz con: fecha y hora, equipo (`hostname`), qué se completó, archivos modificados, decisiones técnicas o de diseño, commits realizados, estado de tests, lint y build (cuáles se corrieron y cuáles no) y el próximo paso exacto.
2. Ejecutar `git status` y `git diff --stat` y revisar el diff buscando secretos (claves, tokens, contraseñas, cadenas de conexión) y archivos o carpetas locales de la lista de arriba. Si aparece alguno, detenerse y avisar.
3. Mostrarle a Iván la lista exacta de archivos a incluir, la rama, el remoto y el mensaje de commit propuesto, y pedir una única confirmación explícita.
4. Solo con esa confirmación, escrita por Iván en ese mismo cierre y después de ver la propuesta: `git add` de esos archivos por nombre (nunca `git add -A` ni `git add .`), `git commit` y `git push` de la rama actual a `origin`. La confirmación vale solo para ese commit; nunca se da por adelantado ni se reutiliza. Sin confirmación no hay commit ni push.
5. Mostrar el resultado: `git log -1 --oneline` y `git status` con la rama igual al remoto.
