"use client";

import { CASE_SEQUENCE } from "@/lib/case-navigation";
import { getCaseMeta, roleLabel } from "@/lib/case-meta";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Command, Copy, ExternalLink, Search, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

type CommandAction = {
  id: string;
  label: string;
  category: string;
  href?: string;
  tag?: string;
  external?: boolean;
  /** Nombre de ventana: reutiliza la pestaña con ese nombre en lugar de abrir otra (sin noopener). */
  windowName?: string;
  copy?: string;
};

const ACTION_RECORDS: CommandAction[] = [
  { id: "home", label: "Inicio", category: "Secciones", href: "/#inicio" },
  { id: "projects", label: "Proyectos", category: "Secciones", href: "/#proyectos", tag: "UX/UI · Product Design" },
  { id: "about", label: "Sobre mí", category: "Secciones", href: "/#sobre-mi" },
  { id: "experience", label: "Experiencia", category: "Secciones", href: "/#experiencia" },
  { id: "education", label: "Formación", category: "Secciones", href: "/#educacion" },
  { id: "contact", label: "Contacto", category: "Secciones", href: "/#contactos" },
  { id: "gaara", label: "Gaara — Web de pedidos", category: "Casos de estudio", href: "/proyectos/gaara", tag: "Trabajo real · Diseño y desarrollo" },
  { id: "sistema-gestion", label: "Sistema de gestión comercial", category: "Casos de estudio", href: "/proyectos/sistema-gestion", tag: "Producto propio · En producción" },
  { id: "freelancer-crm", label: "Freelancer CRM", category: "Casos de estudio", href: "/proyectos/freelancer-crm", tag: "Producto propio · Diplomatura UBA" },
  { id: "panel-decisiones", label: "Panel de decisiones", category: "Casos de estudio", href: "/proyectos/panel-decisiones", tag: "Producto propio · IA con aprobación" },
  { id: "garden-ads", label: "GardenAds — Attribution & Tracking Health", category: "Casos de estudio", href: "/proyectos/garden-ads", tag: "Analytics SaaS" },
  { id: "fintech", label: "Fintech PYME — Plataforma de Créditos B2B", category: "Casos de estudio", href: "/proyectos/fintech", tag: "Fintech" },
  { id: "multi-brand", label: "Multi-Brand Design System", category: "Casos de estudio", href: "/proyectos/multi-brand", tag: "Design System" },
  { id: "crm", label: "ChatCRM — CRM para PyMEs", category: "Casos de estudio", href: "/proyectos/crm", tag: "Startup CRM · conversaciones · contactos" },
  { id: "trainit", label: "TrainiT — Gestión de Proyectos", category: "Casos de estudio", href: "/proyectos/trainit", tag: "Práctica formativa · UI Components · PGT" },
  { id: "nodo", label: "NODO Arquitectura", category: "Casos de estudio", href: "/proyectos/nodo", tag: "Diseño web" },
  { id: "fellowship", label: "Fellowship / No Country", category: "Casos de estudio", href: "/proyectos/fellowship", tag: "Diseño web · Trabajo real" },
  { id: "copy-email", label: "Copiar correo de contacto", category: "Acciones", copy: "ivanandradeuxui@gmail.com", tag: "Email" },
  { id: "services-web", label: "Servicios web", category: "Enlaces", href: "/servicios-web", windowName: "ivan-servicios-web", tag: "Diseño e implementación web" },
  { id: "linkedin", label: "Abrir perfil de LinkedIn", category: "Enlaces", href: "https://www.linkedin.com/in/ivan-andrade-uxui/", external: true },
  { id: "cv", label: "Descargar CV actualizado", category: "Acciones", href: "/cv/Iván Andrade - Product Designer UX UI.pdf", tag: "PDF" },
];

const ACTIONS: CommandAction[] = [
  ...ACTION_RECORDS.filter(action => action.category === "Secciones"),
  ...CASE_SEQUENCE.map(item => {
    const action = ACTION_RECORDS.find(action => action.category === "Casos de estudio" && action.id === item.slug);
    if (!action) throw new Error(`Missing case command: ${item.slug}`);
    return action;
  }),
  ...ACTION_RECORDS.filter(action => action.category !== "Secciones" && action.category !== "Casos de estudio"),
];

const PREVIEW_IMAGE: Record<string, string> = {
  gaara: "/projects/propios/gaara-card-1200.webp",
  "sistema-gestion": "/projects/propios/sistema-gestion-card-1200.webp",
  "freelancer-crm": "/projects/propios/freelancer-crm-card-1200.webp",
  "panel-decisiones": "/projects/propios/panel-decisiones-card-1200.webp",
  fintech: "/projects/devices/fintech-card-dos-caminos-8ea8197a452a.webp",
  "garden-ads": "/projects/devices/garden-ads-card-1200.webp",
  crm: "/projects/devices/crm-card-1200.webp",
  "multi-brand": "/projects/devices/multi-brand-card-1200.webp",
  trainit: "/projects/devices/trainit-card-1200.webp",
  nodo: "/projects/devices/nodo-card-sistema-1200.webp",
  fellowship: "/projects/devices/fellowship-card-1200.webp",
};

