"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Download, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import CrossJourneyAccess from "@/components/CrossJourneyAccess";
import CommandMenu, { CommandMenuTrigger } from "@/components/CommandMenu";

const LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#educacion", label: "Formación" },
  { href: "#contactos", label: "Contacto" },
];
const SERVICES_LINKS = [{href:"#servicios",label:"Servicios"},{href:"#trabajos",label:"Trabajos"},{href:"#proceso",label:"Cómo trabajo"},{href:"#preguntas",label:"Preguntas"},{href:"#contacto",label:"Contacto"}];
const CV = "/cv/Iván Andrade - Product Designer UX UI.pdf";

function HomeLogo() {
  const { theme } = useTheme();
  return <span className="home-logo"><span className="home-logo-image"><Image src={theme === "light" ? "/brand/ivan-andrade-monogram-light.svg" : "/brand/ivan-andrade-monogram-dark.svg"} width={358} height={310} alt="" className="home-logo-mark" /></span><span>Iván Andrade<span className="home-logo-role">Product Design · UX/UI · Webs con IA</span></span></span>;
}

/** Logo: en servicios vuelve al portfolio en su propia pestaña; en el portfolio es el inicio de la misma pestaña. */
function BrandLink({ servicesMode }: { servicesMode: boolean }) {
  return servicesMode
    ? <a href="/" target="ivan-portfolio" aria-label="Iván Andrade · Portfolio (se abre en su propia pestaña)"><HomeLogo /></a>
    : <Link href="/" aria-label="Iván Andrade · Inicio"><HomeLogo /></Link>;
}

export function HomeNavbar({ caseMode: caseModeProp = false, servicesMode = false }: { caseMode?: boolean; servicesMode?: boolean }) {
  const pathname = usePathname();
  const caseMode = caseModeProp || (servicesMode && pathname !== "/servicios-web");
  const links = servicesMode ? SERVICES_LINKS : LINKS;
  const { theme, toggle } = useTheme();
  const [themeTouched, setThemeTouched] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [hovered, setHovered] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (caseMode) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(`#${entry.target.id}`);
    }, { rootMargin: "-15% 0px -65% 0px" });
    for (const link of links.filter(link => link.href.startsWith("#"))) { const section = document.querySelector(link.href); if (section) observer.observe(section); }
    const hero = document.getElementById("inicio");
    if (hero) observer.observe(hero);
    return () => observer.disconnect();
  }, [caseMode, servicesMode]);

  useEffect(() => {
    if (open) panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
  }, [open]);

  // Indicador deslizante (M4): una sola barra que viaja al ítem con hover/foco o, si no hay, al activo.
  // Se mide el ítem y se publican --nav-x / --nav-w; la barra solo usa transform.
  const indicatorTarget = hovered ?? active;
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const place = () => {
      const link = indicatorTarget ? nav.querySelector<HTMLElement>(`a[data-nav-href="${indicatorTarget}"]`) : null;
      if (!link || nav.offsetParent === null) { delete nav.dataset.indicator; return; }
      nav.style.setProperty("--nav-x", `${link.offsetLeft}px`);
      nav.style.setProperty("--nav-w", String(link.offsetWidth));
      if (!nav.dataset.indicator) {
        nav.dataset.indicator = "on";
        // La primera colocación no se anima: la transición se habilita dos cuadros después.
        requestAnimationFrame(() => requestAnimationFrame(() => { nav.dataset.indicatorReady = ""; }));
      }
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(nav);
    void document.fonts?.ready.then(place);
    return () => observer.disconnect();
  }, [indicatorTarget, servicesMode]);

  function navHref(href: string) { return caseMode && href.startsWith("#") ? `${servicesMode ? "/servicios-web" : "/"}${href}` : href; }
  function close() { setOpen(false); toggleRef.current?.focus(); }
  function navigate(href: string) {
    setOpen(false);
    if (caseMode || !href.startsWith("#")) return;
    setActive(href);
    requestAnimationFrame(() => {
      const section = document.querySelector<HTMLElement>(href);
      if (section) { section.tabIndex = -1; section.focus({ preventScroll: true }); }
    });
  }

  return <header className="home-header" onKeyDown={event => { if (event.key === "Escape" && open && !document.querySelector('[role="dialog"]')) { event.preventDefault(); close(); } }}>
    <a href="#contenido-principal" className="skip-link">Saltar al contenido principal</a>
    {!servicesMode && <CommandMenu />}
    <div className="home-container home-navbar">
      <BrandLink servicesMode={servicesMode} />
      <nav ref={navRef} className="home-desktop-nav" aria-label="Navegación principal" onPointerLeave={() => setHovered(null)} onBlur={() => setHovered(null)}>{links.map(link => <a key={link.href} href={navHref(link.href)} data-nav-href={link.href} onClick={() => navigate(link.href)} onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(link.href); }} onFocus={() => setHovered(link.href)} aria-current={active === link.href ? "location" : undefined}>{link.label}</a>)}<span className="home-nav-indicator" aria-hidden="true" /><CrossJourneyAccess destination={servicesMode ? "portfolio" : "services"} /></nav>
      <div className="home-nav-tools">
        {!servicesMode && <span className="home-search-trigger"><CommandMenuTrigger /></span>}
        {servicesMode && <span className="home-search-trigger home-search-slot" aria-hidden="true" inert><CommandMenuTrigger /></span>}
        <button type="button" onClick={() => { setThemeTouched(true); toggle(); }} className="home-icon-button" aria-label={theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}><span key={theme} className="home-theme-icon" data-animate={themeTouched}>{theme === "dark" ? <Sun size={19} aria-hidden /> : <Moon size={19} aria-hidden />}</span></button>
        {!servicesMode && <a href={CV} download className="home-nav-cv"><Download size={16} aria-hidden /><span>CV</span></a>}
        {servicesMode && <a href={navHref("#contacto")} className="home-nav-cv home-nav-cta" onClick={() => navigate("#contacto")}>Hablar</a>}
        <button ref={toggleRef} type="button" className="home-icon-button home-menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="home-mobile-nav" aria-label={open ? "Cerrar menú" : "Abrir menú"}>{open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}</button>
      </div>
    </div>
    <div ref={panelRef} id="home-mobile-nav" className="home-mobile-panel" data-state={open ? "open" : "closed"} inert={!open}>
     <div className="home-mobile-nav home-container">
      <nav aria-label="Navegación móvil">{links.map(link => <a key={link.href} href={navHref(link.href)} onClick={() => navigate(link.href)} aria-current={active === link.href ? "location" : undefined}>{link.label}<ArrowUpRight size={18} aria-hidden /></a>)}<CrossJourneyAccess destination={servicesMode ? "portfolio" : "services"} compact onNavigate={() => setOpen(false)} /></nav>
      {!servicesMode && <a href={CV} download className="home-text-link">Descargar CV <Download size={16} aria-hidden /></a>}
     </div>
    </div>
  </header>;
}

