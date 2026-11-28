import { notFound } from "next/navigation";
import type { Metadata } from "next";
import FintechCase from "@/components/FintechCase";
import MultiBrandCase from "@/components/MultiBrandCase";
import PendingEditorialCase, { type PendingCaseSlug } from "@/components/PendingEditorialCase";
import { getCaseNavigation } from "@/lib/case-navigation";
import pendingCopy from "@/lib/pending-cases-editorial.json";
import multiBrandCopy from "@/lib/multi-brand-editorial.json";
import { fintechEditorial, fintechEvidence } from "@/lib/fintech-editorial";
import "../pending-cases-editorial.css";
import "../multi-brand-editorial.css";
import "../fintech-editorial.css";

// NODO y Fellowship tienen su propia ruta estática; acá viven los cinco casos editoriales.
const SLUGS = ["fintech", "garden-ads", "multi-brand", "crm", "trainit"] as const;
type Slug = (typeof SLUGS)[number];
const isSlug = (value: string): value is Slug => (SLUGS as readonly string[]).includes(value);

export function generateStaticParams() {
  return SLUGS.map(slug => ({ slug }));
}

function editorial(slug: Slug): { title: string; intro: string } {
  if (slug === "fintech") return { title: fintechEditorial.title, intro: fintechEditorial.intro };
  if (slug === "multi-brand") return { title: multiBrandCopy.title, intro: multiBrandCopy.intro };
  return pendingCopy[slug as PendingCaseSlug];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!isSlug(slug)) return {};
  const { title: rawTitle, intro } = editorial(slug);
  const title = `${rawTitle} — Iván Andrade`;
  const canonical = `/proyectos/${slug}`;
  const hero = `/projects/devices/${slug}-hero-1280.webp`;
  const images = slug === "fintech"
    ? [fintechEvidence.pyme, fintechEvidence.operation].map(asset => ({ url: asset.src, alt: asset.alt }))
    : [{ url: hero, alt: rawTitle }];
  return {
    title, description: intro, alternates: { canonical },
    openGraph: { type: "article", url: canonical, title, description: intro, siteName: "Iván Andrade — Product Designer", locale: "es_AR", images },
    twitter: { card: "summary_large_image", title, description: intro, images: images.map(image => image.url) },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isSlug(slug)) notFound();
  if (slug === "fintech") return <FintechCase {...getCaseNavigation(slug)} />;
  if (slug === "multi-brand") return <MultiBrandCase />;
  return <PendingEditorialCase slug={slug as PendingCaseSlug} />;
}
