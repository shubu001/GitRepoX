export default function SectionHeading({ eyebrow, sub, align = 'left', className = '', children }) {
  const centered = align === 'center';
  return (
    <div className={`max-w-3xl ${centered ? 'mx-auto text-center' : ''} ${className}`}>
      <div
        className={`mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-neon ${
          centered ? 'justify-center' : ''
        }`}
      >
        <span className="h-px w-8 bg-neon/60" />
        {eyebrow}
        {centered && <span className="h-px w-8 bg-neon/60" />}
      </div>
      <h2 className="font-display text-[length:clamp(2.1rem,4.6vw,3.9rem)] font-bold leading-[1.02] tracking-[-0.035em]">
        {children}
      </h2>
      {sub && <p className="mt-5 text-base leading-relaxed text-white/60 sm:text-lg">{sub}</p>}
    </div>
  );
}
