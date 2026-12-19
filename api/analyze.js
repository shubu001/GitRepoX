const GITHUB_API = 'https://api.github.com';

const MANIFEST_FILES = [
  'package.json',
  'requirements.txt',
  'pyproject.toml',
  'Pipfile',
  'go.mod',
  'Cargo.toml',
  'pom.xml',
  'build.gradle',
  'build.gradle.kts',
  'composer.json',
  'Gemfile',
  'pubspec.yaml',
  'Dockerfile',
  'docker-compose.yml',
  'tsconfig.json',
  'vite.config.js',
  'next.config.js',
];

function getRepoDetails(input) {
  const value = String(input || '').trim();

  const match = value.match(
    /^(?:https?:\/\/)?(?:www\.)?github\.com\/([^/\s]+)\/([^/\s?#]+)\/?(?:[?#].*)?$/i
  );

  if (match) {
    return {
      owner: match[1],
      repo: match[2].replace(/\.git$/i, ''),
    };
  }

  const shorthand = value.match(/^([^/\s]+)\/([^/\s]+)$/);

  if (shorthand) {
    return {
      owner: shorthand[1],
      repo: shorthand[2].replace(/\.git$/i, ''),
    };
  }

  return null;
}

async function githubFetch(url) {
  const response = await fetch(url, {
   headers: {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'User-Agent': 'GitRepoX-Repository-Analyzer',
  ...(process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}),
},
  });

  if (!response.ok) {
    const error = new Error(`GitHub API returned ${response.status}`);
    error.status = response.status;
    throw error;
  }

  return response.json();
}

function getFileCounts(files) {
  const extensions = {};

  for (const file of files) {
    const filename = file.split('/').pop();
    const dot = filename.lastIndexOf('.');

    if (dot > 0) {
      const extension = filename.slice(dot).toLowerCase();
      extensions[extension] = (extensions[extension] || 0) + 1;
    }
  }

  return extensions;
}

function getDirectories(files) {
  const directories = {};

  for (const file of files) {
    const parts = file.split('/');

    for (let i = 0; i < parts.length - 1; i++) {
      const directory = parts.slice(0, i + 1).join('/');
      directories[directory] = (directories[directory] || 0) + 1;
    }
  }

  return Object.entries(directories)
    .map(([path, fileCount]) => ({ path, fileCount }))
    .sort((a, b) => b.fileCount - a.fileCount)
    .slice(0, 30);
}
function analyzeDependencies(manifests) {
  const packageJson = manifests['package.json'];

  if (!packageJson) {
    return {
      detected: false,
      ecosystem: null,
      total: 0,
      production: [],
      development: [],
    };
  }

  try {
    const pkg = JSON.parse(packageJson);

    const production = Object.entries(
      pkg.dependencies || {}
    ).map(([name, version]) => ({
      name,
      version,
      type: 'production',
    }));

    const development = Object.entries(
      pkg.devDependencies || {}
    ).map(([name, version]) => ({
      name,
      version,
      type: 'development',
    }));

    return {
      detected: true,
      ecosystem: 'npm',
      total: production.length + development.length,
      production,
      development,
    };
  } catch {
    return {
      detected: false,
      ecosystem: 'npm',
      total: 0,
      production: [],
      development: [],
      error: 'Unable to parse package.json',
    };
  }
}
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300');

  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      error: 'Only POST requests are allowed.',
    });
  }

  try {
    const parsed = getRepoDetails(req.body?.url);

    if (!parsed) {
      return res.status(400).json({
        success: false,
        error: 'Enter a valid GitHub repository URL or owner/repository.',
      });
    }

    const { owner, repo } = parsed;
    const encodedOwner = encodeURIComponent(owner);
    const encodedRepo = encodeURIComponent(repo);

    // 1. Fetch actual repository information.
    const repository = await githubFetch(
      `${GITHUB_API}/repos/${encodedOwner}/${encodedRepo}`
    );

    // 2. Fetch actual language statistics.
    const languages = await githubFetch(
      `${GITHUB_API}/repos/${encodedOwner}/${encodedRepo}/languages`
    );

    // 3. Fetch repository file tree.
    const treeData = await githubFetch(
      `${GITHUB_API}/repos/${encodedOwner}/${encodedRepo}/git/trees/${encodeURIComponent(repository.default_branch)}?recursive=1`
    );

    const allFiles = (treeData.tree || []).filter(
      (item) => item.type === 'blob'
    );

    const filePaths = allFiles.map((file) => file.path);

    // 4. Fetch project configuration files that actually exist.
    const existingManifests = MANIFEST_FILES.filter((name) =>
      filePaths.includes(name)
    );

    const manifestResults = await Promise.all(
      existingManifests.map(async (filename) => {
        try {
          const data = await githubFetch(
            `${GITHUB_API}/repos/${encodedOwner}/${encodedRepo}/contents/${encodeURIComponent(filename)}?ref=${encodeURIComponent(repository.default_branch)}`
          );

          if (data.encoding !== 'base64' || !data.content) {
            return { filename, content: null };
          }

          const content = Buffer.from(
            data.content.replace(/\s/g, ''),
            'base64'
          ).toString('utf8');

          return {
            filename,
            content: content.slice(0, 50000),
          };
        } catch {
          return { filename, content: null };
        }
      })
    );

    const manifests = {};

    for (const item of manifestResults) {
      if (item.content !== null) {
        manifests[item.filename] = item.content;
      }
    }

    // 5. Return evidence collected from GitHub.
    return res.status(200).json({
      success: true,

      repository: {
        name: repository.name,
        fullName: repository.full_name,
        description: repository.description,
        url: repository.html_url,
        defaultBranch: repository.default_branch,
        stars: repository.stargazers_count,
        forks: repository.forks_count,
        openIssues: repository.open_issues_count,
        sizeKB: repository.size,
        createdAt: repository.created_at,
        updatedAt: repository.updated_at,
        license: repository.license?.spdx_id || null,
        isArchived: repository.archived,
      },

      languages,

      structure: {
        totalFiles: allFiles.length,
        totalDirectories: (treeData.tree || []).filter(
          (item) => item.type === 'tree'
        ).length,
        truncated: treeData.truncated,
        fileExtensions: getFileCounts(filePaths),
        directories: getDirectories(filePaths),
        files: filePaths.slice(0, 3000),
      },

     manifests,

      // New: Dependency Analysis
      dependencies: analyzeDependencies(manifests),

      analyzedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('GitRepoX API error:', error);

    if (error.status === 404) {
      return res.status(404).json({
        success: false,
        error: 'Repository not found. Check the URL and make sure it is public.',
      });
    }

    if (error.status === 403 || error.status === 429) {
      return res.status(429).json({
        success: false,
        error: 'GitHub API rate limit reached. Please try again later.',
      });
    }

    return res.status(500).json({
      success: false,
      error: 'Unable to analyze this repository right now. Please try again.',
    });
  }
}