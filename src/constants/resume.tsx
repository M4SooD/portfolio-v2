import { ReactNode } from 'react';
import {
  FaAngular,
  FaBolt,
  FaCode,
  FaDocker,
  FaJs,
  FaReact,
  FaUniversalAccess,
} from 'react-icons/fa';
import {
  SiApollographql,
  SiCypress,
  SiGit,
  SiGraphql,
  SiJest,
  SiNextdotjs,
  SiReactquery,
  SiRedux,
  SiSass,
  SiSentry,
  SiSocketdotio,
  SiStorybook,
  SiTailwindcss,
  SiTestinglibrary,
  SiTypescript,
  SiVite,
  SiVitest,
  SiWebpack,
} from 'react-icons/si';

export interface AboutInfoItem {
  fieldName: string;
  fieldValue: string;
}

export interface About {
  title: string;
  description: string;
  info: AboutInfoItem[];
}

export interface ExperienceItem {
  company: string;
  position: string;
  duration: string;
  highlights?: string[];
  badge?: string;
}

export interface Experience {
  title: string;
  description: string;
  items: ExperienceItem[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  duration: string;
}

export interface Education {
  title: string;
  description: string;
  items: EducationItem[];
}

export interface SkillItem {
  icon: ReactNode;
  name: string;
}

export interface Skills {
  title: string;
  description: string;
  skillList: SkillItem[];
}

export const about: About = {
  title: 'About me',
  description:
    'Senior Front-End Engineer with 4+ years of experience engineering high-throughput financial platforms, real-time crypto exchanges, and enterprise SaaS systems. Deep technical focus on low-latency state architecture, WebSocket streaming, and Core Web Vitals optimization, with a proven track record leading zero-downtime phased migrations, authoring shared UI component libraries, and establishing automated testing standards.',
  info: [
    {
      fieldName: 'Name',
      fieldValue: 'Masoud Mousavi',
    },
    {
      fieldName: 'Role',
      fieldValue: 'Senior Front-End Engineer',
    },
    {
      fieldName: 'Experience',
      fieldValue: '4+ Years',
    },
    {
      fieldName: 'Location',
      fieldValue: 'Tehran, Iran · Remote-ready',
    },
    {
      fieldName: 'Phone',
      fieldValue: '+98 916 823 8775',
    },
    {
      fieldName: 'Email',
      fieldValue: 'Masoud.Mousavi.dev@gmail.com',
    },
    {
      fieldName: 'Availability',
      fieldValue: 'Open to senior front-end roles',
    },
    {
      fieldName: 'Languages',
      fieldValue: 'Persian (Native), English (C1 / Fluent)',
    },
  ],
};

export const experience: Experience = {
  title: 'Experience',
  description:
    'A track record of owning complex front-end work across fintech, HR SaaS, and agency products—with measurable improvements to speed, reliability, and team delivery.',
  items: [
    {
      company: 'RBTex',
      position: 'Senior Front-End Developer',
      duration: 'Dec 2024 – Present | Remote',
      highlights: [
        'Architected the core front-end foundation for real-time crypto payment gateways and trading dashboards using Next.js (App Router), React 19, and TypeScript.',
        'Improved Core Web Vitals and reduced initial bundle load times by ~30% through dynamic route-level code splitting, asset preloading, and tree-shaking optimizations.',
        'Designed resilient data synchronization patterns using WebSockets and optimistic UI mutations to guarantee real-time balance accuracy during peak payment windows.',
        'Mentored junior engineers, enforced strict TypeScript typings, and introduced automated PR linting/testing workflows in CI pipelines.',
      ],
    },
    {
      company: 'Pendar Ideas (DivanHR)',
      position: 'Front-End Developer',
      duration: 'May 2024 – Dec 2024 | Tehran, Iran',
      highlights: [
        'Led the technical strategy and phased migration of an enterprise portal from legacy AngularJS/jQuery to React, delivering ~30 complex screens (75% of platform) in 5 months with zero downtime.',
        'Employed the Strangler Fig pattern with side-by-side routing and granular feature flags for incremental production releases without disrupting enterprise clients.',
        'Built and published an internal modular design system (@ui-core) and shared custom hooks library, slashing new feature UI turnaround time across squads.',
        'Architected the "Good Vibes" peer-recognition feed featuring real-time celebratory triggers and leaderboards, driving a 5%–8% uplift in daily active users (DAU).',
      ],
    },
    {
      company: 'Bitbine',
      position: 'Front-End Developer',
      duration: 'May 2023 – Apr 2024 | Tehran, Iran',
      highlights: [
        'Engineered high-frequency trading interfaces managing 2,000–3,000 concurrent WebSocket sessions with TanStack Query and a custom connection manager supporting exponential backoff and delta-merging.',
        'Optimized order book and candlestick chart re-renders under ~300 ms market tick updates by implementing Map-based O(1) state structures and memoized transformations, cutting render durations from ~50 ms to < 5 ms.',
        'Isolated rapid market ticker state streams from order execution forms using Zustand and targeted selectors, eliminating redundant workspace-wide re-renders.',
        'Established comprehensive testing suites utilizing Jest, React Testing Library, and Cypress E2E workflows in CI, cutting production regression hotfixes and rollbacks by ~50%.',
      ],
    },
    {
      company: 'Imorit',
      position: 'Front-End Developer',
      duration: 'Apr 2022 – Mar 2023 | Shiraz, Iran',
      highlights: [
        'Delivered ~25 responsive, pixel-perfect web interfaces from Figma designs, utilizing modern CSS Logical Properties for bi-directional (Persian RTL & English LTR) layout stability.',
        'Developed an interactive, animated corporate meeting-room booking calendar using react-big-calendar, cited as a key differentiator in client satisfaction reviews.',
        'Standardized a reusable Sass component framework and build starter kit, reducing initial project setup time from ~5 hours to ~1 hour while consistently securing 90+ Google Lighthouse performance scores.',
      ],
    },
  ],
};

export const education: Education = {
  title: 'Education & Training',
  description:
    'Combining technical engineering training with strong analytical and communication skills.',
  items: [
    {
      institution: 'Shahid Bahonar University of Kerman',
      degree: 'Bachelor of Arts in English Literature',
      duration: '2017 – 2020',
    },
    {
      institution: 'Karademy Professional Institute',
      degree: 'Full-Stack Web Development Program (MERN Stack)',
      duration: '2021 – 2022',
    },
  ],
};

export const skills: Skills = {
  title: 'Skills',
  description:
    'A production-tested toolkit centered on typed React architecture, real-time data, performance, and reliable delivery.',
  skillList: [
    {
      icon: <FaReact />,
      name: 'React 19',
    },
    {
      icon: <SiNextdotjs />,
      name: 'Next.js · SSR/SSG',
    },
    {
      icon: <SiTypescript />,
      name: 'TypeScript',
    },
    {
      icon: <FaJs />,
      name: 'JavaScript (ES6+)',
    },
    {
      icon: <SiTailwindcss />,
      name: 'Tailwind CSS',
    },
    {
      icon: <SiSass />,
      name: 'Sass/SCSS',
    },
    {
      icon: <FaCode />,
      name: 'Panda CSS',
    },
    {
      icon: <SiRedux />,
      name: 'Redux Toolkit',
    },
    {
      icon: <FaCode />,
      name: 'Zustand',
    },
    {
      icon: <SiReactquery />,
      name: 'TanStack Query',
    },
    {
      icon: <FaAngular />,
      name: 'AngularJS',
    },
    {
      icon: <SiSocketdotio />,
      name: 'WebSockets & SSE',
    },
    {
      icon: <FaBolt />,
      name: 'PWA & IndexedDB',
    },
    {
      icon: <SiGraphql />,
      name: 'GraphQL',
    },
    {
      icon: <SiApollographql />,
      name: 'Apollo Client',
    },
    {
      icon: <SiVitest />,
      name: 'Vitest',
    },
    {
      icon: <SiCypress />,
      name: 'Cypress',
    },
    {
      icon: <SiJest />,
      name: 'Jest',
    },
    {
      icon: <SiTestinglibrary />,
      name: 'Testing Library',
    },
    {
      icon: <SiStorybook />,
      name: 'Storybook',
    },
    {
      icon: <SiVite />,
      name: 'Vite',
    },
    {
      icon: <SiWebpack />,
      name: 'Webpack',
    },
    {
      icon: <SiGit />,
      name: 'Git & CI/CD',
    },
    {
      icon: <FaDocker />,
      name: 'Docker',
    },
    {
      icon: <SiSentry />,
      name: 'Sentry',
    },
    {
      icon: <FaUniversalAccess />,
      name: 'Accessibility & RTL',
    },
    {
      icon: <FaBolt />,
      name: 'Core Web Vitals',
    },
  ],
};
