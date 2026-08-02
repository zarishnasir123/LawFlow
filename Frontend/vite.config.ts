/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // host:true exposes the dev server on the local network (so a phone on the
  // same Wi-Fi can open http://<your-pc-ip>:5173). Default is localhost-only.
  server: { host: true, port: 5173 },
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
