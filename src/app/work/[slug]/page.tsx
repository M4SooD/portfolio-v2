import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Check, Github, Layers, Lightbulb, Terminal } from 'lucide-react';
import { deepDives, getDeepDiveBySlug, getDeepDivesByProject } from '@/constants/deep-dives';

interface DeepDivePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return deepDives.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: DeepDivePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = getDeepDiveBySlug(slug);

  if (!note) {
    return { title: 'Deep Dive Not Found' };
  }

  return {
    title: `${note.company} Deep Dive`,
    description: note.subtitle,
    alternates: { canonical: `/work/${note.slug}` },
  };
}

export default async function DeepDivePage({ params }: DeepDivePageProps) {
  const { slug } = await params;
  const note = getDeepDiveBySlug(slug);

  if (!note) {
    notFound();
  }

  const sameProjectNotes = getDeepDivesByProject(note.projectSlug).filter(
    (item) => item.slug !== note.slug,
  );
  const relatedNotes = deepDives
    .filter((item) => item.projectSlug !== note.projectSlug)
    .slice(0, 4);

  return (
    <article className="section-shell">
      <div className="container max-w-4xl">
        <Link
          href={`/work?project=${note.projectSlug}`}
          prefetch={false}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to {note.company} in Selected Work
        </Link>

        <header className="mt-8 border-b border-border/80 pb-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <span className="text-primary">Technical Deep Dive · {note.projectNum}</span>
            <span aria-hidden="true">·</span>
            <span>{note.readingTime}</span>
          </div>

          <h1 className="mt-4 text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-balance sm:text-5xl">
            {note.title}
          </h1>

          <p className="mt-5 text-base leading-8 text-muted-foreground sm:text-lg">
            {note.subtitle}
          </p>

          <dl className="mt-8 grid gap-4 rounded-2xl border border-border/80 bg-card/75 p-5 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted-foreground">
                Context
              </dt>
              <dd className="mt-1.5 text-sm font-medium">{note.company}</dd>
            </div>
            <div>
              <dt className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted-foreground">
                Role
              </dt>
              <dd className="mt-1.5 text-sm font-medium">{note.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted-foreground">
                Period
              </dt>
              <dd className="mt-1.5 text-sm font-medium">{note.period}</dd>
            </div>
          </dl>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
            {note.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-primary/20 bg-primary/8 px-3 py-1 font-mono text-xs text-primary"
              >
                {tech}
              </li>
            ))}
          </ul>
        </header>

        <section aria-label="Measured outcomes" className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {note.metrics.map((metric) => (
            <div key={metric.label} className="surface rounded-2xl p-4">
              <p className="font-mono text-2xl font-semibold tracking-tight tabular-nums text-primary">
                {metric.value}
              </p>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">{metric.label}</p>
            </div>
          ))}
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold tracking-[-0.03em]">The engineering problem</h2>
          <p className="mt-4 text-base leading-8 text-muted-foreground">{note.problem}</p>
        </section>

        <section className="mt-12">
          <div className="flex items-center gap-2.5">
            <Layers aria-hidden="true" className="size-5 text-primary" />
            <h2 className="text-2xl font-semibold tracking-[-0.03em]">{note.diagramTitle}</h2>
          </div>

          <ol className="mt-6 grid gap-3 sm:grid-cols-2">
            {note.diagramSteps.map((step, index) => (
              <li key={step.stage} className="surface relative rounded-2xl p-5">
                <div className="flex items-center gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-primary/12 font-mono text-xs font-semibold text-primary">
                    0{index + 1}
                  </span>
                  <h3 className="text-sm font-semibold tracking-tight">{step.stage}</h3>
                </div>
                <p className="mt-3 text-xs leading-6 text-muted-foreground">{step.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold tracking-[-0.03em]">
            Key architectural decisions &amp; trade-offs
          </h2>
          <div className="mt-6 space-y-4">
            {note.decisions.map((decision) => (
              <div key={decision.title} className="surface rounded-2xl p-6">
                <h3 className="text-lg font-semibold tracking-tight">{decision.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{decision.rationale}</p>
                <p className="mt-3 border-t border-border/70 pt-3 text-xs leading-6 text-muted-foreground">
                  <span className="font-mono font-semibold uppercase tracking-wider text-primary">
                    Trade-off:{' '}
                  </span>
                  {decision.tradeoff}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <div className="flex items-center gap-2.5">
            <Terminal aria-hidden="true" className="size-5 text-primary" />
            <h2 className="text-2xl font-semibold tracking-[-0.03em]">{note.codeTitle}</h2>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">{note.codeCaption}</p>
          <pre className="mt-4 overflow-x-auto rounded-2xl border border-border/90 bg-[#0d1117] p-5 font-mono text-xs leading-6 text-zinc-100 shadow-sm">
            <code>{note.codeSnippet}</code>
          </pre>
        </section>

        <section className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="surface rounded-2xl p-6">
            <h2 className="text-lg font-semibold tracking-tight">Measured impact</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
              {note.outcomes.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface rounded-2xl p-6">
            <div className="flex items-center gap-2">
              <Lightbulb aria-hidden="true" className="size-4 text-primary" />
              <h2 className="text-lg font-semibold tracking-tight">Takeaways</h2>
            </div>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
              {note.lessons.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-border/80 pt-8">
          {note.liveUrl ? (
            <Link
              href={note.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5"
            >
              {note.liveLabel ?? 'Visit live site'}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          ) : null}
          {note.githubUrl ? (
            <Link
              href={note.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-semibold shadow-sm transition hover:border-primary/40 hover:text-primary"
            >
              <Github aria-hidden="true" className="size-4" />
              Source code
            </Link>
          ) : null}
          <Link
            href="/contact"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-semibold shadow-sm transition hover:border-primary/40 hover:text-primary"
          >
            Discuss this architecture
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        {sameProjectNotes.length > 0 ? (
          <aside className="mt-14 border-t border-border/80 pt-10">
            <p className="eyebrow">More notes from {note.company}</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {sameProjectNotes.map((related) => (
                <Link
                  key={related.slug}
                  href={`/work/${related.slug}`}
                  className="surface group rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-primary/30"
                >
                  <p className="font-mono text-[0.7rem] uppercase tracking-widest text-primary">
                    {related.readingTime}
                  </p>
                  <p className="mt-2 text-base font-semibold tracking-tight transition-colors group-hover:text-primary">
                    {related.title}
                  </p>
                </Link>
              ))}
            </div>
          </aside>
        ) : null}

        <aside className="mt-14 border-t border-border/80 pt-10">
          <p className="eyebrow">More deep dives</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {relatedNotes.map((related) => (
              <Link
                key={related.slug}
                href={`/work/${related.slug}`}
                className="surface group rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-primary/30"
              >
                <p className="font-mono text-[0.7rem] uppercase tracking-widest text-primary">
                  {related.company}
                </p>
                <p className="mt-2 text-base font-semibold tracking-tight transition-colors group-hover:text-primary">
                  {related.title}
                </p>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </article>
  );
}
