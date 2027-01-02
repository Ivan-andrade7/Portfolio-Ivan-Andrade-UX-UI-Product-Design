import type { MetadataRoute } from "next";
import { CASE_META } from "@/lib/case-meta";
import { COMMERCIAL_CASES } from "@/lib/commercial-cases";

const BASE_URL = "https://portfolio-ivan-andrade-ux-ui-produc.vercel.app";
// Se evalúa en cada build: refleja el último despliegue en lugar de una fecha fija.
const LAST_MODIFIED = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE_URL, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE_URL}/servicios-web`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.7 },
    ...CASE_META.map(({ slug }) => ({
      url: `${BASE_URL}/proyectos/${slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...COMMERCIAL_CASES.map(({ slug }) => ({
      url: `${BASE_URL}/servicios-web/proyectos/${slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
