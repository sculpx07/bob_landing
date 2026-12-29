import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'
import { landingSnapshot } from './build/landing-snapshot.ts'

/**
 * Project folder with its real on-disk casing. On Windows the folder can be opened as
 * "e:\..." or "E:\..."; mixing both makes the bundler load the same file twice (two
 * copies of React / of a context), which crashes the app. One canonical path for the
 * root and the "@" alias avoids that whichever way the folder was opened.
 */
const ROOT = fs.realpathSync.native(__dirname)

export default defineConfig({
  root: ROOT,
  plugins: [react(), landingSnapshot()],
  resolve: {
    alias: {
      '@': path.join(ROOT, 'src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom') || id.includes('react-router')) return 'vendor'
            if (id.includes('@radix-ui')) return 'ui'
          }
        },
      },
    },
  },
  server: {
    port: 3000,
    strictPort: true,
  },
})
