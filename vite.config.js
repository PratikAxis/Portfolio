import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function inlineCssAndPreload() {
  return {
    name: 'inline-css-and-preload',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const htmlAsset = bundle['index.html']
      if (!htmlAsset) return
      let html = String(htmlAsset.source)

      // Inline CSS so there are zero render-blocking stylesheet requests.
      for (const [fileName, asset] of Object.entries(bundle)) {
        if (fileName.endsWith('.css') && asset.type === 'asset') {
          const css = String(asset.source).trim()
          const linkRe = new RegExp(`<link[^>]+href=["']/?${fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["'][^>]*>`)
          if (linkRe.test(html)) {
            html = html.replace(linkRe, `<style>${css}</style>`)
            delete bundle[fileName]
          }
        }
      }

      // Preload critical Latin WOFF2 fonts and hero portrait.
      const preloads = []
      for (const fileName of Object.keys(bundle)) {
        if (/inter-tight-latin-wght-normal-.*\.woff2$/.test(fileName) || /instrument-serif-latin-400-italic-.*\.woff2$/.test(fileName)) {
          preloads.push(`<link rel="preload" as="font" type="font/woff2" crossorigin href="/${fileName}" />`)
        }
      }
      preloads.push(`<link rel="preload" as="image" href="/assets/profile/pratik-portrait.webp" fetchpriority="high" />`)
      html = html.replace('</head>', `    ${preloads.join('\n    ')}\n  </head>`)
      htmlAsset.source = html
    },
  }
}

export default defineConfig({
  plugins: [react(), inlineCssAndPreload()],
})
