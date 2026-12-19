import { ArrowRight, CircleAlert, Link2, LoaderCircle } from 'lucide-react';

export default function RepoInput({
  id,
  value,
  onChange,
  onSubmit,
  error,
  loading = false,
  inputRef,
  size = 'md',
  buttonLabel = 'Analyze Repository',
}) {
  const large = size === 'lg';

  return (
    <form
      noValidate
      className="w-full"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.();
      }}
    >
      <div
        className={`flex flex-col gap-2 rounded-2xl border bg-white/[0.045] p-2 backdrop-blur-md transition duration-300 sm:flex-row sm:items-center ${
          error
            ? 'border-red-400/60'
            : 'border-white/10 focus-within:border-neon/60 focus-within:shadow-[0_0_0_4px_rgba(197,255,69,0.08),0_0_60px_-12px_rgba(197,255,69,0.4)]'
        }`}
      >
        <label htmlFor={id} className="sr-only">
          GitHub repository URL
        </label>
        <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
          <Link2 className="h-5 w-5 shrink-0 text-neon/80" aria-hidden="true" />
          <input
            id={id}
            ref={inputRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            type="text"
            inputMode="url"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="https://github.com/owner/repository"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
           className={`w-full min-w-0 bg-transparent font-mono text-white outline-none placeholder:text-white/30 focus-visible:outline-none max-sm:overflow-x-auto max-sm:whitespace-nowrap max-sm:touch-pan-x max-sm:[text-overflow:clip] ${
  large ? 'h-14 text-[15px]' : 'h-12 text-sm'
}`}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className={`btn-primary group shrink-0 px-6 ${large ? 'h-14 text-[15px]' : 'h-12 text-sm'}`}
        >
          {loading ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
              Analyzing…
            </>
          ) : (
            <>
              {buttonLabel}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      {error && (
        <p id={`${id}-error`} role="alert" className="mt-3 flex items-start gap-2 px-2 text-sm text-red-300">
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </form>
  );
}
