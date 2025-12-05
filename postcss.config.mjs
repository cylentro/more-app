// postcss.config.mjs
const config = {
  plugins: {
    '@tailwindcss/postcss': {config: 'tailwind.config.ts'}, // <-- This is the fix
    'autoprefixer': {},
  },
};

export default config;