import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'robots.txt', 'apple-touch-icon.png'],
      workbox: {
        navigateFallback: '/index.html',
        globPatterns: ['**/*.{js,css,html,png,svg,ico,jpg,jpeg,json}'],
        cleanupOutdatedCaches: true,
      },
      manifest: {
        name: 'React PWA example',
        short_name: 'React PWA',
        description: 'An awesome app built with Vite and React',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#ffffff',
        screenshots: [
          {
            src: '/screenshots/image.png',
            sizes: '540x720',
            type: 'image/png',
            form_factor: 'wide',//tipo de pantalla ancho
          },
          {
            src: '/screenshots/image.png',
            sizes: '540x720',
            type: 'image/png',
            form_factor: 'narrow',//tipo de pantalla largo
          },
        ],
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
    })
  ],
})
