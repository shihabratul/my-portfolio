import Image from 'next/image';
import { profile } from '@/data/site';
import Reveal from './Reveal';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-glow-radial" />
      <div className="pointer-events-none absolute -top-24 right-[-10%] h-72 w-72 rounded-full bg-accent/10 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute top-40 left-[-8%] h-72 w-72 rounded-full bg-signal-violet/10 blur-3xl animate-float-slow" />

      <div className="container-px mx-auto max-w-7xl relative grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-mist-300">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-soft" />
              Google Ads Specialist
            </span>
          </Reveal>

          <Reveal delay={1}>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">
              Hi, I&rsquo;m{' '}
              <span className="text-gradient">{profile.firstName}</span>
            </h1>
          </Reveal>

          <Reveal delay={2}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist-300">
              {profile.tagline}
            </p>
          </Reveal>

          <Reveal delay={3}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-mist-400">
              {profile.subTagline}
            </p>
          </Reveal>

          <Reveal delay={4}>
            <p className="mt-6 max-w-xl text-base font-medium text-mist-200">
              {profile.ctaLine}
            </p>
          </Reveal>

          <Reveal delay={5}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-ink-950 shadow-glow transition-transform hover:-translate-y-0.5"
              >
                Let&rsquo;s discuss your campaign
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-mist-200 transition-colors hover:border-white/30 hover:text-white"
              >
                See featured projects
              </a>
            </div>
          </Reveal>

          <Reveal delay={6}>
            <div className="mt-10 flex items-center gap-6 text-sm text-mist-400">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-white transition-colors">
                LinkedIn
              </a>
              <span className="h-1 w-1 rounded-full bg-mist-400/50" />
              <a href={profile.facebook} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-white transition-colors">
                Facebook
              </a>
              <span className="h-1 w-1 rounded-full bg-mist-400/50" />
              <a href={`mailto:${profile.email}`} className="link-underline hover:text-white transition-colors">
                Email
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={3} className="relative">
          <div className="relative mx-auto max-w-lg">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-accent/20 via-signal-blue/10 to-transparent blur-2xl" />
            <div className="card-surface relative overflow-hidden rounded-[1.75rem] p-2">
              <Image
                src="/images/hero.png"
                alt="Google Ads performance dashboard illustration"
                width={1200}
                height={960}
                priority
                className="w-full rounded-[1.4rem] object-cover"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
