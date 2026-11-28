import type { Metadata } from "next";
import ServicesLanding from "@/components/services/ServicesLanding";
export const metadata: Metadata = {
  title: "Servicios web | Iván Andrade",
  description: "Diseño UX/UI y sistemas de diseño, landings y sitios web, tiendas online, automatización y paneles a medida.",
  robots: { index: true, follow: true },
  alternates: { canonical: "https://portfolio-ivan-andrade-ux-ui-produc.vercel.app/servicios-web" },
  openGraph: { type: "website", locale: "es_AR", title: "Servicios web | Iván Andrade", description: "Diseño UX/UI y sistemas de diseño, landings y sitios web, tiendas online, automatización y paneles a medida.", url: "https://portfolio-ivan-andrade-ux-ui-produc.vercel.app/servicios-web" },
  twitter: { card: "summary", title: "Servicios web | Iván Andrade", description: "Diseño UX/UI y sistemas de diseño, landings y sitios web, tiendas online, automatización y paneles a medida." }
};
export default function ServicesWebPage() { return <ServicesLanding />; }
