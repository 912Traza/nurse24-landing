import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// Security Note: Transitive dependency overrides are defined in package.json
// to resolve high-severity vulnerabilities:
// - serialize-javascript ^7.0.5: Fixes RCE (CVE-2024-52562) and DoS (CVE-2024-52563)
// - postcss ^8.5.10: Fixes XSS via unescaped </style> (CVE-2024-51080)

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
