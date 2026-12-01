import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readdirSync, rmSync, statSync } from 'node:fs'
import { join } from 'node:path'

// Image provenance sidecars (*.webp.json) stay in the repo but are not deployed.
function dropProvenanceSidecars() {
  return {
    name: 'drop-provenance-sidecars',
    apply: 'build',
    closeBundle() {
      const walk = (dir) => {
        for (const name of readdirSync(dir)) {
          const full = join(dir, name)
          if (statSync(full).isDirectory()) walk(full)
          else if (/\.(webp|png|jpe?g)\.json$/.test(name)) rmSync(full)
        }
      }
      walk('dist')
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), dropProvenanceSidecars()],
})
