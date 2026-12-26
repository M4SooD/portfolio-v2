<div align="center">

# Masoud Mousavi — Portfolio v3

**An evidence-led portfolio for a Senior Front-End Engineer building real-time fintech and SaaS products.**

[Live portfolio](https://m4sood-dev.vercel.app) · [LinkedIn](https://www.linkedin.com/in/masood-moosavi/) · [Email](mailto:Masoud.Mousavi.dev@gmail.com)

![Version](https://img.shields.io/badge/version-3.0.0-087A55?style=flat-square)
[![Quality Gate](https://github.com/M4SooD/portfolio-v2/actions/workflows/quality.yml/badge.svg)](https://github.com/M4SooD/portfolio-v2/actions/workflows/quality.yml)
[![Lighthouse CI](https://github.com/M4SooD/portfolio-v2/actions/workflows/lighthouse.yml/badge.svg)](https://github.com/M4SooD/portfolio-v2/actions/workflows/lighthouse.yml)
![Next.js](https://img.shields.io/badge/Next.js_16-0A0A0A?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-0A0A0A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-0A0A0A?style=flat-square&logo=typescript&logoColor=3178C6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-0A0A0A?style=flat-square&logo=tailwindcss&logoColor=06B6D4)

</div>

![Portfolio homepage](./public/assets/preview.jpg)

## Overview

This repository contains my personal portfolio: a focused showcase of my front-end experience, technical strengths, and selected projects. The interface is designed for quick recruiter and hiring-manager scanning while still demonstrating production-minded engineering decisions.

The portfolio emphasizes:

- Résumé-backed case studies with measurable performance and reliability outcomes
- Honest presentation of private company work without exposing proprietary code
- Public technical proof through [Song Drop](https://github.com/M4SooD/song-drop) ([live app](https://the-song-drop.masdood123.workers.dev/)), a Serverless Edge music streaming PWA & Telegram Mini App
- Responsive, accessible interaction across desktop and mobile
- Persistent light and dark themes with an accessible keyboard-friendly switch
- Server-rendered content with minimal client-side JavaScript
- Dedicated pages for expertise, experience, selected work, and contact
- Secure, validated contact-form delivery through Resend
- Search metadata, Open Graph, robots, sitemap, and a custom not-found page

## Career proof at a glance

| Context | Engineering contribution | Outcome |
| --- | --- | --- |
| RBTex · fintech | Route splitting, lazy loading, tree shaking, and performance budgets | ~30% faster initial load |
| Bitbine · real-time crypto | Optimized order-book and candlestick transforms | ~50ms reduced to <5ms |
| Bitbine · release reliability | Jest, Testing Library, and Cypress coverage in CI | ~50% fewer emergency rollbacks |
| Pendar Ideas · HR SaaS | Strangler Fig AngularJS/jQuery-to-React migration & `@ui-core` design system | ~30 screens (75% of portal) in 5 months, zero downtime |
| Imorit · agency products | Reusable Sass component framework & build starter kit | Setup reduced from ~5 hours to ~1 hour; 90+ Lighthouse |

## Technical highlights

| Area | Implementation |
| --- | --- |
| Framework | Next.js 16 App Router with React 19 and Cache Components |
| Rendering | Static generation for portfolio pages; dynamic route only for contact delivery |
| Styling | Tailwind CSS 4, responsive light/dark design tokens, reduced-motion support |
| Components | Radix UI primitives for accessible tabs, sheets, selects, and tooltips |
| Media | `next/image` responsive sizing, preloaded LCP media, blur placeholders, and route-specific loading |
| Contact | Server-side parsing, validation, HTML escaping, honeypot protection, and Resend |
| SEO | Route metadata, canonical URL, Open Graph, Twitter cards, robots, and sitemap |
| Quality | Automated GitHub quality gates, Lighthouse budgets, Vitest, strict TypeScript, ESLint, and production builds |

## Project structure

```text
src/
├── app/                 # App Router pages, metadata, sitemap, robots, and API route
├── components/
│   ├── contact/         # Contact form and submission states
│   ├── home/            # Hero, proof points, expertise, and featured work
│   ├── layout/          # Header, navigation, mobile menu, and footer
│   ├── resume/          # Experience, skills, education, and profile content
│   ├── theme/           # Persistent color-mode provider and accessible switch
│   ├── ui/              # Reusable Radix-based primitives
│   └── work/            # Interactive project showcase
├── constants/           # Portfolio, résumé, and contact content
└── lib/                 # Shared utilities
```

## Getting started

### Prerequisites

- Node.js 22 or newer
- npm 10 or newer

### Installation

```bash
git clone https://github.com/M4SooD/portfolio-v2.git
cd portfolio-v2
npm install
```

Create a local environment file:

```bash
cp .env.example .env.local
```

Then configure the contact form:

```env
RESEND_API_KEY=re_your_api_key
CONTACT_EMAIL=you@example.com
# Optional in production; use an address on a verified Resend domain
RESEND_FROM_EMAIL=Portfolio Contact <portfolio@your-domain.com>
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

```bash
npm run dev      # Start the local development server
npm run lint     # Run ESLint across the repository
npm run typecheck # Validate TypeScript without emitting files
npm test         # Run the regression test suite
npm run build    # Create and validate the production build
npm run start    # Serve the production build
npm run check    # Run the complete local quality gate
```

## Quality automation

- **Quality Gate** runs linting, TypeScript validation, tests, and a production build for pull requests and updates to `master`.
- **Lighthouse CI** audits the homepage and key portfolio routes twice, enforces performance and accessibility budgets, and stores the reports as private workflow artifacts.
- **Release** validates version tags before creating a GitHub release with generated notes.

## Versioning and releases

The current portfolio milestone is **3.0.0**. The repository follows semantic versioning for meaningful portfolio milestones:

- Patch releases contain copy, styling, and bug fixes.
- Minor releases add projects, sections, or non-breaking capabilities.
- Major releases represent a substantial redesign or architectural iteration.

After a release commit reaches `master`, pushing a matching tag such as `v3.0.0` creates the GitHub release automatically. Releases are reserved for meaningful milestones rather than every content edit. See [CHANGELOG.md](./CHANGELOG.md) for release history.

## Deployment

The project is optimized for Vercel:

1. Import the GitHub repository into Vercel.
2. Add `RESEND_API_KEY`, `CONTACT_EMAIL`, and optionally `RESEND_FROM_EMAIL`.
3. Deploy. Next.js will statically generate the public portfolio routes and keep the contact endpoint dynamic.

## Content principles

- Claims are tied to outcomes from my current résumé.
- Private client and company code is identified clearly instead of represented as open source.
- Public projects are featured only when the repository supports the description shown in the UI.
- The interface is written for fast recruiter scanning, with deeper implementation detail available on the work and experience pages.

## Customization

- Profile and experience content: `src/constants/resume.tsx`
- Project data: `src/constants/work.tsx`
- Homepage positioning: `src/components/home/Hero.tsx`
- Theme tokens and global visual system: `src/app/globals.css`
- **Résumé PDF:** `public/assets/Masoud Mousavi - Senior Front-End Engineer.pdf`
- Social preview image: `public/assets/preview.jpg`

---

<div align="center">

Designed and built by [Masoud Mousavi](https://github.com/M4SooD).

</div>
