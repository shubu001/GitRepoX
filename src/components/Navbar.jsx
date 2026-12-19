import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Logo from './Logo';
import { GithubIcon } from './Icons';
import { NAV_LINKS, SITE } from '../config';
import { scrollToId } from '../lib/scroll';

export default function Navbar({ onGetStarted }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (e, href) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(href.replace('#', ''));
  };

  const getStarted = () => {
    setOpen(false);
    onGetStarted();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled || open
          ? 'border-white/[0.08] bg-ink/75 backdrop-blur-xl'
          : 'border-transparent bg-ink/20 backdrop-blur-md'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between px-5 sm:px-8"
      >
        <Logo />

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => go(e, link.href)}
                className="group relative rounded-full px-4 py-2 text-sm text-white/65 transition-colors hover:text-white"
              >
                {link.label}
                <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-neon transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full px-3 py-2 text-sm text-white/65 transition-colors hover:text-white"
          >
            <GithubIcon className="h-[18px] w-[18px]" />
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
          </a>
          <button type="button" onClick={getStarted} className="btn-primary h-10 px-5 text-sm">
            Get Started
          </button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-white/[0.08] px-5 pb-6 pt-3 md:hidden">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => go(e, link.href)}
                  className="flex items-center justify-between border-b border-white/[0.06] py-4 font-display text-lg text-white/85"
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4 text-white/30" aria-hidden="true" />
                </a>
              </li>
            ))}
            <li>
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border-b border-white/[0.06] py-4 font-display text-lg text-white/85"
              >
                <GithubIcon className="h-5 w-5" /> GitHub
              </a>
            </li>
          </ul>
          <button type="button" onClick={getStarted} className="btn-primary mt-5 h-12 w-full text-[15px]">
            Get Started
          </button>
        </div>
      )}
    </header>
  );
}
