import { ArrowUpRight } from "lucide-react";

/*
 * Cada recorrido vive en su propia pestaña con nombre (ver WindowName). El enlace usa ese nombre como
 * `target`, sin `noopener`, para que el navegador reutilice la pestaña si ya está abierta en lugar de
 * duplicarla. Es el mismo sitio, así que no hay origen externo que proteger.
 */
const DESTINATIONS = {
  services: { label: "Servicios web", href: "/servicios-web", windowName: "ivan-servicios-web" },
  portfolio: { label: "Portfolio", href: "/", windowName: "ivan-portfolio" },
};

/** Acceso directo entre el portfolio y los servicios web: un enlace, sin panel intermedio. */
export default function CrossJourneyAccess({ destination, compact = false, onNavigate }: { destination: keyof typeof DESTINATIONS; compact?: boolean; onNavigate?: () => void }) {
  const target = DESTINATIONS[destination];
  return <a href={target.href} target={target.windowName} className={`cross-access-link${compact ? " cross-access-link-compact" : ""}`} onClick={onNavigate}>{target.label}<ArrowUpRight size={16} aria-hidden /><span className="sr-only"> (se abre en su propia pestaña)</span></a>;
}
