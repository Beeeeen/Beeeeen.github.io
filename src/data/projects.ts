/**
 * Public project showcase.
 *
 * Public repositories only. If the list is ever emptied, the home page shows a
 * short note instead of a card grid and no project pages are generated.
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

export const projects: Project[] = [
  {
    slug: 'mcp-wtf',
    name: 'mcp-wtf',
    tagline: 'Diagnostics for MCP servers that will not connect',
    summary:
      'A command-line tool that starts every MCP server you have configured, keeps the errors the host application discards, and says what to fix.',
    body: [
      'When an MCP server fails, most AI applications report only that it could not connect. mcp-wtf launches each server the way its host would, or opens a real connection to a remote one, and turns the result into **a specific cause and a specific fix**: a missing command, a placeholder API key, a crash on startup, or log output corrupting the protocol channel.',
      'The same package covers two related jobs. **mcp-wtf cost** estimates how many context-window tokens each server adds to every request, and **mcp-wtf test** runs conformance checks for people building servers. Both are also available as GitHub Actions.',
    ],
    metrics: [
      { value: '10', label: 'Hosts read' },
      { value: '3', label: 'Tools' },
      { value: '0', label: 'Dependencies' },
    ],
    stack: ['TypeScript', 'Node.js', 'MCP', 'GitHub Actions'],
    status: 'live',
    period: '2026',
    repo: 'https://github.com/Beeeeen/mcp-wtf',
    demo: { url: 'https://www.npmjs.com/package/mcp-wtf', label: 'View on npm' },
    featured: true,
  },
  {
    slug: 'blindfold',
    name: 'Blindfold',
    tagline: 'Data analysis by an AI agent that never sees a row',
    summary:
      'An AI agent directs the analysis of a private file in your browser. The data stays in the tab, and the agent gets only approximate summaries.',
    body: [
      'The file is loaded into a database running inside the browser tab. The agent cannot write SQL. It fills in **narrow, structured requests**, and the page decides what may be answered.',
      'Small groups are suppressed, a little noise is added to figures, and columns that identify a person are sealed. A ledger shows the exact text of everything the agent was told. The test suite includes attacks that try to recover individual values, and it must pass before each deployment.',
      'On a one-million-row, 99 MB file, the slowest query in the benchmark took 1.09 seconds on a 12-core laptop.',
    ],
    metrics: [
      { value: '1M', label: 'Rows tested' },
      { value: '29 KB', label: 'Sent to agent' },
      { value: '0', label: 'Raw rows sent' },
    ],
    stack: ['JavaScript', 'TypeScript', 'DuckDB-WASM', 'WebMCP'],
    status: 'live',
    period: '2026',
    repo: 'https://github.com/Beeeeen/blindfold',
    demo: { url: 'https://beeeeen.github.io/blindfold/', label: 'Open the live demo' },
    featured: true,
  },
  {
    slug: 'krinos',
    name: 'Krinos',
    tagline: 'Triage for security scanner findings',
    summary:
      'A command-line tool that reads the reports your security scanners already produce, merges duplicates, and ranks the findings that need action.',
    body: [
      'Security scanners are built to miss nothing, which leaves teams with more findings than they can read. Krinos does not scan. It weighs each reported finding on **whether the code can run, whether the flaw is known to be exploited, and what a compromise would reach**.',
      'Every piece of evidence is labelled with the method behind it, so a guess is never presented as a fact. Suppressed findings keep their reasons and can be audited. It can fail a CI build when something needs action.',
    ],
    metrics: [
      { value: '31 → 6', label: 'Sample result' },
      { value: '3', label: 'Formats' },
      { value: '0', label: 'Dependencies' },
    ],
    stack: ['Go', 'SARIF', 'GitHub Actions'],
    status: 'live',
    period: '2026',
    repo: 'https://github.com/Beeeeen/krinos',
  },
  {
    slug: 'mcp-doctor',
    name: 'MCP Doctor',
    tagline: 'MCP server diagnostics inside VS Code',
    summary:
      'A VS Code extension that underlines mistakes in MCP configuration files as you type, and diagnoses every configured server with one command.',
    body: [
      'The extension brings the mcp-wtf engine into the editor. Static checks catch **placeholder keys, missing commands and invalid JSON** before a server is ever started.',
      'A full diagnosis connects to each server, lists its tools and disconnects. It never calls a tool, credential values are redacted, and there is no telemetry.',
    ],
    metrics: [
      { value: '5', label: 'Hosts read' },
      { value: '1', label: 'Command' },
      { value: '0', label: 'Tools called' },
    ],
    stack: ['TypeScript', 'VS Code API', 'MCP'],
    status: 'live',
    period: '2026',
    repo: 'https://github.com/Beeeeen/vscode-mcp-doctor',
    demo: {
      url: 'https://marketplace.visualstudio.com/items?itemName=beeeeen.mcp-doctor',
      label: 'View on the Marketplace',
    },
  },
  {
    slug: 'earshot',
    name: 'Earshot',
    tagline: 'A voice add-on that keeps medical details private',
    summary:
      'A home-care add-on for Alexa+ that answers questions aloud and sends protected medical details to a phone instead.',
    body: [
      'A spoken answer is heard by everyone in the room. Earshot answers the question and moves the private part, such as a medication name, to **a channel the room cannot hear**. The person receiving care decides who may know what, and can review what was disclosed.',
      'Protected values are a separate type in the code, so putting one in a spoken sentence is normally a compile error. Runtime checks cover code that works around it. This is a prototype: its test suite tracks known weaknesses openly in the repository.',
    ],
    metrics: [
      { value: '8', label: 'MCP tools' },
      { value: '3', label: 'Safety layers' },
      { value: '0 of 38', label: 'Secrets in reply' },
    ],
    stack: ['TypeScript', 'MCP', 'OAuth 2.1'],
    status: 'building',
    period: '2026',
    repo: 'https://github.com/Beeeeen/earshot',
  },
  {
    slug: 'ringrelay',
    name: 'RingRelay',
    tagline: 'Doorbell conversations without hearing',
    summary:
      'A browser app for Ring doorbells that captions what a visitor says, identifies other sounds at the door, and speaks typed replies.',
    body: [
      'Flashing a light when someone rings solves only half the problem. RingRelay is about **the conversation that follows**: live captions for the resident, spoken replies for the visitor, and alerts that use shape, motion and text as well as colour.',
      'Speech recognition and sound classification run in the browser, because a Ring live-view session can end after 30 seconds. This is a prototype: replies play through the resident’s own device. Ring opened two-way audio to doorbells in December 2026, and RingRelay does not use it yet.',
    ],
    metrics: [
      { value: '9', label: 'Sound types' },
      { value: '30 s', label: 'Session limit' },
      { value: '0', label: 'Cloud models' },
    ],
    stack: ['TypeScript', 'WebRTC', 'WebGPU', 'Whisper', 'YAMNet'],
    status: 'building',
    period: '2026',
    repo: 'https://github.com/Beeeeen/ringrelay',
  },
];

/** Featured first, then the rest, each group keeping its declared order. */
export const sortedProjects = [
  ...projects.filter((p) => p.featured),
  ...projects.filter((p) => !p.featured),
];
