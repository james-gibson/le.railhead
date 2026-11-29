/**
 * The studies register, and the log of what this docs site published.
 *
 * The team does not control `rachittshah/railhead`. They pin it, cite it, and
 * run studies against it; this repository is the shared context they publish
 * against, so the register lives here and the study pages stay where they are
 * owned (`that-train-dashboard`).
 *
 * A row is registered from the study's own frontmatter at the date shown. The
 * register is not a copy of the study: it carries the question, the stage, and
 * the pin the team is reading today, so a reader can tell whether a study is
 * being described against the world it was run in.
 */

export type Stage = 'design' | 'running' | 'analysis' | 'closed'

export type Study = {
  /** the study's slug in the team's dashboard; the URL is the source */
  slug: string
  title: string
  /** the question the study is trying to answer, one sentence */
  question: string
  stage: Stage
  /** the study page's own `updated:` date, not this register's */
  studyUpdated: string
  url: string
  /** what a reader should know before reading the study */
  note: string
}

export const TEAM = {
  name: 'The studies team',
  // The dashboard is the team's own record; this site is the context it runs against.
  dashboard: 'https://james-gibson.github.io/that-train-dashboard/',
  studiesIndex: 'https://james-gibson.github.io/that-train-dashboard/studies/',
  cadence: 'https://james-gibson.github.io/that-train-dashboard/ops/cadence/',
  limits: 'https://james-gibson.github.io/that-train-dashboard/notes/what-we-do-not-claim/',
} as const

export const STAGE_MEANING: Record<Stage, string> = {
  design: 'the design is written and at least one arm is still missing; nothing here is a finding',
  running: 'at least one arm is recorded; the study has not reached a conclusion',
  analysis: 'the runs exist and the team is arguing with them; conclusions are provisional',
  closed: 'the team recorded an answer, and the study is kept for the counter-case',
}

export const STUDIES: Study[] = [
  {
    slug: 'freight-rate-shock',
    title: 'A freight-rate shock',
    question: 'If one freight lane’s rate doubles, does the network re-route, absorb the cost, or stall?',
    stage: 'running',
    studyUpdated: '2026-11-13',
    url: `${TEAM.dashboard}studies/freight-rate-shock/`,
    note: 'The baseline is recorded; the shock arm is scheduled for the next review. Nothing on it is a finding yet.',
  },
  {
    slug: 'station-subsidy',
    title: 'Station subsidies',
    question: 'Does a subsidy buy coverage, or does it buy empty trains?',
    stage: 'design',
    studyUpdated: '2026-11-13',
    url: `${TEAM.dashboard}studies/station-subsidy/`,
    note: 'The per-passenger arm needs a scenario hook that does not exist yet. The study says so on its own page.',
  },
  {
    slug: 'timetable-discipline',
    title: 'Timetable discipline under load',
    question: 'At what demand does a working timetable stop working?',
    stage: 'analysis',
    studyUpdated: '2026-11-13',
    url: `${TEAM.dashboard}studies/timetable-discipline/`,
    note: 'The failure is not gradual: the queue appears in one month and stays. The analyst refuses to call the failure point a property of the timetable.',
  },
  {
    slug: 'rng-comprehension',
    title: 'RNG comprehension tests',
    question: 'Does the team’s model of OpenTTD’s random generator survive measurement — and which claim fails first?',
    stage: 'running',
    studyUpdated: '2026-11-28',
    url: `${TEAM.dashboard}studies/rng-comprehension/`,
    note: 'Two arms recorded on OpenTTD 16.0 at d48d693d7f plus a -DRANDOM_DEBUG build. The null map the page describes cannot exist — the engine refuses a world with no town — and the emptiest playable map draws about 22 times a game day. The page’s arms fail; two numbers read from the source come back exact.',
  },
  {
    slug: 'unnamed-clocks',
    title: 'Unnamed clocks',
    question: 'What is a tick — and which of the engine’s quantities are counted in which clock?',
    stage: 'analysis',
    studyUpdated: '2026-11-29',
    url: `${TEAM.dashboard}studies/unnamed-clocks/`,
    note: 'Split out of the RNG study when the economy material outgrew the census. Nothing on it is a run: every number is read from the pin, so it is a checkout analysis — falsifiable by reading, and the list of what a harness must add (rate settings, a price surface, a premium, more than one speed).',
  },
  {
    slug: 'one-log-many-times',
    title: 'One log, many times',
    question: 'With the world, the rules and the command log held fixed, how much of the outcome is the player — and how much is what the player was allowed to know?',
    stage: 'design',
    studyUpdated: '2026-11-29',
    url: `${TEAM.dashboard}studies/one-log-many-times/`,
    note: 'The position between emergent-agent and coded-rule studies: the rules stay OpenTTD’s, the players are models, and time is a command log cut at a cursor. It turns contested corridors’ open digest decision into an experiment.',
  },
  {
    slug: 'contested-corridors',
    title: 'Contested corridors',
    question: 'When three companies converge on the same town, does a dated pre-plan plus a cheap triage tier beat the scripts’ race?',
    stage: 'design',
    studyUpdated: '2026-11-28',
    url: `${TEAM.dashboard}studies/contested-corridors/`,
    note: 'Four arms and a plan-time broker. The digest — the typed brief the frontier tier sees — is named as the open design decision, not assumed. The corpus question is settled from the harness: a savegame carries no action log, so the corpus is save[n] plus the log slice to save[n+1].',
  },
]

