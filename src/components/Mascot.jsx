import { useRef } from 'react';
import { FileCode2, Folder, GitFork, Star } from 'lucide-react';
import { MASCOT_SRC } from '../config';

// All geometry below lives in the same 800×800 space as public/mascot.png,
// so the orbital rings line up exactly with the character.
const RING_CENTER = '400 612';
const RING_TILT = -14;
const ARC_FRONT = 'M 65 612 A 335 92 0 0 0 735 612'; // left → right, passing in front
const ARC_BACK = 'M 65 612 A 335 92 0 0 1 735 612'; // passing behind the head
const ARC_BACK_REV = 'M 735 612 A 335 92 0 0 0 65 612'; // orb travel direction

function OrbitFront() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
      viewBox="0 0 800 800"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ringFront" gradientUnits="userSpaceOnUse" x1="65" y1="0" x2="735" y2="0">
          <stop offset="0" stopColor="#C5FF45" stopOpacity="0.35" />
          <stop offset="0.45" stopColor="#C5FF45" />
          <stop offset="1" stopColor="#315BFF" />
        </linearGradient>
        <filter id="ringGlowF" filterUnits="userSpaceOnUse" x="-100" y="-100" width="1000" height="1000">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      <g transform={`rotate(${RING_TILT} ${RING_CENTER})`}>
        <path d={ARC_FRONT} fill="none" stroke="url(#ringFront)" strokeWidth="12" opacity="0.6" filter="url(#ringGlowF)" />
        <path d={ARC_FRONT} fill="none" stroke="url(#ringFront)" strokeWidth="3.5" strokeLinecap="round" />
        <path
          d={ARC_FRONT}
          fill="none"
          stroke="#fff"
          strokeOpacity="0.7"
          strokeWidth="1.2"
          strokeDasharray="2 14"
          className="animate-flow"
        />
        <g>
          <circle r="16" fill="#C5FF45" opacity="0.45" filter="url(#ringGlowF)" />
          <circle r="5.5" fill="#F6FFD6" />
          <animateMotion
            dur="9s"
            repeatCount="indefinite"
            path={ARC_FRONT}
            keyPoints="0;1;1"
            keyTimes="0;0.5;1"
            calcMode="linear"
          />
          <animate attributeName="opacity" values="1;1;0;0" keyTimes="0;0.49;0.5;1" dur="9s" repeatCount="indefinite" />
        </g>
      </g>
    </svg>
  );
}

function OrbitBack() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
      viewBox="0 0 800 800"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ringBack" gradientUnits="userSpaceOnUse" x1="65" y1="0" x2="735" y2="0">
          <stop offset="0" stopColor="#C5FF45" stopOpacity="0.2" />
          <stop offset="0.5" stopColor="#C5FF45" stopOpacity="0.55" />
          <stop offset="1" stopColor="#315BFF" stopOpacity="0.85" />
        </linearGradient>
        <filter id="ringGlowB" filterUnits="userSpaceOnUse" x="-100" y="-100" width="1000" height="1000">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      {/* HUD circles */}
      <g style={{ transformOrigin: '400px 400px' }} className="animate-spin-slow">
        <circle cx="400" cy="400" r="372" fill="none" stroke="#fff" strokeOpacity="0.07" />
        <circle cx="400" cy="400" r="356" fill="none" stroke="#fff" strokeOpacity="0.16" strokeWidth="8" strokeDasharray="1 9" />
        <path d="M 400 28 A 372 372 0 0 1 772 400" fill="none" stroke="#C5FF45" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
        <path d="M 400 772 A 372 372 0 0 1 28 400" fill="none" stroke="#315BFF" strokeOpacity="0.9" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g style={{ transformOrigin: '400px 400px' }} className="animate-spin-rev">
        <circle cx="400" cy="400" r="326" fill="none" stroke="#315BFF" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="70 18 6 18" />
      </g>

      {/* Tilted orbit — back half */}
      <g transform={`rotate(${RING_TILT} ${RING_CENTER})`}>
        <path d={ARC_BACK} fill="none" stroke="url(#ringBack)" strokeWidth="10" opacity="0.45" filter="url(#ringGlowB)" />
        <path d={ARC_BACK} fill="none" stroke="url(#ringBack)" strokeWidth="2.5" strokeLinecap="round" />
        <g>
          <circle r="14" fill="#C5FF45" opacity="0.4" filter="url(#ringGlowB)" />
          <circle r="4.5" fill="#F6FFD6" />
          <animateMotion
            dur="9s"
            repeatCount="indefinite"
            path={ARC_BACK_REV}
            keyPoints="0;0;1"
            keyTimes="0;0.5;1"
            calcMode="linear"
          />
          <animate attributeName="opacity" values="0;0;1;1" keyTimes="0;0.5;0.51;1" dur="9s" repeatCount="indefinite" />
        </g>
      </g>
    </svg>
  );
}

// Wrapper that parallaxes with the pointer (CSS vars) while the inner element floats.
function Float({ className = '', depth = 1, delay = '0s', children }) {
  return (
    <div
      className={`absolute z-30 ${className}`}
      style={{
        transform: `translate3d(calc(var(--mx, 0) * ${depth * 24}px), calc(var(--my, 0) * ${depth * 16}px), 0)`,
        transition: 'transform 0.3s ease-out',
      }}
    >
      <div className="animate-float-slow" style={{ animationDelay: delay }}>
        {children}
      </div>
    </div>
  );
}

