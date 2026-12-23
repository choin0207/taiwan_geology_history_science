import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';

// SITE_URL / BASE_PATH 由部署環境提供，本機開發時不需要設定。
const env = loadEnv(process.env.NODE_ENV ?? '', process.cwd(), '');

export default defineConfig({
  site: env.SITE_URL || undefined,
  base: env.BASE_PATH || '/',
  vite: { plugins: [tailwindcss()] },
});
