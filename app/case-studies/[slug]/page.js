import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '@/data/site';
import Reveal from '@/components/Reveal';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return {};

  return {
    title: project.caseStudy.heading,
    description: project.summary,
    openGraph: {
      title: project.caseStudy.heading,
      description: project.summary,
      images: [project.detailImage],
    },
  };
}

export default function CaseStudyPage({ params }) {
  const index = projects.findIndex((p) => p.slug === params.slug);
  const project = projects[index];

  if (!project) notFound();

  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const { caseStudy } = project;

  return (
    <article className="pt-32 pb-24 sm:pt-40">
      <div className="container-px mx-auto max-w-4xl">
        <Reveal>
          <Link href="/#projects" className="inline-flex items-center gap-2 text-sm font-medium text-mist-400 hover:text-white transition-colors">
            ← Back to all projects
          </Link>
        </Reveal>

        <Reveal delay={1}>
          <span className="mt-8 inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent">
            Case Study {project.index}
          </span>
        </Reveal>

        <Reveal delay={2}>
          <h1 className="mt-5 text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            {caseStudy.heading}
          </h1>
        </Reveal>

        <Reveal delay={3}>
          <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-ink-800">
            <Image
              src={project.detailImage}
              alt={`${project.title} campaign dashboard`}
              width={1200}
              height={400}
              className="w-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={4}>
          <div className="mt-12">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-accent">
              Key Metrics Summary
            </h2>
            <dl className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-2">
              {caseStudy.metrics.map((m) => (
                <div key={m.label} className="bg-ink-900 p-5">
                  <dt className="text-xs font-medium uppercase tracking-wide text-mist-400">{m.label}</dt>
                  <dd className="mt-1.5 text-lg font-semibold text-white">{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <Reveal delay={5}>
          <div className="mt-12">
            <h2 className="text-xl font-semibold text-white">{caseStudy.challengeHeading}</h2>
            <p className="mt-4 text-base leading-relaxed text-mist-300">{caseStudy.challenge}</p>
          </div>
        </Reveal>

        <Reveal delay={6}>
          <div className="mt-12">
            <h2 className="text-xl font-semibold text-white">{caseStudy.strategyHeading}</h2>
            <ul className="mt-5 space-y-4">
              {caseStudy.strategy.map((s) => (
                <li key={s.label} className="card-surface rounded-xl p-5">
                  <p className="flex gap-2 text-sm leading-relaxed text-mist-300">
                    <span className="text-accent">&#10132;</span>
                    <span>
                      <span className="font-semibold text-mist-100">{s.label}:</span> {s.detail}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-12 rounded-2xl border border-accent/20 bg-accent/5 p-7">
            <h2 className="text-xl font-semibold text-white">{caseStudy.resultsHeading}</h2>
            <ul className="mt-5 space-y-3">
              {caseStudy.results.map((r, i) => (
                <li key={i} className="flex gap-2 text-sm leading-relaxed text-mist-200">
                  <span className="text-accent">&#10132;</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href={`/case-studies/${prev.slug}`}
            className="group flex items-center gap-3 text-sm text-mist-400 hover:text-white transition-colors"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 transition-colors group-hover:border-accent/50">←</span>
            <span>
              <span className="block text-xs uppercase tracking-widest text-mist-400">Previous</span>
              {prev.title}
            </span>
          </Link>
          <Link
            href={`/case-studies/${next.slug}`}
            className="group flex items-center gap-3 text-right text-sm text-mist-400 hover:text-white transition-colors sm:flex-row-reverse"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 transition-colors group-hover:border-accent/50">→</span>
            <span>
              <span className="block text-xs uppercase tracking-widest text-mist-400">Next</span>
              {next.title}
            </span>
          </Link>
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-ink-950 shadow-glow transition-transform hover:-translate-y-0.5"
          >
            Discuss a campaign like this
          </Link>
        </div>
      </div>
    </article>
  );
}