/** Panel de vista previa del resultado seleccionado: solo datos que ya existen en el sitio. */
function CommandPreview({ action }: { action?: CommandAction }) {
  if (!action) return <div className="command-preview" aria-hidden="true" />;
  const image = PREVIEW_IMAGE[action.id];
  if (image) {
    const meta = getCaseMeta(action.id);
    return (
      <div className="command-preview" aria-hidden="true">
        <div className="command-preview-media"><img src={image} alt="" width={1200} height={750} loading="lazy" /></div>
        <p className="command-preview-kicker">{meta.nature}</p>
        <p className="command-preview-title">{action.label}</p>
        <p className="command-preview-role">{roleLabel(meta)}</p>
        {meta.decision && <p className="command-preview-decision"><span>Decisión central</span>{meta.decision}</p>}
      </div>
    );
  }
  const detail = action.copy ? action.copy : action.windowName ? "Se abre en su propia pestaña." : action.external ? "Se abre en otra pestaña." : action.category === "Secciones" ? "Salta a esa sección del portfolio." : action.tag ?? "";
  return (
    <div className="command-preview" aria-hidden="true">
      <p className="command-preview-kicker">{action.category}</p>
      <p className="command-preview-title">{action.label}</p>
      {detail && <p className="command-preview-role">{detail}</p>}
    </div>
  );
}

function openCommandMenu() {
  window.dispatchEvent(new Event("portfolio:open-command-menu"));
}

export function CommandMenuTrigger() {
  return (
    <button
      type="button"
      onClick={openCommandMenu}
      aria-label="Abrir navegación rápida"
      className="hidden xl:flex items-center gap-2 h-8 px-3 portfolio-action border border-[var(--border-default)] text-[14px] font-semibold leading-5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-colors focus-visible:outline-none focus-visible:shadow-[0_0_0_4px_var(--focus-ring)]"
    >
      <Search size={16} />
      Buscar
      <kbd className="ml-1 rounded border border-[var(--border-default)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--text-tertiary)]">⌘K</kbd>
    </button>
  );
}

