/**
 * Public project showcase.
 *
 * This list is EMPTY on purpose, and the site renders correctly that way — the
 * home page shows a short note instead of a card grid, and no project pages are
 * generated.
 *
 * The bar for adding an entry, all three required:
 *
 *   1. The repository is public. A card that links nowhere is fine; a card
 *      linking to a 404 is worse than no card at all.
 *   2. Nothing in the copy is confidential — no internal metrics, no revenue
 *      or strategy detail, no unreleased product name, no client material.
 *   3. The name is cleared, if it is a product. Publishing a name before the
 *      domain, package registries, GitHub org, and trademark classes have been
 *      checked gives it away to whoever is watching.
 *
 * Add one object here and its card, its page at /projects/<slug>/, and its
 * sitemap entry all appear. No other file needs touching.
 */

export type ProjectStatus = 'live' | 'building' | 'paused' | 'archived';

export const statusLabel: Record<ProjectStatus, string> = {
  live: 'Live',
  building: 'In development',
  paused: 'Paused',
  archived: 'Archived',
};

export interface Project {
  /** URL segment: /projects/<slug>/ */
  slug: string;
  name: string;
  /** One line for the card. Keep it short. */
  tagline: string;
  /** Two or three sentences. Shown on the card and as the page lede. */
  summary: string;
  /** Body paragraphs for the detail page. `**bold**` is supported. */
  body: string[];
  /** The numbers worth showing. Keep to three — more reads as padding. */
  metrics: { value: string; label: string }[];
  /** What it is actually built with. */
  stack: string[];
  status: ProjectStatus;
  /** Displayed as the timeline marker on the card. */
  period: string;
  /** Public repository URL. Required in practice — see rule 1 above. */
  repo?: string;
  /** Anything a stranger can click and verify for themselves. */
  demo?: { url: string; label: string };
  /** Featured projects lead the grid. */
  featured?: boolean;
}

export const projects: Project[] = [];

/** Featured first, then the rest, each group keeping its declared order. */
export const sortedProjects = [
  ...projects.filter((p) => p.featured),
  ...projects.filter((p) => !p.featured),
];
