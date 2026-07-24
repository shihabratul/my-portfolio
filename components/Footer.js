import Link from 'next/link';
import { profile } from '@/data/site';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-ink-950">
      <div className="container-px mx-auto max-w-7xl py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-ink-800 text-sm font-semibold text-accent">
              SR
            </span>
            <span className="text-sm font-medium text-mist-200">{profile.name}</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-mist-400">
            {profile.tagline}
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-mist-400">Explore</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-mist-300">
            <li><a href="/#projects" className="hover:text-white transition-colors">Featured Projects</a></li>
            <li><a href="/#services" className="hover:text-white transition-colors">Core Services</a></li>
            <li><a href="/#process" className="hover:text-white transition-colors">Work Process</a></li>
            <li><a href="/#testimonials" className="hover:text-white transition-colors">Recommendations</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-mist-400">Get in touch</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-mist-300">
            <li>
              <a href={`mailto:${profile.email}`} className="hover:text-white transition-colors break-all">
                {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container-px mx-auto max-w-7xl py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-mist-400">
          <p>© {year} {profile.name}. All rights reserved.</p>
          <p>Google Ads Specialist for Local Service Businesses</p>
        </div>
      </div>
    </footer>
  );
}
