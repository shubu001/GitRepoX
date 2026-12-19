import { ArrowUp, Globe2Icon } from 'lucide-react';
import Logo from './Logo';
import { GithubIcon, LinkedinIcon, XIcon } from './Icons';
import { NAV_LINKS, SITE } from '../config';
import { scrollToId } from '../lib/scroll';

const SOCIAL = [
  { label: 'GitHub', href: SITE.github, icon: GithubIcon },
  { label: 'LinkedIn', href: SITE.linkedin, icon: LinkedinIcon },
  {
    label: 'Portfolio',
    href: 'https://shubhamhub.vercel.app',
    icon: Globe2Icon,
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] px-5 py-12 sm:px-8">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-white/45">
            AI-powered GitHub intelligence. Your code, without the mystery.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/55">
          {[{ label: 'Analyzer', href: '#analyzer' }, ...NAV_LINKS].map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(link.href.replace('#', ''));
              }}
              className="transition-colors hover:text-neon"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {SOCIAL.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/60 transition-all hover:-translate-y-0.5 hover:border-neon/40 hover:text-neon"
            >
              <Icon className="h-[18px] w-[18px]" />
            </a>
          ))}
          <button
            type="button"
            onClick={() => scrollToId('top')}
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/60 transition-all hover:-translate-y-0.5 hover:border-neon/40 hover:text-neon"
          >
            <ArrowUp className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-[1180px] flex-col gap-2 border-t border-white/[0.06] pt-6 font-mono text-[11px] text-white/30 sm:flex-row sm:justify-between">
        <span>© 2026 GitRepoX. All rights reserved.</span>
        <span>Not affiliated with GitHub, Inc.</span>
      </div>
    </footer>
  );
}
