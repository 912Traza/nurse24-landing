import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
/**
 * Security Note:
 * - serialize-javascript is overridden to ^7.0.5 via package.json to fix:
 *   - CVE-2024-52562 (RCE via RegExp.flags and Date.prototype.toISOString())
 *   - CVE-2024-52563 (DoS via crafted array-like objects)
 * - postcss is updated to ^8.5.10 to fix:
 *   - CVE-2024-51080 (XSS via Unescaped </style> in CSS Stringify Output)
 */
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
