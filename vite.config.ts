import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const root = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        "join-meeting": resolve(root, 'pages/join-meeting/index.html'),
        "landing": resolve(root, 'pages/landing/index.html'),
        "update-instructions": resolve(root, 'pages/update-instructions/index.html'),
      },
    },
  },
})
