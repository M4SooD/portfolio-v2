export interface DeepDiveMetric {
  value: string;
  label: string;
}

export interface DeepDiveDiagramStep {
  stage: string;
  detail: string;
}

export interface DeepDiveDecision {
  title: string;
  rationale: string;
  tradeoff: string;
}

export interface DeepDive {
  /** Unique URL slug rendered at /work/[slug] */
  slug: string;
  /** Parent project slug from src/constants/work.tsx (supports multiple notes per project) */
  projectSlug: string;
  projectNum: string;
  title: string;
  subtitle: string;
  company: string;
  role: string;
  period: string;
  readingTime: string;
  stack: string[];
  metrics: DeepDiveMetric[];
  problem: string;
  diagramTitle: string;
  diagramSteps: DeepDiveDiagramStep[];
  decisions: DeepDiveDecision[];
  codeTitle: string;
  codeCaption: string;
  codeSnippet: string;
  outcomes: string[];
  lessons: string[];
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
}

export const deepDives: DeepDive[] = [
  {
    slug: 'rbtex',
    projectSlug: 'rbtex',
    projectNum: '01',
    title: 'Cutting Payment Gateway Load Times by ~30% with Resilient Balance Sync',
    subtitle:
      'Architecting Next.js App Router crypto payment gateways and trading dashboards with route-level bundle budgets, optimistic mutations, and WebSocket reconciliation.',
    company: 'RBTex',
    role: 'Senior Front-End Developer',
    period: 'Dec 2024 – Present · Remote',
    readingTime: '4 min read',
    stack: ['Next.js App Router', 'React 19', 'TypeScript', 'WebSockets', 'CI/CD'],
    metrics: [
      { value: '~30%', label: 'Reduction in initial bundle load time' },
      { value: 'Real-Time', label: 'Balance accuracy during peak payment windows' },
      { value: 'Strict TS', label: 'End-to-end typed payloads & PR quality gates' },
      { value: 'App Router', label: 'Route-level code splitting & lazy boundaries' },
    ],
    problem:
      'Crypto payment gateways and trading dashboards bundle heavy charting, QR/wallet tooling, and live order views. Shipping everything in the initial client chunk degraded Core Web Vitals on entry routes, while naive refetching during peak payment traffic risked showing stale or flickering balances.',
    diagramTitle: 'Bundle splitting & balance reconciliation flow',
    diagramSteps: [
      {
        stage: 'Route-Level Splitting',
        detail: 'Next.js App Router server shells deliver critical payment UI immediately while lazy-loading heavy dashboard widgets.',
      },
      {
        stage: 'Optimistic Mutation Layer',
        detail: 'User actions apply immediate deterministic UI updates with rollback tokens if settlement fails.',
      },
      {
        stage: 'WebSocket Reconciliation',
        detail: 'Incoming balance events reconcile against pending mutation IDs so live state never drifts or double-counts.',
      },
      {
        stage: 'CI Quality & Type Gates',
        detail: 'Automated PR linting, strict TypeScript checks, and test workflows prevent regressions before merge.',
      },
    ],
    decisions: [
      {
        title: 'Server-first route boundaries with aggressive tree-shaking',
        rationale:
          'Keeping layout, navigation, and static gateway chrome in Server Components—and deferring charting and secondary drawers behind dynamic imports—cut initial bundle load times by ~30%.',
        tradeoff:
          'Required auditing third-party imports carefully so client-only utilities did not accidentally pull barrel modules into shared chunks.',
      },
      {
        title: 'Optimistic UI paired with authoritative WebSocket reconciliation',
        rationale:
          'Waiting for full round-trip polling made payment confirmation feel sluggish; pairing optimistic pending states with idempotent WebSocket ledger events gave instant feedback without sacrificing accuracy.',
        tradeoff:
          'Demanded explicit pending/settled/reverted state modeling to handle out-of-order socket frames safely.',
      },
      {
        title: 'Automated PR checks and strict TypeScript typings across the team',
        rationale:
          'Financial UI bugs are expensive. Enforcing strict TypeScript contracts and automated CI lint/test gates raised code quality while accelerating onboarding for junior engineers.',
        tradeoff:
          'Upfront investment in shared type utilities and review guidelines, repaid by faster, lower-risk releases.',
      },
    ],
    codeTitle: 'Illustrative pattern: Idempotent balance reconciliation',
    codeCaption:
      'Simplified TypeScript pattern preventing duplicate balance updates between optimistic mutations and WebSocket events (no proprietary code).',
    codeSnippet: `type BalanceLedger = {
  confirmed: number;
  pending: Map<string, number>;
};

function reconcileSocketEvent(
  ledger: BalanceLedger,
  txId: string,
  settledBalance: number,
): BalanceLedger {
  const nextPending = new Map(ledger.pending);
  nextPending.delete(txId); // Clear optimistic delta once confirmed
  return { confirmed: settledBalance, pending: nextPending };
}`,
    outcomes: [
      'Reduced initial bundle load times by ~30% and improved Core Web Vitals via route-level code splitting, lazy loading, and tree-shaking.',
      'Guaranteed real-time balance accuracy during peak payment windows through WebSocket synchronization and optimistic UI mutations.',
      'Mentored junior engineers, enforced strict TypeScript typings, and automated PR linting/testing in CI pipelines.',
    ],
    lessons: [
      'Performance budgets stick only when enforced at the route boundary and verified continuously in CI.',
      'In financial UIs, optimistic updates are only safe when tied to explicit reconciliation IDs and clear pending visual states.',
    ],
    liveUrl: 'https://rbtex.com/',
    liveLabel: 'Visit RBTex',
  },
  {
    slug: 'divanhr',
    projectSlug: 'divanhr',
    projectNum: '02',
    title: 'Zero-Downtime Strangler Fig Migration from AngularJS to React',
    subtitle:
      'Migrating ~30 enterprise HR screens (75% of the platform) in 5 months without halting feature delivery, while launching an internal @ui-core design system.',
    company: 'Pendar Ideas · DivanHR',
    role: 'Front-End Developer',
    period: 'May 2024 – Dec 2024',
    readingTime: '4 min read',
    stack: ['React', 'AngularJS', 'TypeScript', 'Strangler Fig', 'Feature Flags', 'Design Systems'],
    metrics: [
      { value: '~30', label: 'Complex enterprise screens migrated in 5 months' },
      { value: '75%', label: 'Of platform modernized with zero downtime' },
      { value: '5%–8%', label: 'DAU uplift from the new "Good Vibes" feed' },
      { value: '0', label: 'Disruptive cutover windows for enterprise clients' },
    ],
    problem:
      'DivanHR’s enterprise employee operations portal ran on a legacy AngularJS/jQuery stack that slowed down UI delivery and made cross-squad consistency hard. A full rewrite would have frozen product value for months and carried unacceptable cutover risk for enterprise HR clients.',
    diagramTitle: 'Incremental Strangler Fig architecture',
    diagramSteps: [
      {
        stage: 'Side-by-Side Router',
        detail: 'Shared navigation boundary routes each screen to either the legacy AngularJS app or the modern React bundle.',
      },
      {
        stage: 'Granular Feature Flags',
        detail: 'Per-module and per-tenant flags enable safe progressive rollouts and instant fallback if anomalies appear.',
      },
      {
        stage: '@ui-core Design System',
        detail: 'Internal modular component library and custom hooks published once and consumed across all modernized squads.',
      },
      {
        stage: 'New Product Value',
        detail: 'Net-new initiatives like the "Good Vibes" peer-recognition feed shipped natively on React from day one.',
      },
    ],
    decisions: [
      {
        title: 'Strangler Fig with side-by-side routing over big-bang rewrite',
        rationale:
          'Migrating route by route let us deliver modernized screens every sprint and validate production behavior with real enterprise tenants immediately.',
        tradeoff:
          'Required maintaining a thin session/routing bridge during the transition, but eliminated multi-month merge freezes.',
      },
      {
        title: 'Publishing @ui-core alongside the migration',
        rationale:
          'Instead of porting legacy jQuery widgets one-for-one, we built reusable accessible primitives and shared hooks in @ui-core so every subsequent screen migrated faster.',
        tradeoff:
          'Slightly slower velocity in month 1, repaid rapidly across months 2–5 as squads composed new screens from shared primitives.',
      },
      {
        title: 'Proving the new stack with a high-engagement feature',
        rationale:
          'Shipping the "Good Vibes" peer-recognition feed with real-time celebratory triggers and leaderboards on React demonstrated immediate business ROI (+5%–8% DAU).',
        tradeoff:
          'Balanced technical debt paydown with visible product wins, keeping stakeholders aligned throughout the 5-month roadmap.',
      },
    ],
    codeTitle: 'Illustrative pattern: Feature-flagged route boundary',
    codeCaption:
      'Simplified rollout guard enabling safe incremental traffic shifts per module (no proprietary code).',
    codeSnippet: `type RolloutTarget = 'react' | 'legacy';

function resolveModuleTarget(
  moduleKey: string,
  enabledFlags: ReadonlySet<string>,
): RolloutTarget {
  return enabledFlags.has(\`modernize:\${moduleKey}\`) ? 'react' : 'legacy';
}

// Instant rollback to legacy module without redeploying the entire portal`,
    outcomes: [
      'Migrated ~30 complex screens (75% of the enterprise platform) in 5 months with zero downtime.',
      'Published @ui-core design system and shared custom hooks library, cutting new feature UI turnaround time across squads.',
      'Architected the "Good Vibes" peer-recognition feed, driving a measurable 5%–8% uplift in daily active users (DAU).',
    ],
    lessons: [
      'Successful migrations pair architectural safety (feature flags + instant fallback) with developer-experience leverage (shared design system).',
      'Shipping one high-visibility product feature on the new stack builds far more organizational momentum than an invisible refactor alone.',
    ],
    liveUrl: 'https://divanhr.com/',
    liveLabel: 'Visit DivanHR',
  },
  {
    slug: 'bitbine',
    projectSlug: 'bitbine',
    projectNum: '03',
    title: 'Cutting High-Frequency Order-Book Renders from ~50ms to <5ms',
    subtitle:
      'How Map-based O(1) state structures, custom WebSocket delta-merging, and atomic Zustand selectors eliminated frame drops for 2,000–3,000 concurrent traders.',
    company: 'Bitbine',
    role: 'Front-End Developer',
    period: 'May 2023 – Apr 2024',
    readingTime: '4 min read',
    stack: ['React', 'TypeScript', 'Zustand', 'TanStack Query', 'WebSockets', 'Jest', 'Cypress'],
    metrics: [
      { value: '<5ms', label: 'Order-book render duration (down from ~50ms)' },
      { value: '2k–3k', label: 'Concurrent WebSocket trading sessions' },
      { value: '~300ms', label: 'Market delta ingestion cadence' },
      { value: '~50%', label: 'Reduction in production regression rollbacks' },
    ],
    problem:
      'In a live spot and futures trading workspace, market ticks arrive roughly every 300ms. Previously, incoming order-book updates triggered array scans and broad React state updates, pushing critical widget renders to ~50ms. Worse, volatile price tickers shared state boundaries with order execution forms—causing visible input jitter whenever volatility spiked.',
    diagramTitle: 'Real-time market data pipeline',
    diagramSteps: [
      {
        stage: 'WebSocket Stream',
        detail: 'High-frequency market deltas (~300ms cadence) + REST snapshot bootstrap via TanStack Query.',
      },
      {
        stage: 'Custom WS Manager',
        detail: 'Handles exponential backoff reconnects, frame throttling, and in-memory delta batching.',
      },
      {
        stage: 'Map-Based O(1) Store',
        detail: 'Order-book price levels keyed in a Map for O(1) insert/update/delete without full-array diffing.',
      },
      {
        stage: 'Atomic Zustand Selectors',
        detail: 'Tickers subscribe only to their symbol slice, isolating order execution forms from re-renders.',
      },
    ],
    decisions: [
      {
        title: 'Map-based O(1) structures over sorted array diffing',
        rationale:
          'Price-level updates and cancellations hit specific price keys. Maintaining levels in a Map turned O(n) linear searches into O(1) lookups before memoized sorting of only the visible depth slice.',
        tradeoff:
          'Slightly more explicit immutable cloning at batch boundaries, but predictable sub-5ms render budgets even during sudden liquidity spikes.',
      },
      {
        title: 'Decoupling volatile tickers from execution forms with Zustand',
        rationale:
          'Using targeted Zustand selectors ensured that price-ticker ticks only re-rendered the exact DOM nodes displaying that price, keeping order-entry inputs completely idle.',
        tradeoff:
          'Required strict selector discipline in code reviews to avoid returning fresh object references that defeat shallow equality.',
      },
      {
        title: 'Custom WebSocket manager alongside TanStack Query',
        rationale:
          'TanStack Query managed initial REST snapshots, balances, and cache invalidation, while a dedicated WS manager handled throttling, delta-merging, and exponential backoff.',
        tradeoff:
          'Clear separation between server-cache data and ephemeral streaming data prevented WebSocket bursts from thrashing the query cache.',
      },
    ],
    codeTitle: 'Illustrative pattern: O(1) delta merge & isolated selector',
    codeCaption:
      'Simplified TypeScript pattern illustrating the state-isolation strategy (no proprietary code).',
    codeSnippet: `type DepthDelta = { price: string; size: number };

function applyOrderBookDeltas(
  current: Map<string, number>,
  deltas: DepthDelta[],
): Map<string, number> {
  const next = new Map(current);
  for (const { price, size } of deltas) {
    if (size === 0) next.delete(price);
    else next.set(price, size);
  }
  return next;
}

// Ticker subscribes only to its own symbol—order forms never re-render
const price = useMarketStore((state) => state.tickers[symbol]);`,
    outcomes: [
      'Cut order-book and candlestick chart render durations from ~50ms to <5ms under ~300ms market ticks.',
      'Supported 2,000–3,000 concurrent trading sessions with resilient reconnection and delta-merging.',
      'Established Jest, React Testing Library, and Cypress E2E suites in CI, cutting production rollbacks by ~50%.',
    ],
    lessons: [
      'Measure render boundaries before reaching for micro-optimizations: isolating volatile streams from interactive forms delivered the biggest perceived responsiveness win.',
      'Automated E2E coverage on critical trading flows pays for itself quickly when shipping weekly performance refactors.',
    ],
    liveUrl: 'https://www.bitbine.com/user/main',
    liveLabel: 'Visit Bitbine',
  },
  {
    slug: 'imorit',
    projectSlug: 'imorit',
    projectNum: '04',
    title: 'Bi-Directional RTL/LTR Architecture & 5× Faster Agency Project Setup',
    subtitle:
      'Standardizing CSS Logical Properties and a reusable Sass starter kit across ~25 client interfaces while consistently securing 90+ Lighthouse performance scores.',
    company: 'Imorit',
    role: 'Front-End Developer',
    period: 'Apr 2022 – Mar 2023',
    readingTime: '3 min read',
    stack: ['React', 'Sass/SCSS', 'CSS Logical Properties', 'react-big-calendar', 'Lighthouse'],
    metrics: [
      { value: '~25', label: 'Responsive Figma-to-React interfaces delivered' },
      { value: '5h → 1h', label: 'Initial project bootstrap & setup time' },
      { value: '90+', label: 'Consistent Google Lighthouse performance scores' },
      { value: 'RTL/LTR', label: 'Single-stylesheet bi-directional layout stability' },
    ],
    problem:
      'Delivering dozens of bespoke client products in both Persian (RTL) and English (LTR) led to duplicated directional overrides, brittle left/right spacing bugs, and ~5 hours of repetitive boilerplate setup at the start of every engagement.',
    diagramTitle: 'Bi-directional agency UI foundation',
    diagramSteps: [
      {
        stage: 'Sass Token Starter Kit',
        detail: 'Preconfigured typography, spacing scale, breakpoints, and accessible focus rings ready in ~1 hour.',
      },
      {
        stage: 'CSS Logical Properties',
        detail: 'Replaced physical left/right rules with inline-start/inline-end so flipping dir="rtl" works automatically.',
      },
      {
        stage: 'Interactive Domain Widgets',
        detail: 'Built complex client-facing components like an animated meeting-room booking calendar with react-big-calendar.',
      },
      {
        stage: 'Lighthouse Quality Bar',
        detail: 'Verified responsive images, semantic markup, and Core Web Vitals to consistently ship 90+ Lighthouse scores.',
      },
    ],
    decisions: [
      {
        title: 'CSS Logical Properties over separate RTL override stylesheets',
        rationale:
          'Authoring margins, paddings, borders, and alignment with logical properties eliminated an entire class of RTL drift bugs whenever designs changed.',
        tradeoff:
          'Required establishing strict CSS conventions for the team, but cut bi-directional QA time dramatically.',
      },
      {
        title: 'Reusable Sass component framework & project starter kit',
        rationale:
          'Extracting common layout primitives, form controls, and build configs reduced new project setup from ~5 hours to ~1 hour without locking clients into a rigid visual theme.',
        tradeoff:
          'Kept primitives intentionally unopinionated on brand colors so each Figma design stayed pixel-accurate.',
      },
    ],
    codeTitle: 'Illustrative pattern: Bi-directional spacing with CSS Logical Properties',
    codeCaption:
      'Single-source layout rules that mirror cleanly between Persian (RTL) and English (LTR) without override files.',
    codeSnippet: `.booking-card {
  padding-block: 1.25rem;
  padding-inline: 1.5rem;
  border-inline-start: 3px solid var(--brand-accent);
  text-align: start;
}

/* Zero duplicate [dir="rtl"] margin-left / padding-right overrides */`,
    outcomes: [
      'Delivered ~25 responsive React interfaces from Figma with stable Persian RTL & English LTR layouts.',
      'Built an interactive, animated meeting-room booking calendar with react-big-calendar, cited as a key differentiator in client reviews.',
      'Reduced initial project setup time from ~5 hours to ~1 hour while consistently hitting 90+ Lighthouse scores.',
    ],
    lessons: [
      'Invest early in directional primitives (logical properties) when building multi-language products—retrofitting RTL later is exponentially more expensive.',
      'Even in fast-moving agency work, a lightweight starter kit pays back its setup cost by the second client project.',
    ],
    liveUrl: 'https://imorit.com/',
    liveLabel: 'Visit Imorit',
  },
  {
    slug: 'song-drop',
    projectSlug: 'song-drop',
    projectNum: '05',
    title: 'Serverless Edge Music Streaming PWA for 7,143+ Tracks',
    subtitle:
      'Engineering instant-seek HTTP 206 Range audio streaming on Cloudflare Workers Edge Cache with IndexedDB offline playback and Telegram Mini App support.',
    company: 'Song Drop · Open-Source',
    role: 'Creator & Architect',
    period: 'Open-Source · Live',
    readingTime: '4 min read',
    stack: ['TypeScript', 'Cloudflare Workers', 'PWA', 'Service Workers', 'IndexedDB', 'HTTP 206'],
    metrics: [
      { value: '7,143+', label: 'Curated tracks streamed from the edge' },
      { value: 'HTTP 206', label: 'Partial-content byte-range seeking' },
      { value: 'Offline', label: 'IndexedDB + Service Worker playback mode' },
      { value: '2 Surfaces', label: 'Installable PWA & Telegram Mini App' },
    ],
    problem:
      'Streaming thousands of audio files cleanly without a heavy origin server requires low-latency seeking, aggressive edge caching, and resilient offline playback—all while working seamlessly inside both a standalone browser PWA and Telegram’s embedded Mini App webview.',
    diagramTitle: 'Edge-cached & offline-first audio architecture',
    diagramSteps: [
      {
        stage: 'PWA / Telegram Client',
        detail: 'Responsive player UI supporting curated rooms, listening contexts, and native media controls.',
      },
      {
        stage: 'Service Worker + IndexedDB',
        detail: 'Intercepts audio requests for saved tracks, serving offline playback locally with zero network calls.',
      },
      {
        stage: 'Cloudflare Workers Edge',
        detail: 'Handles HTTP 206 Range headers and caches audio chunks at the edge for fast, low-cost seeking.',
      },
      {
        stage: 'Catalog & Media Storage',
        detail: 'Serves 7,143+ tracks and artwork metadata with minimal origin hits once cached at the edge.',
      },
    ],
    decisions: [
      {
        title: 'HTTP 206 Range streaming at the Edge',
        rationale:
          'Audio scrubbing and instant playback start depend on partial byte-range responses rather than buffering entire tracks upfront.',
        tradeoff:
          'Required careful Cache-Control and Range header handling in Cloudflare Workers so partial responses cache reliably without corrupting seeks.',
      },
      {
        title: 'IndexedDB + Service Worker for true offline playback',
        rationale:
          'Storing user-saved audio blobs and track metadata in IndexedDB lets the Service Worker serve tracks offline without hitting browser Cache API eviction surprises.',
        tradeoff:
          'Added quota-management and storage cleanup logic, but delivered a native-feeling offline music experience.',
      },
      {
        title: 'Single codebase for PWA & Telegram Mini App',
        rationale:
          'Sharing one responsive TypeScript front-end across both distribution channels maximized reach without maintaining two separate apps.',
        tradeoff:
          'Required adapting safe-area insets, back-button handling, and audio autoplay constraints for Telegram’s mobile webview.',
      },
    ],
    codeTitle: 'Illustrative pattern: Edge HTTP 206 Range response handling',
    codeCaption:
      'Simplified Cloudflare Worker pattern for serving byte-range audio chunks cleanly.',
    codeSnippet: `const range = request.headers.get('Range');
const object = await env.AUDIO_BUCKET.get(trackKey, {
  range: range ? parseByteRange(range) : undefined,
});

return new Response(object.body, {
  status: range ? 206 : 200,
  headers: {
    'Content-Type': 'audio/mpeg',
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'public, max-age=31536000, immutable',
  },
});`,
    outcomes: [
      'Delivers 7,143+ tracks with instant byte-range seeking and Cloudflare Edge Cache efficiency.',
      'Supports full offline playback via Service Workers and IndexedDB storage.',
      'Live in production as both an installable PWA and a Telegram Mini App with public source code.',
    ],
    lessons: [
      'Edge caching paired with HTTP 206 Range requests makes serverless media apps feel indistinguishable from dedicated streaming backends.',
      'Designing offline storage as a first-class state layer simplifies playback recovery on flaky mobile networks.',
    ],
    liveUrl: 'https://the-song-drop.masdood123.workers.dev/',
    liveLabel: 'Launch live app',
    githubUrl: 'https://github.com/M4SooD/song-drop',
  },
];

export function getDeepDiveBySlug(slug: string): DeepDive | undefined {
  return deepDives.find((item) => item.slug === slug);
}

export function getDeepDivesByProject(projectSlug: string): DeepDive[] {
  return deepDives.filter((item) => item.projectSlug === projectSlug);
}
