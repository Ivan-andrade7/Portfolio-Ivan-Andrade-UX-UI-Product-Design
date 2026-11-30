import "../home.css";
import "./services.css";
import { HomeNavbar, HomeFooter } from "@/components/HomeChrome";
import ScrollReveal from "@/components/ScrollReveal";
import PointerSpotlight from "@/components/PointerSpotlight";
import WindowName from "@/components/WindowName";
export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <div className="portfolio-home services-web"><WindowName name="ivan-servicios-web" /><HomeNavbar servicesMode /><ScrollReveal /><PointerSpotlight />{children}<HomeFooter servicesMode /></div>;
}
