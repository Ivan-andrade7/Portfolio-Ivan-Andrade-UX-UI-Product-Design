import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const DESTINATIONS = {
  services: { label: "Servicios web", href: "/servicios-web", newTab: true },
  portfolio: { label: "Portfolio", href: "/", newTab: false },
};

/**
 * Acceso directo entre el portfolio y los servicios web: un enlace, sin panel intermedio.
 * Servicios web siempre abre en una pestaña aparte para que el portfolio siga abierto.
 */
export default function CrossJourneyAccess({ destination, compact = false, onNavigate }: { destination: keyof typeof DESTINATIONS; compact?: boolean; onNavigate?: () => void }) {
  const target = DESTINATIONS[destination];
  const className = `cross-access-link${compact ? " cross-access-link-compact" : ""}`;
  if (target.newTab) {
    return <a href={target.href} className={className} target="_blank" rel="noopener noreferrer" onClick={onNavigate}>{target.label}<ArrowUpRight size={16} aria-hidden /><span className="sr-only"> (se abre en otra pestaña)</span></a>;
  }
  return <Link href={target.href} className={className} onClick={onNavigate}>{target.label}<ArrowUpRight size={16} aria-hidden /></Link>;
}
