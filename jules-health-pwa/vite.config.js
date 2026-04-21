import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

/**
 * SECURITY NOTE:
 * We have implemented a dependency override for 'serialize-javascript' to ^7.0.5
 * in package.json to address CVE-2024-52562 (RCE) and CVE-2024-52563 (DoS).
 * This transitive dependency is used by vite-plugin-pwa -> workbox-build.
 */

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'Jules Health PWA',
        short_name: 'JulesHealth',
        description: 'Plataforma Geofuncional de Enfermería - Escudo de las Américas',
        theme_color: '#aa3bff',
        background_color: '#16171d',
        display: 'standalone',
        icons: [
          {
            src: 'favicon.svg',
            sizes: '192x192',
            type: 'image/svg+xml'
          },
          {
            src: 'favicon.svg',
            sizes: '512x512',
            type: 'image/svg+xml'
          }
        ]
      }
    })
  ],
})
