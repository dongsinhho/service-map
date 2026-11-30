import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

// Local preview outside Crew: `npm run dev` serves dev/index.html, which mounts
// the same default export the dashboard renders. '@kirocrew/app-sdk' only exists
// inside the dashboard, so the preview aliases it to a small stand-in.
export default defineConfig({
  plugins: [react()],
  root: 'dev',
  resolve: {
    alias: { '@kirocrew/app-sdk': fileURLToPath(new URL('./dev/app-sdk-stub.ts', import.meta.url)) },
  },
})
