import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// Security Note: Transitive dependency 'serialize-javascript' is overridden to ^7.0.5
// in package.json to address RCE and DoS vulnerabilities (CVE-2024-52562/CVE-2024-52563).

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
