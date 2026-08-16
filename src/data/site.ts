/**
 * Site-wide identity and contact details.
 *
 * This is the one file to edit when your name, role, or links change — every
 * page, the SEO metadata, and the JSON-LD read from here.
 */

export const site = {
  /** Shown in the header, the browser tab, and OG metadata. */
  name: 'Ben',

  /** Used for the JSON-LD `Person` and the `author` meta tag. */
  author: 'Ben',

  /** One line, under 60 characters. Sits under the hero headline. */
  role: 'Software Engineer',

  /**
   * The home page meta description. Aim for 80–155 characters — this is the
   * grey text Google shows under your link.
   *
   * Deliberately describes capabilities, not projects: the work itself lives
   * in private repositories and none of it belongs on a public page.
   */
  description:
    'Ben — software engineer. I build automation pipelines, quantitative research infrastructure, and on-device AI applications in Go, Python, and Swift.',

  /** The canonical origin. Must match `site` in astro.config.mjs. */
  url: 'https://beeeeen.github.io',

  /** Rendered as the footer link row. Remove any you do not want public. */
  links: {
    github: 'https://github.com/Beeeeen',
    /** Leave as an empty string to hide the link entirely. */
    email: 'a0921224417ben@gmail.com',
    linkedin: '',
  },
} as const;

export type Site = typeof site;
