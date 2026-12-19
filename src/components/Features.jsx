import { BrainCircuit, Gauge, Layers, Network, ShieldCheck, FileText } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const FEATURES = [
  {
    icon: BrainCircuit,
    title: 'AI Codebase Understanding',
    body: 'Plain-language walkthroughs of what a repository does, how its parts fit together and exactly where to start reading.',
    tags: ['Summaries', 'Entry points'],
  },
  {
    icon: Network,
    title: 'Repository Architecture Mapping',
    body: 'Module, layer and dependency maps that make the shape of a codebase obvious at a glance, however large it is.',
    tags: ['Dependency graph', 'Layers'],
  },
  {
    icon: Gauge,
    title: 'Code Quality Analysis',
    body: 'Complexity, duplication and test-coverage signals rolled into a maintainability score with file-level hotspots.',
    tags: ['Hotspots', 'Scoring'],
  },
  {
    icon: ShieldCheck,
    title: 'Security Insights',
    body: 'Surface risky dependencies, leaked-secret patterns and unsafe code paths before they turn into incidents.',
    tags: ['Dependencies', 'Secrets'],
  },
  {
    icon: Layers,
    title: 'Technology Stack Detection',
    body: 'Languages, frameworks, build tooling and infrastructure identified automatically, with the versions in play.',
    tags: ['Frameworks', 'Tooling'],
  },
  {
    icon: FileText,
    title: 'Developer-Friendly Reports',
    body: 'Clean, shareable reports with architecture diagrams and prioritised recommendations your whole team can act on.',
    tags: ['Shareable', 'Prioritised'],
  },
];

function FeatureCard({ feature, index }) {
  const { icon: Icon, title, body, tags } = feature;

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
  };

  return (
    <Reveal delay={index * 70} className="h-full">
      <article
        onPointerMove={onMove}
        className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-neon/30 hover:shadow-[0_30px_80px_-30px_rgba(197,255,69,0.25)] sm:p-8"
      >
        {/* cursor spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(380px circle at var(--x, 50%) var(--y, 50%), rgba(197,255,69,0.10), transparent 60%)',
          }}
        />
        {/* corner glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-volt/0 blur-3xl transition-colors duration-700 group-hover:bg-volt/30"
        />

        <div className="relative">
          <div className="mb-7 flex items-start justify-between">
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.1] to-white/[0.02] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors duration-500 group-hover:border-neon/40">
              <span className="absolute inset-0 rounded-2xl bg-neon/0 blur-xl transition-colors duration-500 group-hover:bg-neon/25" />
              <Icon className="relative h-6 w-6 text-neon" strokeWidth={1.6} aria-hidden="true" />
            </div>
            <span className="font-mono text-xs text-white/20 transition-colors group-hover:text-neon/70">
              0{index + 1}
            </span>
          </div>

          <h3 className="font-display text-xl font-semibold tracking-tight text-white">{title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-white/55">{body}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/45"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Features() {
  return (
    <section id="features" className="relative px-5 py-24 sm:px-8 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <SectionHeading
            eyebrow="Capabilities"
            sub="Six lenses on the same repository, working together so nothing about a codebase stays a mystery."
          >
            Everything you need to read a codebase{' '}
            <span className="font-serif text-[1.1em] font-normal italic text-neon">like its author.</span>
          </SectionHeading>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
