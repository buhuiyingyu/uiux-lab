import { build, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

/** Bundle the real previews into one offline script, shared by all HTML exports. */
export function interactiveExportPlugin(): Plugin {
  const root = fileURLToPath(new URL('../', import.meta.url))
  const filename = 'interactive-export.js'
  let runtime: Promise<string> | undefined
  function bundle() {
    return (runtime ??= build({
      configFile: false,
      root,
      logLevel: 'error',
      plugins: [react()],
      oxc: { jsx: { development: false } },
      resolve: {
        alias: { '@': fileURLToPath(new URL('../src', import.meta.url)) },
      },
      define: { 'process.env.NODE_ENV': JSON.stringify('production') },
      build: {
        write: false,
        minify: true,
        lib: {
          entry: fileURLToPath(
            new URL(
              '../src/studio/scheme-actions/export-runtime.tsx',
              import.meta.url,
            ),
          ),
          name: 'UIUXExport',
          formats: ['iife'],
        },
      },
    })
      .then((result) => {
        const outputs = Array.isArray(result) ? result : [result]
        const chunk = outputs
          .flatMap((output) => ('output' in output ? output.output : []))
          .find((item) => item.type === 'chunk')
        if (!chunk || chunk.type !== 'chunk')
          throw new Error('交互预览打包失败。')
        return chunk.code
      })
      .catch((error: unknown) => {
        runtime = undefined
        throw error
      }))
  }
  return {
    name: 'uiux-interactive-export',
    configureServer(server) {
      const invalidate = () => {
        runtime = undefined
      }
      server.watcher.on('change', invalidate)
      server.httpServer?.once('close', () =>
        server.watcher.off('change', invalidate),
      )
      server.middlewares.use(async (request, response, next) => {
        if (request.url?.split('?')[0] !== `${server.config.base}${filename}`)
          return next()
        try {
          response.setHeader('Content-Type', 'text/javascript; charset=utf-8')
          response.setHeader('Cache-Control', 'no-store')
          response.end(await bundle())
        } catch (error) {
          next(error)
        }
      })
    },
    async generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: filename,
        source: await bundle(),
      })
    },
  }
}
