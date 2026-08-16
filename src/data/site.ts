/**
 * Site-wide identity and contact details.
 *
 * This is the one file to edit when your name, tagline, or links change —
 * every page, the SEO metadata, and the JSON-LD read from here.
 */

export const site = {
  /** Shown in the header, the browser tab, and OG metadata. */
  name: 'Ben',

  /** Used for the JSON-LD `Person` and the `author` meta tag. */
  author: 'Ben',

  /** One line, under 60 characters. This is the hero subtitle. */
  role: '軟體工程師',

  /**
   * The home page meta description. Aim for 80–155 characters — this is the
   * grey text Google shows under your link.
   */
  description:
    'Ben 的專案作品集。全自動短影音產線、量化策略證偽系統、純裝置端 AI 的 iOS App —— 收錄我實際做出來的軟體專案，並標註每個專案的真實狀態。',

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
