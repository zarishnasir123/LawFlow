/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Localhost-only on purpose: auth cookies are SameSite=lax, so the page and
  // the API must share one origin family. Opening the app on a LAN IP while
  // VITE_API_URL points elsewhere makes every credentialed request cross-site,
  // which silently breaks the OAuth state cookie and the refresh-token cookie.
  server: { port: 5173 },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    // Pin the API base URL so MSW handlers match regardless of local .env files.
    env: { VITE_API_URL: 'http://localhost:5000/api' },
    restoreMocks: true,
    coverage: {
      provider: 'v8',
      include: ['src/**'],
      exclude: [
        'src/test/**',
        'src/**/*.test.*',
        'src/main.tsx',
        // Seed/config data files, not logic:
        'src/**/*.mock.ts',
      ],
    },
  },
})
