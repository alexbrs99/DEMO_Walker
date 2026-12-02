import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { HERO_SIZES, IMAGES, srcSet } from './src/assets/images/manifest'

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

export default defineConfig({
  plugins: [react(), tailwindcss(), heroLcpPreload()],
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
