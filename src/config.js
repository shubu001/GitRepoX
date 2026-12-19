// Central place for links, navigation and assets. Edit these before launch.
export const SITE = {
  name: 'GitRepoX',
  github: 'https://github.com',
  linkedin: 'https://www.linkedin.com',
};

// Drop a high-res 3D render at public/mascot.png (or .webp) and change this
// to `${import.meta.env.BASE_URL}mascot.png` to swap the hero mascot.
export const MASCOT_SRC = `${import.meta.env.BASE_URL}mascot.png`;

export const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
];

export const EXAMPLE_REPOS = [
  'facebook/react',
  'vercel/next.js',
  'tailwindlabs/tailwindcss',
  'vitejs/vite',
];
