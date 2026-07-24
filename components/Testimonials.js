import Link from 'next/link';
import { testimonials } from '@/data/site';
import Reveal from './Reveal';

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-y border-t border-white/5 bg-ink-900/40">
      <div className="container-px mx-auto max-w-7xl">
        <Reveal>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-accent">
            Recommendations
          </h2>
        </Reveal>
        <Reveal delay={1}>
          <p className="mt-4 max-w-2xl text-2xl font-medium leading-snug text-mist-100 sm:text-3xl">
            Feedback from local business owners and clients I&rsquo;ve helped scale through high-performing Google Ads campaigns.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.slug} delay={Math.min(i + 1, 6)}>
              <Link
                href={`/testimonials/${t.slug}`}
                className="card-surface group flex h-full flex-col rounded-2xl p-7 transition-colors hover:border-accent/40"
              >
                <svg width="28" height="22" viewBox="0 0 28 22" fill="none" className="text-accent/60">
                  <path
                    d="M0 22V13.4C0 8.9 1.4 5.4 4.2 2.9C7 0.4 10.3 -0.5 14 0.2L13 4.6C10.9 4.3 9.1 4.7 7.6 5.8C6.1 6.9 5.3 8.5 5.2 10.6H9.8V22H0ZM14.2 22V13.4C14.2 8.9 15.6 5.4 18.4 2.9C21.2 0.4 24.5 -0.5 28.2 0.2L27.2 4.6C25.1 4.3 23.3 4.7 21.8 5.8C20.3 6.9 19.5 8.5 19.4 10.6H24V22H14.2Z"
                    fill="currentColor"
                  />
                </svg>
                <h3 className="mt-5 text-lg font-semibold leading-snug text-white">
                  {t.headline}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-mist-400">
                  {t.quote}
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-accent/10 text-sm font-semibold text-accent">
                    {t.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-mist-400">{t.role}</p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
