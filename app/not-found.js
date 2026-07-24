import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-24 text-center">
      <span className="text-sm font-semibold uppercase tracking-widest text-accent">404</span>
      <h1 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
        This page took a wrong turn.
      </h1>
      <p className="mt-4 max-w-md text-mist-400">
        The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink-950"
      >
        Back to home
      </Link>
    </div>
  );
}
