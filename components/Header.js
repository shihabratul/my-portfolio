'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { profile } from '@/data/site';

const navLinks = [
  { href: '/#projects', label: 'Work' },
  { href: '/#services', label: 'Services' },
  { href: '/#process', label: 'Process' },
  { href: '/#testimonials', label: 'Reviews' },
  { href: '/#contact', label: 'Contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-ink-950/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="container-px mx-auto max-w-7xl flex items-center justify-between h-16 sm:h-20">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-ink-800 text-sm font-semibold text-accent transition-colors group-hover:border-accent/60">
            SR
          </span>
          <span className="hidden sm:block text-sm font-medium text-mist-200">
            {profile.name}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm text-mist-300">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="link-underline hover:text-white transition-colors">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-ink-950 shadow-glow transition-transform hover:-translate-y-0.5 hover:shadow-lg"
          >
            Book a call
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="md:hidden grid h-10 w-10 place-items-center rounded-full border border-white/15 text-mist-200"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            {open ? (
              <path d="M2 2L16 16M16 2L2 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            ) : (
              <path d="M1 4H17M1 9H17M1 14H17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-ink-950/95 backdrop-blur-md">
          <nav className="flex flex-col px-6 py-4 gap-4 text-mist-200">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="py-1 text-base">
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-ink-950"
            >
              Book a call
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
