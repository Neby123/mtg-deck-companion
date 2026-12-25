import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

const basePath = process.env.VITE_BASE_PATH || '/';
const normalizedBase = basePath.endsWith('/') ? basePath : `${basePath}/`;

export default defineConfig({
  base: normalizedBase,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: ['icon.svg', 'icon-maskable.svg'],
      manifest: {
        name: 'Spellbook Pilot — MTG Deck Companion',
        short_name: 'Spellbook',
        description:
          'Offline-first piloting guide, mechanics cheat sheet, opening-hand simulator, tutor reference, and game tracker for your physical Magic decks.',
        theme_color: '#11151d',
        background_color: '#0c0f15',
        display: 'standalone',
        orientation: 'portrait-primary',
        start_url: normalizedBase,
        scope: normalizedBase,
        icons: [
          {
            src: `${normalizedBase}icon.svg`,
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any',
          },
          {
            src: `${normalizedBase}icon-maskable.svg`,
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        skipWaiting: true,
        clientsClaim: true,
        cleanupOutdatedCaches: true,
        globPatterns: ['**/*.{js,css,html,svg,png,json,woff2}'],
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
        navigateFallback: `${normalizedBase}index.html`,
        navigateFallbackDenylist: [/^\/api\//],
        runtimeCaching: [
          {
            // Cache Scryfall card images lazily for offline game-night viewing; never cache Supabase auth/API calls
            urlPattern: /^https:\/\/cards\.scryfall\.io\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'scryfall-images-v1',
              expiration: {
                maxEntries: 600,
                maxAgeSeconds: 60 * 60 * 24 * 45,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
    }),
  ],
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('/src/data/cardGuides.seed.json') ||
            id.includes('\\src\\data\\cardGuides.seed.json')
          ) {
            return 'card-guides';
          }
          if (
            id.includes('/src/data/decks.seed.json') ||
            id.includes('/src/data/scryfall.snapshot.json') ||
            id.includes('/src/data/inventory.seed.json') ||
            id.includes('/src/data/pilotingGuides.seed.ts') ||
            id.includes('\\src\\data\\decks.seed.json') ||
            id.includes('\\src\\data\\scryfall.snapshot.json') ||
            id.includes('\\src\\data\\inventory.seed.json') ||
            id.includes('\\src\\data\\pilotingGuides.seed.ts')
          ) {
            return 'deck-data';
          }
          if (id.includes('node_modules')) {
            if (
              id.includes('react') ||
              id.includes('dexie') ||
              id.includes('lucide-react') ||
              id.includes('@supabase')
            ) {
              return 'vendor';
            }
          }
          return undefined;
        },
      },
    },
  },
});
