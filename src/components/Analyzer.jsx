import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, ExternalLink, LoaderCircle, RotateCcw, ScanSearch } from 'lucide-react';
import Reveal from './Reveal';
import RepoInput from './RepoInput';
import { EXAMPLE_REPOS } from '../config';
import { generateReport, parseRepo } from '../lib/repo';

const STEPS = [
  'Fetching repository tree',
  'Mapping architecture & dependencies',
  'Scoring code quality',
  'Scanning for security risks',
  'Writing your report',
];
const STEP_MS = 650;

function ScoreBar({ label, value }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="text-white/65">{label}</span>
        <span className="font-mono text-white">{value}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-volt to-neon transition-[width] duration-1000 ease-out"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

function GradeRing({ score, grade }) {
  const c = 2 * Math.PI * 40;
  return (
    <div className="relative h-28 w-28 shrink-0">
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="7" />
        <circle
          cx="50"
          cy="50"
          r="40"
          fill="none"
          stroke="#C5FF45"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={`${(score / 100) * c} ${c}`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-3xl font-bold leading-none">{grade}</span>
        <span className="mt-1 font-mono text-[10px] text-white/45">{score}/100</span>
      </div>
    </div>
  );
}

function Report({ repo, report, onReset }) {
  return (
    <div className="animate-fade-up">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-volt/40 bg-volt/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-volt-soft">
            Sample report · demo data
          </div>
          <h3 className="break-words font-display text-2xl font-bold tracking-tight sm:text-3xl">
            <span className="text-white/45">{repo.owner}/</span>
            {repo.name}
          </h3>
          <a
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 text-sm text-white/55 transition-colors hover:text-neon"
          >
            View on GitHub <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
        <GradeRing score={report.overall} grade={report.grade} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="rounded-2xl border border-white/10 bg-black/30 p-6">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">Scores</p>
          <div className="space-y-5">
            {report.scores.map((s) => (
              <ScoreBar key={s.label} {...s} />
            ))}
          </div>
          <p className="mt-6 border-t border-white/10 pt-5 text-sm leading-relaxed text-white/65">{report.summary}</p>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-3 gap-3">
            {[
              ['Complexity', report.complexity],
              ['Modules', report.modules],
              ['Hotspots', report.hotspots],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-white/10 bg-black/30 p-4">
                <div className="font-display text-xl font-bold leading-tight sm:text-2xl">{v}</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">{k}</div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/30 p-6">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">Detected stack</p>
            <div className="flex flex-wrap gap-2">
              {report.stack.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-white/80"
                >
                  {t}
                </span>
              ))}
            </div>
            <p className="mb-3 mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">Key directories</p>
            <ul className="space-y-1.5 font-mono text-[13px] text-white/70">
              {report.tree.map((d) => (
                <li key={d.path} className="flex items-center justify-between gap-4">
                  <span className="truncate text-neon/90">{d.path}/</span>
                  <span className="text-white/35">{d.files} files</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-xs leading-relaxed text-white/35">
          This preview generates sample data in the browser. Wire up your analysis API in{' '}
          <code className="font-mono text-white/55">src/lib/repo.js</code> to run live reports.
        </p>
        <button type="button" onClick={onReset} className="btn-ghost h-11 px-5 text-sm">
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Analyze another repository
        </button>
      </div>
    </div>
  );
}

export default function Analyzer({ request }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const [phase, setPhase] = useState('idle'); // idle | running | done
  const [step, setStep] = useState(0);
  const [repo, setRepo] = useState(null);
  const [report, setReport] = useState(null);
  const inputRef = useRef(null);
  const timers = useRef([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => clearTimers, []);

  const run = useCallback((raw) => {
    const parsed = parseRepo(raw);
    if (!parsed.ok) {
      setError(parsed.error);
      return;
    }
    clearTimers();
    setError('');
    setValue(parsed.url);
    setRepo(parsed);
    setReport(null);
    setStep(0);
    setPhase('running');
    STEPS.forEach((_, i) => {
      timers.current.push(setTimeout(() => setStep(i + 1), STEP_MS * (i + 1)));
    });
    timers.current.push(
      setTimeout(() => {
        setReport(generateReport(parsed));
        setPhase('done');
      }, STEP_MS * STEPS.length + 300),
    );
  }, []);

  // Requests coming from the navbar, hero and CTA.
  useEffect(() => {
    if (!request) return undefined;
    if (request.type === 'analyze') {
      run(request.url);
      return undefined;
    }
    const t = setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 650);
    return () => clearTimeout(t);
  }, [request, run]);

  const reset = () => {
    clearTimers();
    setPhase('idle');
    setReport(null);
    setStep(0);
    setValue('');
    setError('');
    inputRef.current?.focus();
  };

  return (
    <section id="analyzer" className="relative px-5 py-14 sm:px-8 lg:py-20">
      <Reveal className="mx-auto max-w-[1180px]">
        {/* rotating gradient hairline border */}
        <div className="relative overflow-hidden rounded-[30px] p-[1.5px] shadow-[0_40px_120px_-40px_rgba(49,91,255,0.5)]">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2"
          >
            <div
              className="h-full w-full animate-spin-border rounded-full"
              style={{
                background:
                  'conic-gradient(from 0deg, transparent 0 55%, #C5FF45 75%, #315BFF 88%, transparent 100%)',
              }}
            />
          </div>

          <div className="relative overflow-hidden rounded-[28.5px] bg-ink-900/95 p-6 sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-32 h-72 w-72 rounded-full bg-volt/25 blur-[90px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-neon/10 blur-[90px]"
            />

            <div className="relative">
              <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-neon">
                    <ScanSearch className="h-4 w-4" aria-hidden="true" />
                    Repository analyzer
                  </div>
                  <h2 className="font-display text-[length:clamp(1.8rem,3.6vw,2.8rem)] font-bold leading-[1.05] tracking-[-0.03em]">
                    Drop in a repo.{' '}
                    <span className="font-serif text-[1.1em] font-normal italic text-white/55">Get the full picture.</span>
                  </h2>
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-white/50">
                  Architecture, quality, security and stack, summarised for humans.
                </p>
              </div>

              <RepoInput
                id="analyzer-repo"
                size="lg"
                inputRef={inputRef}
                value={value}
                onChange={(v) => {
                  setValue(v);
                  if (error) setError('');
                }}
                onSubmit={() => run(value)}
                error={error}
                loading={phase === 'running'}
              />

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.18em] text-white/35">Try</span>
                {EXAMPLE_REPOS.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => run(r)}
                    disabled={phase === 'running'}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-white/70 transition hover:border-neon/50 hover:bg-neon/[0.08] hover:text-neon disabled:cursor-wait disabled:opacity-50"
                  >
                    {r}
                  </button>
                ))}
              </div>

              {/* results region */}
              <div className="mt-8" aria-live="polite">
                {phase === 'idle' && (
                  <div className="grid gap-3 border-t border-white/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-4">
                    {['Architecture map', 'Quality score', 'Security scan', 'Stack detection'].map((t, i) => (
                      <div
                        key={t}
                        className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-sm text-white/55"
                      >
                        <span className="font-mono text-[11px] text-neon/70">0{i + 1}</span>
                        {t}
                      </div>
                    ))}
                  </div>
                )}

                {phase === 'running' && repo && (
                  <div className="animate-fade-up rounded-2xl border border-white/10 bg-black/30 p-6 sm:p-8">
                    <div className="mb-5 flex items-center justify-between gap-4">
                      <p className="truncate font-mono text-sm text-white/80">
                        Analyzing <span className="text-neon">{repo.owner}/{repo.name}</span>
                      </p>
                      <span className="font-mono text-xs text-white/40">
                        {Math.min(step, STEPS.length)}/{STEPS.length}
                      </span>
                    </div>
                    <div className="mb-6 h-1 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-volt to-neon transition-[width] duration-500 ease-out"
                        style={{ width: `${(Math.min(step, STEPS.length) / STEPS.length) * 100}%` }}
                      />
                    </div>
                    <ul className="space-y-3">
                      {STEPS.map((label, i) => {
                        const done = i < step;
                        const active = i === step;
                        return (
                          <li
                            key={label}
                            className={`flex items-center gap-3 text-sm transition-colors ${
                              done ? 'text-white/80' : active ? 'text-white' : 'text-white/30'
                            }`}
                          >
                            <span
                              className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                                done ? 'border-neon bg-neon text-ink' : active ? 'border-neon/60' : 'border-white/15'
                              }`}
                            >
                              {done ? (
                                <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                              ) : active ? (
                                <LoaderCircle className="h-3 w-3 animate-spin text-neon" aria-hidden="true" />
                              ) : null}
                            </span>
                            {label}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}

                {phase === 'done' && repo && report && (
                  <div className="border-t border-white/[0.08] pt-8">
                    <Report repo={repo} report={report} onReset={reset} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