export type Publication = {
  /** the day the change was published here */
  date: string
  study: string
  change: string
  /** the upstream commit the change was read against */
  pin: string
}

/**
 * The change log. One row per research change published through these docs.
 *
 * The first row is the register itself: the three studies were seeded from their
 * own pages on 2026-11-13 and published here on 2026-11-14, when this site went
 * live. Nothing before that date is reconstructed — the studies dashboard is the
 * only record of it, and inventing rows would make the log a story.
 */
export const PUBLICATIONS: Publication[] = [
  {
    date: '2026-11-14',
    study: 'freight-rate-shock, station-subsidy, timetable-discipline',
    change:
      'Register opened: three studies published at the stage recorded on their own pages (running, design, analysis), with the pin they are described against.',
    pin: '6158e15',
  },
  {
    date: '2026-11-27',
    study: 'rng-comprehension, contested-corridors',
    change:
      'Two studies opened at design stage, both derived from gibsunas/openttd#80: the RNG probe set and the triage-plus-pre-plan design. In the same cycle, every task spec was re-derived from its seed and the catalog numbers on this site were corrected.',
    pin: '6158e15',
  },
  {
    date: '2026-11-28',
    study: 'rng-comprehension, contested-corridors',
    change:
      'RNG moved to running: P1’s prediction sheet recorded from source, then P2’s two arms run under -DRANDOM_DEBUG. The null map cannot be built — the engine refuses a world with no town — and one town draws about 22 times a game day; the monthly subsidy draw and the day-496 industry draw come back exact. Contested corridors: a savegame carries no action log, so the corpus is save[n] plus the log slice, and the control’s script fleet is still unvendored.',
    pin: 'd48d693d7f (engine the probes ran on) · 6158e15 (Railhead context)',
  },
  {
    date: '2026-11-29',
    study: 'rng-comprehension',
    change:
      'P2 re-run with two towns: the monthly subsidy draw and the industry daily draw do not move, so the count is at least two quantities — timer draws the calendar owns and search draws content owns — and the second is not monotone in content. Also checked from source that no GameScript, AI or admin-port script can override the world generator: scripts get a private Randomizer per owner and the world stream is kept shared on purpose, which sharpens C4 and bounds P4 to the world pair.',
    pin: 'd48d693d7f (engine the probes ran on) · 6158e15 (Railhead context)',
  },
  {
    date: '2026-11-29',
    study: 'rng-comprehension',
    change:
      'Draw values are computable from a state plus a count, with no jump-ahead; counts are not computable, because they are world content. And the multiplayer sync check compares a value the client reports, so a client that adopts the server’s seeds before comparing passes without computing anything — which shrinks C3 to what it can actually carry.',
    pin: 'd48d693d7f (engine the probes ran on) · 6158e15 (Railhead context)',
  },
  {
    date: '2026-11-29',
    study: 'one-log-many-times',
    change:
      'A sixth study opened at design stage: coded rules, learned players and multiplicative time, built from Railhead’s sealed state and action log. Hold the world and the log fixed, vary only the information set — fresh, full, briefed, and a future-seeing control — and the digest contested corridors named as an open decision becomes measurable.',
    pin: '6158e15 (the log, the fork and the replay it would use)',
  },
  {
    date: '2026-11-29',
    study: 'rng-comprehension, unnamed-clocks',
    change:
      'The RNG page split in two: the census keeps the arms, the draw classes and the trust argument, and a new page at analysis stage takes the thirteen sections on time and money — three clocks plus a fleet, cargo ageing, one global price, the checkerboard protocol, the toll as a premium, and planes crashing per tick of braking. Both cross-link; the census says which page is a measurement.',
    pin: 'd48d693d7f (every claim is read from this pin)',
  },
]
