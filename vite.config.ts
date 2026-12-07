import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import { siteMetadata } from './config/siteMetadata.ts';

export default defineConfig(({ mode, command }) => ({
  base: mode === 'production' ? '/' : './',
  plugins: [
    react(),
    tailwindcss(),
    siteMetadata(
      command === 'build' && mode === 'production'
        ? loadEnv(mode, process.cwd(), 'SITE_URL').SITE_URL
        : undefined,
    ),
  ],
}));
