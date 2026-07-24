import { services } from '@/data/site';
import Reveal from './Reveal';

export default function Services() {
  return (
    <section id="services" className="section-y border-t border-white/5 bg-ink-900/40">
      <div className="container-px mx-auto max-w-7xl">
        <Reveal>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-accent">
            Core Services
          </h2>
        </Reveal>
        <Reveal delay={1}>
          <p className="mt-4 max-w-2xl text-2xl font-medium leading-snug text-mist-100 sm:text-3xl">
            End-to-end Google Ads management tailored for local service businesses.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={Math.min(i + 1, 6)}>
              <div className="card-surface h-full rounded-2xl p-6 transition-colors hover:border-accent/40">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent">
                  →
                </span>
                <h3 className="mt-5 text-base font-semibold text-white">{service.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-mist-400">{service.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
