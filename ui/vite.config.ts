import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The Crew dashboard lazy-imports `ui/dist/index.mjs` and renders its default
// export. Modules the host already provides through its import map stay
// external so there is one React on the page. Everything else (force-graph,
// three.js) is bundled. The 3D view is a dynamic import, so its chunk
// (three.js, the heavy part) only loads when someone opens 3D.
export const HOST_MODULES = [
  'react',
  'react-dom',
  'react/jsx-runtime',
  'lucide-react',
  '@kirocrew/app-sdk',
  '@kirocrew/app-sdk/ui',
]

export default defineConfig({
  plugins: [react()],
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    lib: {
      entry: 'src/index.tsx',
      formats: ['es'],
      fileName: () => 'index.mjs',
    },
    outDir: 'dist',
    emptyOutDir: true,
    // Registry installs are a plain git clone with no build step, so dist/ is
    // committed. three.js unminified is several MB, so this build is minified.
    minify: true,
    sourcemap: false,
    rollupOptions: {
      external: HOST_MODULES,
      output: { chunkFileNames: 'chunks/[name]-[hash].mjs' },
    },
  },
})
