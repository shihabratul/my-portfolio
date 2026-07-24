import { provenResults } from '@/data/site';
import Reveal from './Reveal';

export default function ProvenResults() {
  return (
    <section className="relative border-y border-white/5 bg-ink-900/60">
      <div className="container-px mx-auto max-w-7xl py-16 sm:py-20">
        <Reveal>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-accent">
            Proven Results
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-2 lg:grid-cols-5">
          {provenResults.map((item, i) => (
            <Reveal key={item.label} delay={Math.min(i + 1, 6)} className="bg-ink-900 p-6 sm:p-7">
              <p className="text-3xl font-semibold text-white sm:text-4xl">{item.stat}</p>
              <p className="mt-3 text-sm font-medium text-mist-100">{item.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-mist-400">{item.detail}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