export default function CommandMenu() {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [rendered, setRendered] = useState(false); // sigue montado mientras corre la animación de salida
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const filteredActions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return ACTIONS;
    return ACTIONS.filter((action) =>
      [action.label, action.category, action.tag].filter(Boolean).some((value) => value!.toLowerCase().includes(normalizedQuery)),
    );
  }, [query]);

  useEffect(() => {
    function handleGlobalKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsOpen((current) => {
          if (!current) {
            returnFocusRef.current = document.activeElement as HTMLElement;
          }
          return !current;
        });
      }
      if (event.key === "Escape") closeMenu();
    }

    function handleOpenRequest() {
      returnFocusRef.current = document.activeElement as HTMLElement;
      setIsOpen(true);
    }

    window.addEventListener("keydown", handleGlobalKeyDown);
    window.addEventListener("portfolio:open-command-menu", handleOpenRequest);
    return () => {
      window.removeEventListener("keydown", handleGlobalKeyDown);
      window.removeEventListener("portfolio:open-command-menu", handleOpenRequest);
    };
  }, []);

  useEffect(() => {
    if (isOpen) { setRendered(true); return; }
    if (!rendered) return;
    // La duración sale del token --motion-duration-exit: una sola fuente para CSS y para el desmontaje.
    const exit = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--motion-duration-exit")) || 160;
    const timer = window.setTimeout(() => setRendered(false), exit + 40);
    return () => window.clearTimeout(timer);
  }, [isOpen, rendered]);

  useEffect(() => {
    if (!isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setCopied(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex((current) => Math.min(current, Math.max(filteredActions.length - 1, 0)));
  }, [filteredActions.length]);

  useEffect(() => {
    if (isOpen) dialogRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [isOpen, selectedIndex, query]);

  function closeMenu() {
    setIsOpen(false);
    requestAnimationFrame(() => returnFocusRef.current?.focus());
  }

  async function executeAction(action: CommandAction) {
    if (action.copy) {
      try {
        await navigator.clipboard.writeText(action.copy);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      } catch {
        setCopied(false);
      }
      return;
    }

    if (!action.href) return;
    if (action.windowName) {
      window.open(action.href, action.windowName);
    } else if (action.external) {
      window.open(action.href, "_blank", "noopener,noreferrer");
    } else if (action.href !== pathname) {
      router.push(action.href);
    }
    closeMenu();
  }

  function handleInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((current) => filteredActions.length ? (current + 1) % filteredActions.length : 0);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex((current) => filteredActions.length ? (current - 1 + filteredActions.length) % filteredActions.length : 0);
    } else if (event.key === "Enter" && filteredActions[selectedIndex]) {
      event.preventDefault();
      void executeAction(filteredActions[selectedIndex]);
    }
  }

  useEffect(() => {
    if (!isOpen) return;
    function trapFocus(event: KeyboardEvent) {
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button, input, [href]"));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    window.addEventListener("keydown", trapFocus);
    return () => window.removeEventListener("keydown", trapFocus);
  }, [isOpen]);

  return (
    <>
      {rendered && createPortal(
        <div
          className="portfolio-home command-overlay fixed inset-0 z-[60] flex items-start justify-center px-4 backdrop-blur-sm"
          role="presentation"
          data-state={isOpen ? "open" : "closed"}
          inert={!isOpen}
          onMouseDown={(event) => { if (event.target === event.currentTarget) closeMenu(); }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="command-menu-title"
            className="command-dialog flex w-full max-w-4xl flex-col overflow-hidden border border-[var(--border-default)] bg-[var(--bg-primary)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-default)] px-4 py-3">
              <Search size={18} className="shrink-0 text-[var(--text-tertiary)]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => { setQuery(event.target.value); setSelectedIndex(0); }}
                onKeyDown={handleInputKeyDown}
                placeholder="Buscar secciones, casos o acciones…"
                aria-label="Buscar en el portfolio"
                role="combobox"
                aria-autocomplete="list"
                aria-expanded="true"
                aria-controls="command-results"
                aria-activedescendant={filteredActions[selectedIndex] ? `command-${filteredActions[selectedIndex].id}` : undefined}
                className="min-w-0 flex-1 bg-transparent text-[16px] leading-7 text-[var(--text-primary)] outline-none placeholder:text-[var(--text-placeholder)]"
              />
              <kbd className="hidden rounded border border-[var(--border-default)] px-2 py-1 text-[12px] text-[var(--text-tertiary)] sm:inline-flex">Esc</kbd>
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Cerrar navegación rápida"
                className="flex size-11 shrink-0 items-center justify-center portfolio-action text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
              >
                <X size={18} aria-hidden />
              </button>
            </div>

            <div id="command-menu-title" className="sr-only">Navegación rápida del portfolio</div>
            <div className="command-body">
            <div id="command-results" className="command-results max-h-[min(60vh,480px)] overflow-y-auto p-2" role="listbox" aria-label="Resultados de navegación">
              {filteredActions.length === 0 ? (
                <p className="px-4 py-8 text-center text-[14px] text-[var(--text-tertiary)]">No se encontraron resultados.</p>
              ) : filteredActions.map((action, index) => {
                const isSelected = index === selectedIndex;
                const isCopied = action.copy && copied;
                return (
                  <button
                    key={action.id}
                    id={`command-${action.id}`}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setSelectedIndex(index)}
                    onClick={() => void executeAction(action)}
                    className={`command-option flex w-full items-center justify-between gap-4 px-3 py-3 text-left transition-colors ${isSelected ? "bg-[var(--bg-secondary)]" : "hover:bg-[var(--bg-secondary)]"}`}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-default)] text-[var(--text-accent)]">
                        {isCopied ? <Check size={16} /> : action.copy ? <Copy size={16} /> : action.external ? <ExternalLink size={16} /> : <Command size={16} />}
                      </span>
                      <span className="flex min-w-0 flex-col gap-0.5">
                        <span className="command-option-label text-[14px] font-semibold leading-5 text-[var(--text-primary)]">{isCopied ? "Correo copiado" : action.label}</span>
                        <span className="truncate text-[12px] leading-4 text-[var(--text-tertiary)]">{action.category}</span>
                      </span>
                    </span>
                    {action.tag && <span className="command-option-tag shrink-0 rounded border border-[var(--border-default)] px-2 py-1 text-[11px] font-semibold text-[var(--text-tertiary)]">{action.tag}</span>}
                  </button>
                );
              })}
            </div>
            <CommandPreview action={filteredActions[selectedIndex]} />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-default)] px-4 py-3 text-[12px] text-[var(--text-tertiary)]">
              <span><kbd className="rounded border border-[var(--border-default)] px-1.5 py-0.5">↑↓</kbd> navegar · <kbd className="rounded border border-[var(--border-default)] px-1.5 py-0.5">↵</kbd> abrir</span>
              <span>Ctrl K / ⌘K</span>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
