// ─────────────────────────────────────────────────────────────
// URL parsing
// ─────────────────────────────────────────────────────────────
const GITHUB_URL =
  /^(?:https?:\/\/)?(?:www\.)?github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)(?:\.git)?(?:[/?#].*)?$/i;
const SHORTHAND = /^([A-Za-z0-9_-][A-Za-z0-9_.-]*)\/([A-Za-z0-9_.-]+)$/;

export function parseRepo(input) {
  const value = (input || '').trim();
  if (!value) {
    return { ok: false, error: 'Paste a public GitHub repository URL to get started.' };
  }

  let match = GITHUB_URL.exec(value);
  if (!match && !/github\.com/i.test(value)) match = SHORTHAND.exec(value);

  if (!match) {
    return {
      ok: false,
      error: 'That doesn’t look like a GitHub repository. Try https://github.com/owner/repo',
    };
  }

  const owner = match[1];
  const name = match[2].replace(/\.git$/i, '');
  return { ok: true, owner, name, url: `https://github.com/${owner}/${name}` };
}

// ─────────────────────────────────────────────────────────────
// Demo report generator
//
// GitRepoX has no backend in this front-end project. This produces a
// deterministic *sample* report from the repo name so the analyzer UI is
// fully interactive. Replace `generateReport` with a call to your real
// analysis API (it should resolve to the same shape).
// ─────────────────────────────────────────────────────────────
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed) {
  let x = seed || 1;
  return () => {
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    return (x >>> 0) / 4294967296;
  };
}

const STACKS = [
  {
    primary: 'TypeScript',
    stack: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Vitest'],
    dirs: ['src/components', 'src/hooks', 'src/lib', 'src/pages'],
  },
  {
    primary: 'Python',
    stack: ['Python', 'FastAPI', 'Pydantic', 'SQLAlchemy', 'pytest'],
    dirs: ['app/api', 'app/core', 'app/models', 'tests'],
  },
  {
    primary: 'Go',
    stack: ['Go', 'gRPC', 'PostgreSQL', 'Docker', 'GitHub Actions'],
    dirs: ['cmd', 'internal', 'pkg', 'api'],
  },
  {
    primary: 'Rust',
    stack: ['Rust', 'Tokio', 'Axum', 'Serde', 'Cargo'],
    dirs: ['crates/core', 'crates/cli', 'crates/server', 'benches'],
  },
  {
    primary: 'JavaScript',
    stack: ['JavaScript', 'Node.js', 'Express', 'Jest', 'ESLint'],
    dirs: ['lib', 'packages', 'test', 'scripts'],
  },
];

const COMPLEXITY = ['Low', 'Moderate', 'High', 'Very high'];

function grade(score) {
  if (score >= 90) return 'A';
  if (score >= 85) return 'A−';
  if (score >= 80) return 'B+';
  if (score >= 75) return 'B';
  if (score >= 70) return 'B−';
  return 'C+';
}

export function generateReport({ owner, name }) {
  const rand = rng(hash(`${owner}/${name}`.toLowerCase()));
  const pick = (arr) => arr[Math.floor(rand() * arr.length)];
  const between = (a, b) => Math.round(a + rand() * (b - a));

  const s = pick(STACKS);
  const complexity = COMPLEXITY[Math.min(3, Math.floor(rand() * 4))];
  const modules = between(8, 42);
  const files = between(140, 2600);
  const hotspots = between(2, 9);
  const advisories = between(0, 5);

  const scores = [
    { label: 'Architecture', value: between(68, 96) },
    { label: 'Code quality', value: between(62, 95) },
    { label: 'Security', value: between(64, 97) },
    { label: 'Maintainability', value: between(60, 94) },
  ];
  const overall = Math.round(scores.reduce((sum, item) => sum + item.value, 0) / scores.length);

  return {
    overall,
    grade: grade(overall),
    complexity,
    modules,
    files,
    hotspots,
    advisories,
    scores,
    stack: s.stack,
    tree: s.dirs.map((path) => ({ path, files: between(4, 60) })),
    summary: `${name} is a ${s.primary} project with ${complexity.toLowerCase()} technical complexity, organised into ${modules} modules across roughly ${files.toLocaleString('en-US')} files. We found ${hotspots} maintainability hotspots worth reviewing first and ${advisories} dependency ${advisories === 1 ? 'advisory' : 'advisories'} to triage.`,
  };
}
export async function analyzeRepository(url) {
  let response;

  try {
    response = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ url }),
    });
 } catch (error) {
    console.error('GitRepoX Fetch Error:', error);

    throw new Error(
      `Connection failed: ${error?.name || 'Unknown'} - ${error?.message || String(error)}`
    );
  }
  let data;

  try {
    data = await response.json();
  } catch {
    throw new Error('Server returned an invalid response.');
  }

  if (!response.ok || !data.success) {
    throw new Error(
      data.error || 'Repository analysis failed.'
    );
  }

  return data;
}