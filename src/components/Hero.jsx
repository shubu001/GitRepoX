import { useState } from 'react';
import { Lock, ShieldCheck, Zap } from 'lucide-react';
import Mascot from './Mascot';
import RepoInput from './RepoInput';
import { parseRepo } from '../lib/repo';

const TRUST = [
  { icon: Lock, label: 'Read-only access' },
  { icon: Zap, label: 'Reports in under 60 seconds' },
  { icon: ShieldCheck, label: 'No sign-up required' },
];

export default function Hero({ onAnalyze }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');

  const submit = () => {
    const result = parseRepo(value);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setError('');
    onAnalyze(result.url);
  };

  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      <div aria-hidden="true" className="hero-aura absolute inset-0 -z-10" />
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-b from-transparent to-ink"
      />

      <div className="mx-auto grid max-w-[1320px] items-center gap-6 px-5 pb-20 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-2 lg:pb-28">
        {/* ── copy ── */}
        <div className="relative z-10 max-w-[680px]">
          <div
            className="inline-flex animate-fade-up items-center gap-2.5 rounded-full border border-neon/25 bg-neon/[0.06] px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.2em] text-neon backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-neon" />
            </span>
            AI-POWERED GITHUB INTELLIGENCE
          </div>

          <h1
            className="mt-7 animate-fade-up font-display text-[length:clamp(2.9rem,7.2vw,6.1rem)] font-bold leading-[0.95] tracking-[-0.045em]"
            style={{ animationDelay: '0.08s' }}
          >
            Your Code.
            <br />
            <span className="text-white/40">Without the</span>
            <br />
            <span className="text-glow font-serif text-[1.12em] font-normal italic tracking-[-0.02em] text-neon">
              Mystery.
            </span>
          </h1>

          <p
            className="mt-7 max-w-[560px] animate-fade-up text-base leading-relaxed text-white/60 sm:text-lg"
            style={{ animationDelay: '0.16s' }}
          >
            GitRepoX reads any public GitHub repository and explains its architecture, code quality
            and technical complexity in plain language, so you can understand a codebase in minutes
            instead of days.
          </p>

          <div className="mt-9 max-w-[520px] animate-fade-up" style={{ animationDelay: '0.24s' }}>
            <RepoInput
              id="hero-repo"
              size="lg"
              value={value}
              onChange={(v) => {
                setValue(v);
                if (error) setError('');
              }}
              onSubmit={submit}
              error={error}
            />
            <p className="mt-3 px-2 font-mono text-[11px] tracking-wide text-white/35">
              Public repositories only · paste a link or owner/repo
            </p>
          </div>

          <ul
            className="mt-9 flex animate-fade-up flex-wrap gap-x-7 gap-y-3 text-sm text-white/55"
            style={{ animationDelay: '0.32s' }}
          >
            {TRUST.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-neon" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* ── mascot ── */}
        <Mascot />
      </div>
    </section>
  );
}
