import { closingCta, profile } from '@/data/site';
import Reveal from './Reveal';

export default function CTA() {
  return (
    <section id="contact" className="section-y relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-glow-radial" />
      <div className="container-px mx-auto max-w-5xl relative text-center">
        <Reveal>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-accent">
            {closingCta.heading}
          </h2>
        </Reveal>
        <Reveal delay={1}>
          <p className="mt-5 text-3xl font-semibold leading-tight text-white sm:text-4xl">
            {closingCta.subheading}
          </p>
        </Reveal>
        <Reveal delay={2}>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-mist-300">
            {closingCta.body}
          </p>
        </Reveal>
        <Reveal delay={3}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-ink-950 shadow-glow transition-transform hover:-translate-y-0.5"
            >
              Email {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-mist-200 transition-colors hover:border-white/30 hover:text-white"
            >
              Message on LinkedIn
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
