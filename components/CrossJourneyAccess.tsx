import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const DESTINATIONS = {
  services: { label: "Servicios web", href: "/servicios-web" },
  portfolio: { label: "Portfolio", href: "/" },
};

/** Acceso directo entre el portfolio y los servicios web: un enlace, sin panel intermedio. */
export default function CrossJourneyAccess({ destination, compact = false, onNavigate }: { destination: keyof typeof DESTINATIONS; compact?: boolean; onNavigate?: () => void }) {
  const target = DESTINATIONS[destination];
  return <Link href={target.href} className={`cross-access-link${compact ? " cross-access-link-compact" : ""}`} onClick={onNavigate}>{target.label}<ArrowUpRight size={16} aria-hidden /></Link>;
}
