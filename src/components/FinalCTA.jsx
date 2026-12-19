import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';
import { MASCOT_SRC } from '../config';
import { scrollToId } from '../lib/scroll';

export default function FinalCTA({ onStart }) {
  return (
    <section className="relative px-5 pb-24 pt-8 sm:px-8 lg:pb-32">
      <Reveal className="mx-auto max-w-[1280px]">
        <div className="relative isolate overflow-hidden rounded-[2.2rem] border border-white/10 bg-ink-950 px-7 py-20 sm:px-12 sm:py-24 lg:px-20 lg:py-32">
          {/* cinematic lighting */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10"
            style={{
              background:
                'radial-gradient(60% 55% at 50% 0%, rgba(49,91,255,0.35), transparent 70%), radial-gradient(50% 40% at 85% 100%, rgba(197,255,69,0.18), transparent 70%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 opacity-70"
            style={{
              background:
                'conic-gradient(from 180deg at 50% -8%, transparent 38%, rgba(197,255,69,0.16) 48%, transparent 52%, rgba(49,91,255,0.2) 58%, transparent 66%)',
              filter: 'blur(18px)',
            }}
          />
          <div aria-hidden="true" className="floor-wrap absolute inset-x-0 bottom-0 -z-10 h-[62%] overflow-hidden">
            <div className="floor-grid" />
          </div>
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 -z-10 h-40 w-[70%] -translate-x-1/2 rounded-full bg-neon/20 blur-[80px]"
          />

          {/* peeking mascot */}
          <img
            src={MASCOT_SRC}
            alt=""
            aria-hidden="true"
            draggable="false"
            className="pointer-events-none absolute -bottom-28 -right-6 hidden w-[500px] select-none drop-shadow-[0_30px_50px_rgba(0,0,0,0.7)] lg:block xl:-right-2 xl:w-[560px]"
          />

          <div className="relative max-w-[720px]">
            <div className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-neon">
              <span className="h-px w-8 bg-neon/60" />
              Ready when you are
            </div>
            <h2 className="font-display text-[length:clamp(2.6rem,6.4vw,5.6rem)] font-bold leading-[0.97] tracking-[-0.045em]">
              Understand Every Line.
              <br />
              <span className="text-glow font-serif text-[1.1em] font-normal italic tracking-[-0.02em] text-neon">
                Build With Confidence.
              </span>
            </h2>
            <p className="mt-7 max-w-lg text-base leading-relaxed text-white/60 sm:text-lg">
              Paste a repository, get a clear picture of what is inside it, and make your next technical decision
              with the full story in hand.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={onStart} className="btn-primary group h-14 px-8 text-base">
                Analyze a Repository
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </button>
              <a
                href="#how-it-works"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId('how-it-works');
                }}
                className="btn-ghost h-14 px-8 text-base"
              >
                See how it works
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