export function HomeFooter({ caseMode: caseModeProp = false, servicesMode = false }: { caseMode?: boolean; servicesMode?: boolean }) {
  const pathname = usePathname();
  const caseMode = caseModeProp || (servicesMode && pathname !== "/servicios-web");
  const links = servicesMode ? SERVICES_LINKS : LINKS;
  const prefix = caseMode ? (servicesMode ? "/servicios-web" : "/") : "";
  return <footer className="home-footer"><div className="home-container">
    <div className="home-footer-top"><BrandLink servicesMode={servicesMode} /><p>{servicesMode ? <>Webs, sistemas y mantenimiento para negocios.<br />Diseño propio, hecho en Chivilcoy.</> : <>UX/UI y Product Design.<br />Diseño y construcción web con IA.</>}</p><a href="#inicio" className="home-text-link">Volver arriba ↑</a></div>
    <div className="home-footer-links"><nav aria-label="Navegación del pie">{links.map(link => <a key={link.href} href={link.href.startsWith("#") ? `${prefix}${link.href}` : link.href}>{link.label}</a>)}{servicesMode ? <a href="/" target="ivan-portfolio">Portfolio<span className="sr-only"> (se abre en su propia pestaña)</span></a> : <a href="/servicios-web" target="ivan-servicios-web">Servicios web<span className="sr-only"> (se abre en su propia pestaña)</span></a>}</nav><nav aria-label="Perfiles y contacto"><a href="mailto:ivanandradeuxui@gmail.com">Email ↗</a><a href="https://www.linkedin.com/in/ivan-andrade-uxui/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="https://wa.me/5492346683761" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>{!servicesMode && <a href={CV} download>Descargar CV ↓</a>}</nav></div>
    <div className="home-footer-bottom"><span>© {new Date().getFullYear()} Iván Andrade</span><span>Chivilcoy, Provincia de Buenos Aires, Argentina · Diseño con criterio</span></div>
  </div></footer>;
}
