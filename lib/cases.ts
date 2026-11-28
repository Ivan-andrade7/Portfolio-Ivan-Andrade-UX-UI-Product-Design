// Tipos compartidos de los casos. Los datos viven en lib/case-meta.ts y en los editoriales de cada caso.

export interface Screen {
  src: string;
  width: number;
  height: number;
  name: string;
  task: string;
  decision: string;
  alt: string;
  role?: "key" | "flow" | "comparison" | "gallery";
  // Override explícito y puntual del recorte en el escenario principal del carrusel.
  // Si se omite, se deriva de width/height (portrait → cover; landscape → contain).
  fit?: "contain" | "cover";
  // Solo aplica cuando fit="cover". Si se omite, se usa "center top" (portrait) o "center center" (landscape).
  objectPosition?: string;
}

export interface NavItem {
  slug: string;
  title: string;
  role: string;
}

