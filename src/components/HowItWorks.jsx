import { ClipboardPaste, Cpu, Lightbulb } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

function UrlVisual() {
  return (
    <div className="rounded-xl border border-white/10 bg-black/40 px-4 py-3.5 font-mono text-[13px] text-white/80">
      <span className="text-white/35">https://</span>github.com/<span className="text-neon">acme</span>/atlas
      <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-[3px] animate-blink bg-neon" />
    </div>
  );
}

function ScanVisual() {
  const rows = [
    ['Architecture', '88%'],
    ['Quality', '72%'],
    ['Security', '94%'],
  ];
  return (
    <div className="space-y-3 rounded-xl border border-white/10 bg-black/40 p-4">
      {rows.map(([label, width], i) => (
        <div key={label}>
          <div className="mb-1.5 flex justify-between font-mono text-[11px] text-white/50">
            <span>{label}</span>
            <span className="text-neon/80">scanning</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="bar-fill h-full rounded-full bg-gradient-to-r from-volt to-neon"
              style={{ width, animationDelay: `${i * 0.35}s` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function ReportVisual() {
  const stats = [
    ['A−', 'Quality'],
    ['14', 'Modules'],
    ['3', 'Hotspots'],
  ];
  return (
    <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-black/40 p-3 text-center">
      {stats.map(([value, label]) => (
        <div key={label} className="rounded-lg border border-white/[0.07] bg-white/[0.03] py-3">
          <div className="font-display text-xl font-bold text-white">{value}</div>
          <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-white/40">{label}</div>
        </div>
      ))}
    </div>
  );
}

const STEPS = [
  {
    icon: ClipboardPaste,
    title: 'Paste GitHub URL',
    body: 'Drop in the link to any public repository. No installs, no tokens and no sign-up.',
    visual: <UrlVisual />,
  },
  {
    icon: Cpu,
    title: 'AI analyzes the repository',
    body: 'GitRepoX reads the tree, traces dependencies and scores structure, quality and security.',
    visual: <ScanVisual />,
  },
  {
    icon: Lightbulb,
    title: 'Understand your codebase',
    body: 'Get a clear report: how it is built, where the risk lives and where to read first.',
    visual: <ReportVisual />,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative px-5 py-24 sm:px-8 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 mx-auto h-[420px] max-w-[900px] rounded-full bg-volt/10 blur-[120px]" />
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            align="center"
            sub="From a single link to a complete mental model of the codebase, in three steps."
          >
            Three steps from <span className="font-serif text-[1.1em] font-normal italic text-neon">link</span> to{' '}
            <span className="font-serif text-[1.1em] font-normal italic text-neon">clarity.</span>
          </SectionHeading>
        </Reveal>

        <div className="relative mt-16 grid gap-12 lg:grid-cols-3 lg:gap-8">
          {/* desktop connector */}
          <div
            aria-hidden="true"
            className="absolute left-[16.6%] right-[16.6%] top-7 hidden h-px overflow-hidden bg-white/10 lg:block"
          >
            <div className="h-full w-full bg-gradient-to-r from-neon via-volt to-neon opacity-70" />
          </div>

          {STEPS.map((step, i) => {
            const Icon = step.icon;
            const last = i === STEPS.length - 1;
            return (
              <Reveal key={step.title} delay={i * 120} className="relative pl-[72px] lg:pl-0 lg:text-center">
                {/* mobile connector */}
                {!last && (
                  <div
                    aria-hidden="true"
                    className="absolute bottom-[-3rem] left-7 top-14 w-px bg-gradient-to-b from-neon/60 to-volt/40 lg:hidden"
                  />
                )}

                <div className="absolute left-0 top-0 lg:static lg:mx-auto lg:mb-7 lg:w-fit">
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-neon/30 bg-ink-900 shadow-[0_0_40px_-8px_rgba(197,255,69,0.5)]">
                    <span className="absolute inset-0 rounded-2xl bg-neon/10" />
                    <Icon className="relative h-6 w-6 text-neon" strokeWidth={1.6} aria-hidden="true" />
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-ink font-mono text-[10px] text-white/70">
                      {i + 1}
                    </span>
                  </div>
                </div>

                <div className="glass glow-border rounded-3xl p-4 text-left lg:p-7">
                  <h3 className="font-display text-xl font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/55">{step.body}</p>
                  <div className="mt-6">{step.visual}</div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
