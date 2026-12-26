'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BookOpen, Check, Github, LockKeyhole } from 'lucide-react';
import type { Swiper as SwiperType } from 'swiper';
import { projects } from '@/constants/work';
import WorkSlider from './WorkSlider';

const WorkShowcase = () => {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);
  const project = projects[activeProjectIndex];

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('project');
    if (!slug) return;

    const matchedIndex = projects.findIndex((item) => item.slug === slug);
    if (matchedIndex > 0) {
      swiperRef.current?.slideTo(matchedIndex, 0);
    }
  }, []);

  const updateProjectUrl = (index: number) => {
    const nextSlug = projects[index]?.slug;
    if (!nextSlug) return;
    const url = new URL(window.location.href);
    url.searchParams.set('project', nextSlug);
    window.history.replaceState(null, '', url.toString());
  };

  const handleSlideChange = (swiper: SwiperType) => {
    setActiveProjectIndex(swiper.activeIndex);
    updateProjectUrl(swiper.activeIndex);
  };

  const handleSelectProject = (index: number) => {
    setActiveProjectIndex(index);
    swiperRef.current?.slideTo(index);
    updateProjectUrl(index);
  };

  return (
    <div className="mt-10">
      <div
        role="tablist"
        aria-label="Jump to project"
        className="flex flex-wrap gap-2"
      >
        {projects.map((item, index) => {
          const isActive = index === activeProjectIndex;

          return (
            <button
              key={item.slug}
              id={`tab-${item.slug}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${item.slug}`}
              onClick={() => handleSelectProject(index)}
              className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                isActive
                  ? 'border-primary bg-primary/12 text-primary'
                  : 'border-border/80 bg-card/65 text-muted-foreground hover:border-primary/35 hover:text-foreground'
              }`}
            >
              <span className="font-mono font-semibold">{item.num}</span>
              <span>{item.title}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
      <article
        id={`panel-${project.slug}`}
        role="tabpanel"
        aria-labelledby={`tab-${project.slug}`}
        className="order-2 lg:order-1 lg:sticky lg:top-28"
        aria-live="polite"
        aria-atomic="true"
      >
        <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          <span className="text-primary">{project.num}</span>
          <span className="h-px w-8 bg-border" />
          {project.category}
        </div>
        <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">{project.title}</h2>
        <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground">{project.description}</p>

        {project.role || project.period ? (
          <dl className="mt-6 grid gap-3 rounded-2xl border border-border/80 bg-card/60 p-4 sm:grid-cols-2">
            {project.role ? (
              <div>
                <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-muted-foreground">Role</dt>
                <dd className="mt-1.5 text-sm font-medium">{project.role}</dd>
              </div>
            ) : null}
            {project.period ? (
              <div>
                <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-muted-foreground">Period</dt>
                <dd className="mt-1.5 text-sm font-medium">{project.period}</dd>
              </div>
            ) : null}
          </dl>
        ) : null}

        {project.highlights ? (
          <ul className="mt-6 space-y-2.5 text-sm leading-6 text-muted-foreground">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-2.5">
                <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {project.architectureNote ? (
          <div className="mt-6 rounded-2xl border border-primary/15 bg-primary/5 p-4">
            <p className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.18em] text-primary">
              Architecture decision
            </p>
            <p className="mt-1.5 text-xs leading-6 text-muted-foreground">
              {project.architectureNote}
            </p>
          </div>
        ) : null}

        <ul className="mt-7 flex flex-wrap gap-2" aria-label={`${project.title} technology stack`}>
          {project.stack.map((item) => (
            <li key={item.name} className="rounded-full border border-primary/15 bg-primary/6 px-3 py-1.5 text-xs text-primary">
              {item.name}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-2.5">
          {project.hasDeepDive ? (
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5"
            >
              <BookOpen aria-hidden="true" className="size-4" />
              Read deep dive
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          ) : null}
          {project.live ? (
            <Link
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition hover:-translate-y-0.5 ${
                project.hasDeepDive
                  ? 'border border-border bg-card shadow-sm hover:border-primary/40 hover:text-primary dark:bg-card/70'
                  : 'bg-primary text-primary-foreground'
              }`}
            >
              {project.liveLabel ?? 'View live project'}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          ) : null}
          {project.github ? (
            <Link
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-semibold shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary dark:bg-card/70"
            >
              <Github aria-hidden="true" className="size-4" />
              Source code
            </Link>
          ) : null}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4 text-xs text-muted-foreground">
          <span className="font-mono">
            {String(activeProjectIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
          {!project.github && project.kind === 'professional' ? (
            <span className="inline-flex items-center gap-1.5">
              <LockKeyhole aria-hidden="true" className="size-3.5 text-primary/80" />
              Private company code
            </span>
          ) : null}
        </div>
      </article>

      <div className="order-1 min-w-0 lg:order-2">
        <WorkSlider
          projects={projects}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            if (activeProjectIndex > 0 && swiper.activeIndex !== activeProjectIndex) {
              swiper.slideTo(activeProjectIndex, 0);
            }
          }}
          handleSlideChange={handleSlideChange}
        />
      </div>
    </div>
    </div>
  );
};

export default WorkShowcase;
