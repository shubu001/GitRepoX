import { Globe, Lock, Sparkles } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const PRINCIPLES = [
  {
    icon: Lock,
    title: 'Read-only by design',
    body: 'GitRepoX only ever reads public repositories. We never ask for write access and never need your credentials.',
  },
  {
    icon: Sparkles,
    title: 'Explainable by default',
    body: 'Every score and finding points back to the files that produced it, so you can verify instead of just trusting.',
  },
  {
    icon: Globe,
    title: 'Any public repo, any language',
    body: 'From a weekend side project to a sprawling monorepo, one URL is all it takes to get oriented.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative px-5 py-24 sm:px-8 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="mx-auto grid max-w-[1180px] gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Reveal>
          <SectionHeading eyebrow="About">
            Built for developers who are tired of{' '}
            <span className="font-serif text-[1.1em] font-normal italic text-neon">reading code blind.</span>
          </SectionHeading>
          <div className="mt-7 max-w-xl space-y-4 text-base leading-relaxed text-white/60 sm:text-lg">
            <p>
              Joining a new team, evaluating a dependency or reviewing an open-source project all start the same
              way: hours of digging through folders just to find the shape of things.
            </p>
            <p>
              GitRepoX does that first pass for you. It reads the repository, explains how it is put together and
              points at where the risk and complexity live, so your attention goes to the code that matters.
            </p>
          </div>

          <figure className="glass glow-border mt-9 max-w-xl rounded-3xl p-6">
            <blockquote className="font-serif text-2xl italic leading-snug text-white/90">
              “Understanding a codebase shouldn’t require reading all of it.”
            </blockquote>
            <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-neon">
              The GitRepoX idea
            </figcaption>
          </figure>
        </Reveal>

        <div className="grid content-start gap-5">
          {PRINCIPLES.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 110}>
              <div className="group flex gap-5 rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.045] to-white/[0.01] p-6 transition-all duration-500 hover:-translate-y-0.5 hover:border-neon/30 sm:p-7">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] transition-colors group-hover:border-neon/40">
                  <Icon className="h-5 w-5 text-neon" strokeWidth={1.6} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold tracking-tight">{title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-white/55">{body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
