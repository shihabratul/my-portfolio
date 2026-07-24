import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/data/site';
import Reveal from './Reveal';

export default function Projects() {
  return (
    <section id="projects" className="section-y">
      <div className="container-px mx-auto max-w-7xl">
        <Reveal>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-accent">
            Featured Projects
          </h2>
        </Reveal>
        <Reveal delay={1}>
          <p className="mt-4 max-w-2xl text-2xl font-medium leading-snug text-mist-100 sm:text-3xl">
            Real campaign dashboards, client case studies, and proven results showing how I lower ad costs and scale revenue.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={Math.min(i + 1, 6)}>
              <article className="card-surface group h-full overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1">
                <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-ink-800">
                  <Image
                    src={project.image}
                    alt={`${project.title} dashboard results`}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/0 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-ink-950/70 px-3 py-1 text-xs font-semibold text-accent backdrop-blur-sm">
                    {project.index}
                  </span>
                </div>

                <div className="p-6 sm:p-7">
                  <h3 className="text-lg font-semibold leading-snug text-white sm:text-xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist-400">
                    {project.summary}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {project.bullets.map((b) => (
                      <li key={b.label} className="flex gap-2 text-sm text-mist-300">
                        <span className="mt-0.5 text-accent">&#10132;</span>
                        <span>
                          <span className="font-semibold text-mist-100">{b.label}</span>{' '}
                          {b.detail}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/case-studies/${project.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent link-underline"
                  >
                    Read Full Case Study
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
