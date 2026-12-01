export interface StackItem {
  name: string;
}

export type ProjectKind = 'professional' | 'independent';

export interface Project {
  num: string;
  slug: string;
  category: string;
  title: string;
  description: string;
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
}

export const projects: Project[] = [
  {
    num: '01',
    slug: 'rbtex',
    category: 'Crypto exchange & payments',
    title: 'RBTex',
    description:
      'Architected the core front-end foundation for real-time crypto payment gateways and trading dashboards using Next.js (App Router), React 19, and TypeScript.',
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
    description:
      'Led the technical strategy and zero-downtime Strangler Fig migration from legacy AngularJS/jQuery to React, alongside an internal @ui-core design system.',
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
    description:
      'Engineered high-frequency spot and futures trading interfaces with resilient WebSocket streaming, Map-based O(1) state structures, and isolated Zustand selectors.',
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
    description:
      'Delivered ~25 responsive, pixel-perfect web interfaces from Figma designs with bi-directional Persian RTL & English LTR stability and reusable Sass architecture.',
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
    highlights: [
      '~25 interfaces from Figma using CSS Logical Properties for Persian RTL & English LTR',
      'Interactive, animated corporate meeting-room booking calendar using react-big-calendar',
      'Reusable Sass starter kit cut setup from ~5h to ~1h while securing 90+ Lighthouse scores',
    ],
  },
  {
    num: '05',
    slug: 'telemetry',
    category: 'Real-time data demo',
    title: 'Live Market Telemetry',
    description:
      'A focused React 19 dashboard consuming live Binance ticker streams. Zustand selector subscriptions isolate coin-widget updates while Panda CSS keeps the interface type-safe and responsive.',
    stack: [
      { name: 'React 19' },
      { name: 'TypeScript' },
      { name: 'Zustand' },
      { name: 'WebSockets' },
      { name: 'Panda CSS' },
    ],
    kind: 'independent',
    image: '/assets/work/telemetry-dashboard.png',
    imageFit: 'contain',
    github: 'https://github.com/M4SooD/telemetry-dashboard',
    highlights: [
      'Live BTC, ETH, SOL, BNB, and XRP ticker streams',
      'Per-symbol Zustand selectors limit unrelated component updates',
      'Small, readable public codebase that demonstrates real-time React fundamentals',
    ],
  },
  {
    num: '06',
    slug: 'nextjs-enterprise-starter',
    category: 'Architecture & boilerplate',
    title: 'Next.js Enterprise Starter',
    description:
      'A scalable Next.js App Router, TypeScript, and Tailwind CSS starter built around clean feature boundaries, strict linting, and production-ready project conventions.',
    stack: [
      { name: 'Next.js' },
      { name: 'App Router' },
      { name: 'TypeScript' },
      { name: 'Tailwind CSS' },
    ],
    kind: 'independent',
    github: 'https://github.com/M4SooD/nextjs-enterprise-starter',
    highlights: [
      'App Router architecture with strict TypeScript and modular folder conventions',
      'Pre-configured ESLint, formatting, and Tailwind CSS design-token setup',
      'Built as a clean, repeatable foundation for production React and Next.js teams',
    ],
  },
];
