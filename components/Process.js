import { process } from '@/data/site';
import Reveal from './Reveal';

export default function Process() {
  return (
    <section id="process" className="section-y">
      <div className="container-px mx-auto max-w-7xl">
        <Reveal>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-accent">
            My Work Process
          </h2>
        </Reveal>
        <Reveal delay={1}>
          <p className="mt-4 max-w-2xl text-2xl font-medium leading-snug text-mist-100 sm:text-3xl">
            A straightforward, proven 4-step framework to launch, optimize, and scale your local campaigns without any guesswork.
          </p>
        </Reveal>

        <div className="relative mt-16 grid gap-10 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block" />
          {process.map((item, i) => (
            <Reveal key={item.step} delay={Math.min(i + 1, 6)} className="relative">
              <div className="flex items-center gap-4 lg:block">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-accent/40 bg-ink-900 text-sm font-semibold text-accent">
                  {item.step}
                </span>
                <h3 className="text-lg font-semibold text-white lg:mt-6">{item.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-mist-400 lg:ml-0 ml-16">
                {item.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
