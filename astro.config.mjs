import { defineConfig } from 'astro/config';

// Vercel supplies the production host at build time. Link previews need absolute addresses.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  output: 'static',
  site: host ? `https://${host}` : undefined,
  devToolbar: { enabled: false },
  // Nothing inlined as script, so the Content-Security-Policy can stay strict.
  vite: { build: { assetsInlineLimit: 0 } },
});
