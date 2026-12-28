/**
 * What I work on, described as capabilities rather than projects.
 *
 * Nothing here names a repository, a product, a client, or an internal metric.
 * That is deliberate and not a placeholder: public work is listed in
 * projects.ts, much of the rest sits in private repositories, and specifics — product names, counts, status — would leak
 * either commercial information or a name that has not been cleared yet.
 *
 * Describe the domain and the tooling. Never the artefact.
 */

export interface FocusArea {
  /** Two or three words. */
  title: string;
  /** One sentence on what the work involves. */
  summary: string;
  /** What the work actually consists of, day to day. */
  detail: string;
  /** Tools genuinely used in this area. */
  stack: string[];
}

export const focusAreas: FocusArea[] = [
  {
    title: 'Developer tools',
    summary:
      'Command-line tools and editor extensions that explain a failure instead of just reporting it.',
    detail:
      'Diagnostics, conformance tests, and triage for AI tooling and security scanners. The aim is a specific cause and a specific fix, few or no dependencies, and output that works as well in CI as it does in a terminal.',
    stack: ['TypeScript', 'Go', 'Node.js', 'MCP', 'GitHub Actions'],
  },
  {
    title: 'Automation pipelines',
    summary:
      'Long-running systems that do the whole job on a schedule, with nobody watching.',
    detail:
      'Multi-stage pipelines that chain external APIs, media processing, and storage into one unattended run — including the parts nobody enjoys: retries with backoff, rate limits, partial-failure recovery, and enough logging to tell what went wrong three days later.',
    stack: ['Go', 'FFmpeg', 'SQLite', 'GitHub Actions', 'REST APIs'],
  },
  {
    title: 'Quantitative research infrastructure',
    summary:
      'Backtesting and validation tooling built to resist the researcher using it.',
    detail:
      'Research systems for financial time series where the hard problem is not finding a signal but avoiding a false one. Held-out data that testing cannot reach, look-ahead-bias regression tests, and multiple-testing correction, so a result has to survive something before it is believed.',
    stack: ['Python', 'pandas', 'NumPy', 'Streamlit', 'MetaTrader 5'],
  },
  {
    title: 'On-device AI applications',
    summary:
      'iOS apps where the model runs on the phone and the data never leaves it.',
    detail:
      'Native applications built around Apple’s on-device model and vision frameworks. No inference server means no data egress, no per-user inference cost, and no backend to keep secure — which changes what is reasonable to build for privacy-sensitive users.',
    stack: ['Swift 6', 'SwiftUI', 'SwiftData', 'Foundation Models', 'Vision'],
  },
];
