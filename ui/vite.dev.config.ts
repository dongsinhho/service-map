import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Local preview outside Crew: `npm run dev` serves dev/index.html, which mounts
// the same default export the dashboard renders.
export default defineConfig({
  plugins: [react()],
  root: 'dev',
})
