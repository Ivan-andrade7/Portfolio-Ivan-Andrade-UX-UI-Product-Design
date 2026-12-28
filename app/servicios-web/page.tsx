import type { Metadata } from "next";
import ServicesLanding from "@/components/services/ServicesLanding";
export const metadata: Metadata = {
  title: "Servicios web | Iván Andrade",
  description: "Webs con pedidos conectadas a un sistema de gestión, landings, sitios y portfolios, mantenimiento mensual y diseño UX/UI para equipos de producto.",
  robots: { index: true, follow: true },
  alternates: { canonical: "https://portfolio-ivan-andrade-ux-ui-produc.vercel.app/servicios-web" },
  openGraph: { type: "website", locale: "es_AR", title: "Servicios web | Iván Andrade", description: "Webs con pedidos conectadas a un sistema de gestión, landings, sitios y portfolios, mantenimiento mensual y diseño UX/UI para equipos de producto.", url: "https://portfolio-ivan-andrade-ux-ui-produc.vercel.app/servicios-web" },
  twitter: { card: "summary", title: "Servicios web | Iván Andrade", description: "Webs con pedidos conectadas a un sistema de gestión, landings, sitios y portfolios, mantenimiento mensual y diseño UX/UI para equipos de producto." }
};
export default function ServicesWebPage() { return <ServicesLanding />; }
