import type { NavItem } from "./cases";
import { CASE_META, roleLabel } from "./case-meta";

// Secuencia circular única compartida por registros y rutas dedicadas. Derivada de case-meta.
export const CASE_SEQUENCE: readonly NavItem[] = CASE_META.map(meta => ({ slug: meta.slug, title: meta.navTitle, role: roleLabel(meta) }));

export function getCaseNavigation(slug: string): { prev: NavItem; next: NavItem } {
  const index = CASE_SEQUENCE.findIndex(item => item.slug === slug);
  if (index < 0) throw new Error(`Unknown case: ${slug}`);
  return { prev: CASE_SEQUENCE[(index + CASE_SEQUENCE.length - 1) % CASE_SEQUENCE.length], next: CASE_SEQUENCE[(index + 1) % CASE_SEQUENCE.length] };
}
