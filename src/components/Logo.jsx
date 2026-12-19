import { scrollToId } from '../lib/scroll';

// A commit-graph "X": four nodes joined by crossing branches.
export function LogoMark({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect x="1" y="1" width="38" height="38" rx="11" fill="#C5FF45" />
      <rect x="1.5" y="1.5" width="37" height="37" rx="10.5" stroke="#fff" strokeOpacity="0.4" />
      <path d="M12 12 L28 28 M28 12 L12 28" stroke="#070809" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="12" cy="12" r="3.4" fill="#070809" />
      <circle cx="12" cy="28" r="3.4" fill="#070809" />
      <circle cx="28" cy="12" r="3.4" fill="#070809" />
      <circle cx="28" cy="28" r="3.4" fill="#315BFF" stroke="#070809" strokeWidth="2.2" />
    </svg>
  );
}

export default function Logo({ className = '' }) {
  return (
    <a
      href="#top"
      onClick={(e) => {
        e.preventDefault();
        scrollToId('top');
      }}
      aria-label="GitRepoX — back to top"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="relative">
        <span className="absolute inset-0 rounded-xl bg-neon/40 opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-100" />
        <LogoMark className="relative h-9 w-9" />
      </span>
      <span className="font-display text-[19px] font-bold tracking-tight text-white">
        GitRepo<span className="text-neon">X</span>
      </span>
    </a>
  );
}
