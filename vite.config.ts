import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { HERO_SIZES, IMAGES, srcSet } from './src/assets/images/manifest'

const UNSUPPORTED_DISCOVERY_PATHS = new Set([
  '/.well-known/ard.json',
  '/.well-known/ai-catalog.json',
])

function heroLcpPreload(): Plugin {
  const preload = `<link rel="preload" as="image" type="image/avif" imagesrcset="${srcSet(IMAGES.jamesHero.avif)}" imagesizes="${HERO_SIZES}" fetchpriority="high" />`

  return {
    name: 'hero-lcp-preload',
    transformIndexHtml(html) {
      if (html.includes('rel="preload" as="image"')) return html
      return html.replace('</head>', `    ${preload}\n  </head>`)
    },
  }
}

function unsupportedDiscoveryPreview404(): Plugin {
  return {
    name: 'unsupported-discovery-preview-404',
    configurePreviewServer(server) {
      server.middlewares.use((request, response, next) => {
        const requestUrl = (request as { url?: string }).url ?? '/'
        const pathname = requestUrl.split('?')[0]
        if (!UNSUPPORTED_DISCOVERY_PATHS.has(pathname)) {
          next()
          return
        }

        response.statusCode = 404
        response.setHeader('Content-Type', 'text/plain; charset=utf-8')
        response.end('Not Found\n')
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), heroLcpPreload(), unsupportedDiscoveryPreview404()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          motion: ['motion'],
        },
      },
    },
  },
})
