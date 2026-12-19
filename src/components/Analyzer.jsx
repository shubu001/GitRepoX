import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ExternalLink,
  LoaderCircle,
  RotateCcw,
  ScanSearch,
  Folder,
  FileCode2,
  Star,
  GitFork,
  Code2,
} from 'lucide-react';
import Reveal from './Reveal';
import RepoInput from './RepoInput';
import { EXAMPLE_REPOS } from '../config';
import { analyzeRepository, parseRepo } from '../lib/repo';
import DependencyAnalysis from './DependencyAnalysis';

function formatNumber(value) {
  return new Intl.NumberFormat('en-US').format(value || 0);
}

function formatSize(bytes) {
  if (!bytes) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function Report({ repo, report, onReset }) {
  const repository = report.repository;
  const languages = Object.entries(report.languages || {}).sort(
    (a, b) => b[1] - a[1]
  );

  const totalLanguageBytes = languages.reduce(
    (total, [, bytes]) => total + bytes,
    0
  );

  const directories = report.structure.directories || [];
  const extensions = Object.entries(
    report.structure.fileExtensions || {}
  ).sort((a, b) => b[1] - a[1]);

  const manifests = Object.keys(report.manifests || {});

  return (
    <div className="animate-fade-up">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/[0.07] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-neon">
            <span className="h-1.5 w-1.5 rounded-full bg-neon" />
            Live GitHub repository data
          </div>

          <h3 className="break-words font-display text-2xl font-bold tracking-tight sm:text-3xl">
            <span className="text-white/45">{repo.owner}/</span>
            {repo.name}
          </h3>

          <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/50">
            {repository.description || 'No repository description provided.'}
          </p>

          <a
            href={repository.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 text-sm text-white/55 transition-colors hover:text-neon"
          >
            View on GitHub
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:min-w-[190px]">
          <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
            <div className="flex items-center gap-2 text-neon">
              <Star className="h-4 w-4" />
              <span className="font-display text-xl font-bold">
                {formatNumber(repository.stars)}
              </span>
            </div>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-white/40">
              Stars
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
            <div className="flex items-center gap-2 text-neon">
              <GitFork className="h-4 w-4" />
              <span className="font-display text-xl font-bold">
                {formatNumber(repository.forks)}
              </span>
            </div>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-white/40">
              Forks
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ['Files inspected', formatNumber(report.structure.totalFiles)],
          ['Directories', formatNumber(report.structure.totalDirectories)],
          ['Repository size', formatSize(repository.sizeKB * 1024)],
          ['Open issues', formatNumber(repository.openIssues)],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-2xl border border-white/10 bg-black/30 p-4"
          >
            <div className="font-display text-xl font-bold sm:text-2xl">
              {value}
            </div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/40">
              {label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-black/30 p-6">
          <div className="mb-5 flex items-center gap-2">
            <Code2 className="h-4 w-4 text-neon" />
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
              Detected languages
            </p>
          </div>

          {languages.length > 0 ? (
            <>
              <div className="space-y-5">
                {languages.map(([name, bytes]) => {
                  const percentage = totalLanguageBytes
                    ? (bytes / totalLanguageBytes) * 100
                    : 0;

                  return (
                    <div key={name}>
                      <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
                        <span className="text-white/75">{name}</span>
                        <span className="font-mono text-white/60">
                          {percentage.toFixed(1)}%
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-volt to-neon"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="mt-6 border-t border-white/10 pt-4 text-xs text-white/35">
                Based on byte counts returned by GitHub's Languages API.
              </p>
            </>
          ) : (
            <p className="text-sm text-white/45">
              GitHub did not return language statistics for this repository.
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/30 p-6">
          <div className="mb-5 flex items-center gap-2">
            <Folder className="h-4 w-4 text-neon" />
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
              Repository directories
            </p>
          </div>

          {directories.length > 0 ? (
            <ul className="space-y-3">
              {directories.slice(0, 12).map((directory) => (
                <li
                  key={directory.path}
                  className="flex items-center justify-between gap-4 text-sm"
                >
                  <span className="flex min-w-0 items-center gap-2 truncate text-neon/90">
                    <Folder className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{directory.path}/</span>
                  </span>
                  <span className="shrink-0 font-mono text-xs text-white/40">
                    {formatNumber(directory.fileCount)} files
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-white/45">
              No directory information available.
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-black/30 p-6">
          <div className="mb-4 flex items-center gap-2">
            <FileCode2 className="h-4 w-4 text-neon" />
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
              Project configuration files
            </p>
          </div>

          {manifests.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {manifests.map((filename) => (
                <span
                  key={filename}
                  className="rounded-lg border border-white/10 bg-white/[0.05] px-3 py-2 font-mono text-xs text-white/75"
                >
                  {filename}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-white/45">
              No recognized root-level configuration files were found.
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/30 p-6">
          <div className="mb-4 flex items-center gap-2">
            <ScanSearch className="h-4 w-4 text-neon" />
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
              File extensions
            </p>
          </div>

          {extensions.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {extensions.slice(0, 16).map(([extension, count]) => (
                <span
                  key={extension}
                  className="rounded-lg border border-white/10 bg-white/[0.05] px-3 py-2 font-mono text-xs text-white/75"
                >
                  {extension}
                  <span className="ml-2 text-neon">{count}</span>
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-white/45">
              No file extensions were detected.
            </p>
          )}
        </div>
      </div>

{/* New: Dependency Analysis */}
      <div className="mt-6">
        <DependencyAnalysis dependencies={report.dependencies} />
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">
            Analysis coverage
          </span>
          <span className="font-mono text-xs text-neon">
            {report.structure.truncated
              ? 'GitHub tree was truncated'
              : 'Complete tree returned by GitHub'}
          </span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-white/55">
          This report displays repository metadata, language statistics and
          file-structure evidence fetched from GitHub. It does not claim to
          perform a security audit or calculate code-quality scores.
        </p>
        <p className="mt-3 text-xs text-white/35">
          Default branch: {repository.defaultBranch} · License:{' '}
          {repository.license || 'Not specified'} · Last updated:{' '}
          {repository.updatedAt
            ? new Date(repository.updatedAt).toLocaleDateString()
            : 'Unknown'}
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-xs leading-relaxed text-white/35">
          Live data retrieved from the GitHub REST API. No repository files are
          modified.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="btn-ghost h-11 px-5 text-sm"
        >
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
  const [phase, setPhase] = useState('idle');
  const [repo, setRepo] = useState(null);
  const [report, setReport] = useState(null);
  const inputRef = useRef(null);

  const run = useCallback(async (raw) => {
    const parsed = parseRepo(raw);

    if (!parsed.ok) {
      setError(parsed.error);
      return;
    }

    setError('');
    setValue(parsed.url);
    setRepo(parsed);
    setReport(null);
    setPhase('running');

    try {
      const result = await analyzeRepository(parsed.url);
      setReport(result);
      setPhase('done');
    } catch (err) {
      setPhase('idle');
      setError(err.message || 'Unable to analyze this repository.');
    }
  }, []);

  useEffect(() => {
    if (!request) return undefined;

    if (request.type === 'analyze') {
      run(request.url);
      return undefined;
    }

    const timer = setTimeout(
      () => inputRef.current?.focus({ preventScroll: true }),
      650
    );

    return () => clearTimeout(timer);
  }, [request, run]);

  const reset = () => {
    setPhase('idle');
    setReport(null);
    setRepo(null);
    setValue('');
    setError('');
    inputRef.current?.focus();
  };

  return (
    <section id="analyzer" className="relative px-5 py-14 sm:px-8 lg:py-20">
      <Reveal className="mx-auto max-w-[1180px]">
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
                    <span className="font-serif text-[1.1em] font-normal italic text-white/55">
                      Get the full picture.
                    </span>
                  </h2>
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-white/50">
                  Real repository metadata, language statistics and file
                  structure, fetched directly from GitHub.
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
                <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.18em] text-white/35">
                  Try
                </span>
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

              <div className="mt-8" aria-live="polite">
                {phase === 'idle' && !report && (
                  <div className="grid gap-3 border-t border-white/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      'Live GitHub metadata',
                      'Language statistics',
                      'File structure',
                      'Project manifests',
                    ].map((label, index) => (
                      <div
                        key={label}
                        className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-sm text-white/55"
                      >
                        <span className="font-mono text-[11px] text-neon/70">
                          0{index + 1}
                        </span>
                        {label}
                      </div>
                    ))}
                  </div>
                )}

                {phase === 'running' && repo && (
                  <div className="animate-fade-up rounded-2xl border border-white/10 bg-black/30 p-6 sm:p-8">
                    <div className="flex items-center gap-4">
                      <LoaderCircle className="h-6 w-6 animate-spin text-neon" />
                      <div className="min-w-0">
                        <p className="font-mono text-sm text-white/80">
                          Fetching live GitHub data
                        </p>
                        <p className="mt-1 truncate text-xs text-white/40">
                          {repo.owner}/{repo.name}
                        </p>
                      </div>
                    </div>
                    <div className="mt-6 h-1 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-1/2 animate-pulse rounded-full bg-gradient-to-r from-volt to-neon" />
                    </div>
                    <p className="mt-4 text-xs text-white/40">
                      Reading repository information, languages and file
                      structure. Larger repositories may take longer.
                    </p>
                  </div>
                )}

                {phase === 'done' && repo && report && (
                  <div className="border-t border-white/[0.08] pt-8">
                    <Report
                      repo={repo}
                      report={report}
                      onReset={reset}
                    />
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