function GlassPanel({ title, icon: Icon, className = '', children }) {
  return (
    <div
      className={`glass glow-border rounded-2xl p-3 text-left shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] sm:p-3.5 ${className}`}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-white/45">
          {Icon && <Icon className="h-3 w-3 text-neon" aria-hidden="true" />}
          {title}
        </div>
        <div className="flex gap-1" aria-hidden="true">
          <i className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <i className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <i className="h-1.5 w-1.5 rounded-full bg-neon/70" />
        </div>
      </div>
      {children}
    </div>
  );
}

function CodePanel() {
  return (
    <GlassPanel title="analysis.ts" icon={FileCode2}>
      <div className="space-y-0.5 whitespace-pre font-mono text-[10px] leading-[1.6] text-white/70">
        <div>
          <span className="text-volt-soft">const</span> r = <span className="text-volt-soft">await</span> analyze(
        </div>
        <div className="pl-3 text-neon">"acme/atlas"</div>
        <div>);</div>
        <div className="text-white/35">{'// arch ✓  quality A−'}</div>
      </div>
    </GlassPanel>
  );
}

function StatsPanel() {
  return (
    <GlassPanel title="Repository">
      <div className="font-mono text-[11px] text-white/90">acme/atlas</div>
      <div className="mt-1.5 flex items-center gap-3 text-[10px] text-white/60">
        <span className="flex items-center gap-1">
          <Star className="h-3 w-3 text-neon" aria-hidden="true" /> 12.4k
        </span>
        <span className="flex items-center gap-1">
          <GitFork className="h-3 w-3 text-volt-soft" aria-hidden="true" /> 1.8k
        </span>
      </div>
      <div className="mt-2.5 flex h-1.5 overflow-hidden rounded-full bg-white/10">
        <span className="bg-volt" style={{ width: '62%' }} />
        <span className="bg-neon" style={{ width: '24%' }} />
        <span className="bg-white/40" style={{ width: '14%' }} />
      </div>
      <div className="mt-1.5 flex justify-between font-mono text-[9px] text-white/45">
        <span>TS 62%</span>
        <span>Rust 24%</span>
        <span>CSS 14%</span>
      </div>
    </GlassPanel>
  );
}

function TreePanel() {
  const rows = [
    ['core/', '12'],
    ['api/', '9'],
    ['ui/', '24'],
  ];
  return (
    <GlassPanel title="Structure" icon={Folder}>
      <ul className="space-y-1 font-mono text-[10px] text-white/70">
        <li className="flex items-center gap-1.5 text-white/90">
          <Folder className="h-3 w-3 text-neon" aria-hidden="true" /> src/
        </li>
        {rows.map(([name, count]) => (
          <li key={name} className="ml-3 flex items-center gap-1.5">
            <Folder className="h-3 w-3 text-volt-soft" aria-hidden="true" />
            {name}
            <span className="ml-auto text-white/30">{count}</span>
          </li>
        ))}
      </ul>
    </GlassPanel>
  );
}

function ScoreChip() {
  return (
    <GlassPanel title="Quality">
      <div className="flex items-center gap-3">
        <svg viewBox="0 0 44 44" className="h-11 w-11 -rotate-90" aria-hidden="true">
          <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
          <circle
            cx="22"
            cy="22"
            r="18"
            fill="none"
            stroke="#C5FF45"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="104 113"
          />
        </svg>
        <div>
          <div className="font-display text-xl font-bold leading-none text-white">
            A<span className="text-neon">−</span>
          </div>
          <div className="mt-1 font-mono text-[9px] text-white/45">0 critical</div>
        </div>
      </div>
    </GlassPanel>
  );
}

export default function Mascot() {
  const ref = useRef(null);

  const setVars = (x, y) => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--mx', x.toFixed(3));
    el.style.setProperty('--my', y.toFixed(3));
  };

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setVars((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => setVars(0, 0)}
      className="relative mx-auto aspect-square w-full max-w-[560px] animate-fade-up sm:max-w-[640px] lg:mx-0 lg:ml-[-4%] lg:w-[110%] lg:max-w-none"
      style={{ perspective: '1200px', animationDelay: '0.15s' }}
    >
      {/* light pools */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[46%] h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 animate-pulse-glow rounded-full bg-volt/30 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="absolute left-[42%] top-[56%] h-[42%] w-[42%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon/20 blur-[80px]"
      />

      <OrbitBack />

      {/* the mascot itself */}
      <div
        className="absolute inset-0 z-10"
        style={{
          transform:
            'translate3d(calc(var(--mx, 0) * -14px), calc(var(--my, 0) * -10px), 0) rotateY(calc(var(--mx, 0) * 7deg)) rotateX(calc(var(--my, 0) * -5deg))',
          transition: 'transform 0.3s ease-out',
          transformStyle: 'preserve-3d',
        }}
      >
        <img
          src={MASCOT_SRC}
          alt="GitRepoX mascot: a glossy graphite robot-cat with glowing lime eyes"
          width="800"
          height="800"
          draggable="false"
          className="h-full w-full animate-float-mascot select-none drop-shadow-[0_40px_60px_rgba(0,0,0,0.65)]"
        />
      </div>

      <OrbitFront />

      {/* floating glass panels */}
      <Float className="left-[-5%] top-[7%] hidden w-[35%] sm:block" depth={1.3} delay="0.4s">
        <CodePanel />
      </Float>
      <Float className="right-[-5%] top-[17%] hidden w-[30%] sm:block" depth={1.8} delay="1.6s">
        <StatsPanel />
      </Float>
      <Float className="bottom-[13%] left-[-4%] hidden w-[27%] sm:block" depth={1.1} delay="2.4s">
        <TreePanel />
      </Float>
      <Float className="bottom-[8%] right-[2%] w-[38%] sm:w-[25%]" depth={1.6} delay="0.9s">
        <ScoreChip />
      </Float>
    </div>
  );
}
