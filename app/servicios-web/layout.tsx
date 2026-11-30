import "../home.css";
import "./services.css";
import { HomeNavbar, HomeFooter } from "@/components/HomeChrome";
import ScrollReveal from "@/components/ScrollReveal";
import PointerSpotlight from "@/components/PointerSpotlight";
export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <div className="portfolio-home services-web"><HomeNavbar servicesMode /><ScrollReveal /><PointerSpotlight />{children}<HomeFooter servicesMode /></div>;
}
