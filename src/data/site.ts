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

/**
 * Privacy-friendly analytics.
 *
 * Leave `goatcounter` empty and **no script tag is emitted at all** — the site
 * stays at zero runtime JavaScript. Filling it in costs about 3.4 KB.
 *
 * To enable: create a free site at https://www.goatcounter.com (free for
 * personal use), then put the subdomain code here — the `xxx` from
 * `https://xxx.goatcounter.com`.
 *
 * GoatCounter was chosen over Google Analytics deliberately. Measured, gzipped:
 * GoatCounter is 3.4 KB and GA4's gtag.js is 149 KB — more than this entire
 * site, assets included. GoatCounter also sets no cookies and honours Do Not
 * Track, so it needs no consent banner.
 */
export const analytics: { goatcounter: string } = {
  goatcounter: '',
};
