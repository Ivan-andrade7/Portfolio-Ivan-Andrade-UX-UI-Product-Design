import type { Metadata } from "next";
import ServicesLanding from "@/components/services/ServicesLanding";
export const metadata: Metadata = {
  title: "Servicios web | Iván Andrade",
  description: "Webs con pedidos conectadas a un sistema de gestión, landings, sitios y portfolios, mantenimiento mensual y diseño UX/UI para equipos de producto.",
  robots: { index: true, follow: true },
  alternates: { canonical: "https://portfolio-ivan-andrade-ux-ui-produc.vercel.app/servicios-web" },
  openGraph: { type: "website", locale: "es_AR", title: "Servicios web | Iván Andrade", description: "Webs con pedidos conectadas a un sistema de gestión, landings, sitios y portfolios, mantenimiento mensual y diseño UX/UI para equipos de producto.", url: "https://portfolio-ivan-andrade-ux-ui-produc.vercel.app/servicios-web", siteName: "Iván Andrade — Product Designer", images: [{ url: "/brand/compartir-servicios.png", width: 1200, height: 630, alt: "Servicios web de Iván Andrade: webs, tiendas y sistemas para negocios." }] },
  twitter: { card: "summary_large_image", images: ["/brand/compartir-servicios.png"], title: "Servicios web | Iván Andrade", description: "Webs con pedidos conectadas a un sistema de gestión, landings, sitios y portfolios, mantenimiento mensual y diseño UX/UI para equipos de producto." }
};
export default function ServicesWebPage() { return <ServicesLanding />; }
