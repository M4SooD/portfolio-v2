export interface StackItem {
  name: string;
}

export type ProjectKind = 'professional' | 'independent';

export interface Project {
  num: string;
  slug: string;
  category: string;
  title: string;
  summary: string;
  description: string;
  architectureNote?: string;
  stack: StackItem[];
  kind: ProjectKind;
  image?: string;
  imageFit?: 'cover' | 'contain';
  live?: string;
  liveLabel?: string;
  github?: string;
  role?: string;
  period?: string;
  highlights?: string[];
  hasDeepDive?: boolean;
}

export const projects: Project[] = [
  {
    num: '01',
    slug: 'rbtex',
    category: 'Crypto exchange & payments',
    title: 'RBTex',
    summary:
      'Real-time crypto payment gateways and trading dashboards with ~30% faster initial load.',
    description:
      'Architected the core front-end foundation for real-time crypto payment gateways and trading dashboards using Next.js (App Router), React 19, and TypeScript.',
    architectureNote:
      'Combined route-level code splitting with optimistic balance mutations and WebSocket reconciliation so payment states stay accurate under volatile network conditions.',
    stack: [
      { name: 'Next.js' },
      { name: 'React 19' },
      { name: 'TypeScript' },
      { name: 'WebSockets' },
    ],
    kind: 'professional',
    image: '/assets/work/rbtex.jpg',
    live: 'https://rbtex.com/',
    liveLabel: 'Visit company website',
    role: 'Senior Front-End Developer',
    period: 'Dec 2024 – Present · Remote',
    hasDeepDive: true,
    highlights: [
      '~30% faster initial bundle load times via dynamic code splitting, asset preloading, and tree shaking',
      'Resilient WebSocket synchronization and optimistic UI mutations for real-time balance accuracy',
      'Strict TypeScript typings, automated PR linting/testing in CI, and junior mentoring',
    ],
  },
  {
    num: '02',
    slug: 'divanhr',
    category: 'Enterprise HR SaaS',
    title: 'Pendar Ideas · DivanHR',
    summary:
      'Zero-downtime Strangler Fig migration of 30+ enterprise screens from AngularJS to React.',
    description:
      'Led the technical strategy and zero-downtime Strangler Fig migration from legacy AngularJS/jQuery to React, alongside an internal @ui-core design system.',
    architectureNote:
      'Ran legacy and React routes side-by-side behind granular feature flags so squads could ship modernized modules incrementally without halting enterprise releases.',
    stack: [
      { name: 'React' },
      { name: 'AngularJS' },
      { name: 'Strangler Fig' },
      { name: 'Feature flags' },
    ],
    kind: 'professional',
    image: '/assets/work/divanhr.jpg',
    live: 'https://divanhr.com/',
    liveLabel: 'Visit DivanHR',
    role: 'Front-End Developer',
    period: 'May 2024 – Dec 2024',
    hasDeepDive: true,
    highlights: [
      'Strangler Fig migration of ~30 screens (75% of platform) in 5 months with zero downtime',
      'Built and published the modular @ui-core design system and shared custom hooks library',
      'Architected the "Good Vibes" peer-recognition feed, driving a 5%–8% uplift in DAU',
    ],
  },
  {
    num: '03',
    slug: 'bitbine',
    category: 'High-frequency trading platform',
    title: 'Bitbine',
    summary:
      'High-frequency crypto trading UI cutting order-book renders from ~50ms to <5ms.',
    description:
      'Engineered high-frequency spot and futures trading interfaces with resilient WebSocket streaming, Map-based O(1) state structures, and isolated Zustand selectors.',
    architectureNote:
      'Replaced array-diffing order books with Map-based O(1) delta merges and isolated volatile price tickers from order forms via atomic Zustand selectors.',
    stack: [
      { name: 'React' },
      { name: 'TanStack Query' },
      { name: 'Zustand' },
      { name: 'WebSockets' },
    ],
    kind: 'professional',
    image: '/assets/work/bitbine.jpg',
    live: 'https://www.bitbine.com/user/main',
    liveLabel: 'Visit Bitbine',
    role: 'Front-End Developer',
    period: 'May 2023 – Apr 2024',
    hasDeepDive: true,
    highlights: [
      '2,000–3,000 concurrent WebSocket sessions with exponential backoff and delta-merging',
      'Map-based O(1) state structures cut ~300ms market tick renders from ~50ms to <5ms',
      'Jest, React Testing Library, and Cypress E2E in CI cut regression rollbacks by ~50%',
    ],
  },
  {
    num: '04',
    slug: 'imorit',
    category: 'Digital product agency',
    title: 'Imorit',
    summary:
      '~25 bi-directional RTL/LTR React interfaces and a reusable Sass starter kit with 90+ Lighthouse.',
    description:
      'Delivered ~25 responsive, pixel-perfect web interfaces from Figma designs with bi-directional Persian RTL & English LTR stability and reusable Sass architecture.',
    architectureNote:
      'Standardized CSS Logical Properties across a shared Sass starter kit so Persian RTL and English LTR layouts stayed structurally symmetric without duplicate stylesheets.',
    stack: [
      { name: 'React' },
      { name: 'Sass' },
      { name: 'CSS Logical Properties' },
      { name: 'react-big-calendar' },
    ],
    kind: 'professional',
    image: '/assets/work/imorit.jpg',
    live: 'https://imorit.com/',
    liveLabel: 'Visit company website',
    role: 'Front-End Developer',
    period: 'Apr 2022 – Mar 2023',
    hasDeepDive: true,
    highlights: [
      '~25 interfaces from Figma using CSS Logical Properties for Persian RTL & English LTR',
      'Interactive, animated corporate meeting-room booking calendar using react-big-calendar',
      'Reusable Sass starter kit cut setup from ~5h to ~1h while securing 90+ Lighthouse scores',
    ],
  },
  {
    num: '05',
    slug: 'song-drop',
    category: 'PWA & Telegram Mini App',
    title: 'Song Drop',
    summary:
      'Serverless Edge music streaming PWA & Telegram Mini App serving 7,143+ tracks offline-first.',
    description:
      'Serverless Edge music streaming PWA and Telegram Mini App serving 7,143+ tracks with HTTP 206 Range streaming, IndexedDB offline mode, and Cloudflare Edge Cache.',
    architectureNote:
      'Streams audio chunks via HTTP 206 Range requests through Cloudflare Workers Edge Cache while persisting offline tracks and playback state in IndexedDB + Service Workers.',
    stack: [
      { name: 'TypeScript' },
      { name: 'Cloudflare Workers' },
      { name: 'PWA' },
      { name: 'IndexedDB' },
      { name: 'HTTP 206 Streaming' },
    ],
    kind: 'independent',
    image: '/assets/work/song-drop.png',
    live: 'https://the-song-drop.masdood123.workers.dev/',
    liveLabel: 'Launch live app',
    github: 'https://github.com/M4SooD/song-drop',
    role: 'Creator & Architect',
    period: 'Open-Source · Live',
    hasDeepDive: true,
    highlights: [
      '7,143+ tracks delivered with HTTP 206 Range streaming and Cloudflare Edge Cache',
      'Offline-first playback powered by Service Workers and IndexedDB storage',
      'Built as both an installable PWA and a responsive Telegram Mini App',
    ],
  },
];
