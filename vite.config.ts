import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import tsConfigPaths from 'vite-tsconfig-paths'

export default defineConfig({
  // Repo name — assets resolve under https://<user>.github.io/pranav-portfolio/
  base: '/pranav-portfolio/',
  plugins: [
    tsConfigPaths(),
    tailwindcss(),
    tanstackStart({
      // Emit static HTML + client bundle so the site can be served from
      // GitHub Pages (no Node server runtime there).
      prerender: {
        enabled: true,
        crawlLinks: true,
      },
    }),
    viteReact(),
  ],
})
