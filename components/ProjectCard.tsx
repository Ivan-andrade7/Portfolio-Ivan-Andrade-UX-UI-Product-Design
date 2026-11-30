import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ResilientImage from "@/components/ResilientImage";

export interface ProjectImages { image: string; treatment?: "screen" | "device" }
export interface Project {
  id: string;
  index: string;
  category: string;
  nature: string;
  title: string;
  tags: string[];
  longDesc: string;
  role: string;
  decision?: string;
  images: ProjectImages;
}

export default function ProjectCard({ project, featured = false, compact = false, context = "home", href, ctaLabel = "Ver caso", chipLabel }: { project: Project; featured?: boolean; compact?: boolean; context?: string; href?: string; ctaLabel?: string; chipLabel?: string }) {
  const titleId = `${context}-project-${project.id}`, metaId = `${context}-project-meta-${project.id}`;
  return (
    <Link href={href ?? `/proyectos/${project.id}`} data-spotlight data-cursor-chip data-cursor-label={chipLabel} aria-labelledby={titleId} aria-describedby={metaId} className={`home-project${featured ? " home-project-featured" : ""}${compact ? " home-project-compact" : ""}`}>
      <div className="home-project-media">
      <span className="home-project-plate home-project-plate-back" aria-hidden="true" />
      <span className="home-project-plate" aria-hidden="true" />
      <div className={`home-project-image${project.images.treatment === "screen" ? " home-project-screen" : project.images.treatment === "device" ? " home-project-device" : ""}`}>
        <ResilientImage src={project.images.image} alt={`Vista del proyecto ${project.title}`} fill className="object-cover" sizes={featured ? "(max-width: 767px) 100vw, 55vw" : "(max-width: 767px) 100vw, 50vw"} />
        {!compact && <span className="home-project-index" aria-hidden>{project.index}</span>}
        <span className="spot-ring" aria-hidden="true"><span className="spot-light" /></span>
      </div>
      {!compact && <span className="home-project-float" aria-hidden="true">{project.nature}</span>}
      </div>
      <div className="home-project-content">
        <div id={metaId} className="home-project-meta"><span>{project.category}</span><span>{project.nature}</span></div>
        <h3 id={titleId}>{project.title}<ArrowUpRight size={24} aria-hidden /></h3>
        {project.decision && !compact && <p className="home-project-decision"><span>Decisión de diseño</span>{project.decision}</p>}
        <p className="home-project-desc">{project.longDesc}</p>
        {!compact && <ul className="home-project-tags" aria-label="Temas del proyecto">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>}
        <div className="home-project-bottom"><span>{project.role}</span><span className="home-text-link">{ctaLabel} <ArrowUpRight size={16} aria-hidden /></span></div>
      </div>
    </Link>
  );
}
