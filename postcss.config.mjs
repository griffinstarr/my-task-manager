// Tailwind v4 ships as a PostCSS plugin instead of needing a
// tailwind.config.js with a `content` array (v3 style). It scans
// the project automatically, so this file just wires the plugin in.
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
};

export default config;
