import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects } from '@/constants/work';
import rbtexPreview from '../../../public/assets/work/rbtex.jpg';
import songDropPreview from '../../../public/assets/work/song-drop.png';

export const FeaturedWork = () => {
  const featuredProjects = [projects[0], projects[2], projects[4]];

  return (
    <section className="section-shell">
      <div className="container">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.04em] text-balance sm:text-4xl">
              Projects where craft meets engineering.
            </h2>
          </div>
          <Link
            href="/work"
            prefetch={false}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            View all projects
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {featuredProjects.map((project, index) => {
            const href = `/work?project=${project.slug}`;
            const displayNum = String(index + 1).padStart(2, '0');
            const staticSrc =
              project.slug === 'rbtex'
                ? rbtexPreview
                : project.slug === 'song-drop'
                  ? songDropPreview
                  : null;

            return (
              <article
                key={project.slug}
                className="group surface flex flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:border-primary/30"
              >
                <Link href={href} prefetch={false} className="flex h-full flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                    {project.image ? (
                      <Image
                        src={staticSrc ?? project.image}
                        alt={`${project.title} project preview`}
                        fill
                        placeholder={staticSrc ? 'blur' : 'empty'}
                        sizes="(min-width: 1280px) 385px, (min-width: 1024px) 31vw, calc(100vw - 40px)"
                        className={`${
                          project.imageFit === 'contain'
                            ? 'object-contain p-10'
                            : 'object-cover object-top'
                        } transition duration-500 group-hover:scale-[1.03]`}
                      />
                    ) : null}
                    <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[0.68rem] font-medium text-white/90 backdrop-blur-md">
                      {project.kind === 'independent' ? 'Open-source · Live' : 'Case study'}
                    </div>
                    <div className="absolute right-4 top-4 grid size-10 place-items-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-md transition group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-xl font-semibold tracking-tight transition-colors group-hover:text-primary">
                        {project.title}
                      </h3>
                      <span className="font-mono text-xs tracking-widest text-muted-foreground">
                        {displayNum}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {project.summary}
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                      <ul className="flex flex-wrap gap-x-3 gap-y-1">
                        {project.stack.slice(0, 3).map((item) => (
                          <li key={item.name} className="font-mono text-[0.72rem] text-primary">
                            {item.name}
                          </li>
                        ))}
                      </ul>
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                        Details
                        <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
