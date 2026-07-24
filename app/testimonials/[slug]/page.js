import Link from 'next/link';
import { notFound } from 'next/navigation';
import { testimonials, profile } from '@/data/site';
import Reveal from '@/components/Reveal';

export function generateStaticParams() {
  return testimonials.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }) {
  const testimonial = testimonials.find((t) => t.slug === params.slug);
  if (!testimonial) return {};

  return {
    title: `${testimonial.name} on working with ${profile.name}`,
    description: testimonial.headline,
  };
}

export default function TestimonialPage({ params }) {
  const testimonial = testimonials.find((t) => t.slug === params.slug);
  if (!testimonial) notFound();

  return (
    <article className="pt-32 pb-24 sm:pt-40">
      <div className="container-px mx-auto max-w-3xl">
        <Reveal>
          <Link href="/#testimonials" className="inline-flex items-center gap-2 text-sm font-medium text-mist-400 hover:text-white transition-colors">
            ← Back to all recommendations
          </Link>
        </Reveal>

        <Reveal delay={1}>
          <div className="mt-10 card-surface rounded-3xl p-8 sm:p-10">
            <svg width="36" height="28" viewBox="0 0 28 22" fill="none" className="text-accent/60">
              <path
                d="M0 22V13.4C0 8.9 1.4 5.4 4.2 2.9C7 0.4 10.3 -0.5 14 0.2L13 4.6C10.9 4.3 9.1 4.7 7.6 5.8C6.1 6.9 5.3 8.5 5.2 10.6H9.8V22H0ZM14.2 22V13.4C14.2 8.9 15.6 5.4 18.4 2.9C21.2 0.4 24.5 -0.5 28.2 0.2L27.2 4.6C25.1 4.3 23.3 4.7 21.8 5.8C20.3 6.9 19.5 8.5 19.4 10.6H24V22H14.2Z"
                fill="currentColor"
              />
            </svg>

            <h1 className="mt-6 text-2xl font-semibold leading-snug text-white sm:text-3xl">
              {testimonial.headline}
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-mist-300">
              &ldquo;{testimonial.quote}&rdquo;
            </p>

            <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-accent/10 text-base font-semibold text-accent">
                {testimonial.name.split(' ').map((n) => n[0]).join('')}
              </span>
              <div>
                <p className="text-base font-semibold text-white">{testimonial.name}</p>
                <p className="text-sm text-mist-400">
                  {testimonial.role}
                  {testimonial.company ? ` · ${testimonial.company}` : ''}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={2}>
          <div className="mt-12 text-center">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-ink-950 shadow-glow transition-transform hover:-translate-y-0.5"
            >
              Start your own success story
            </Link>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
