import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import fs from 'node:fs'
import { pathToFileURL } from 'node:url'

// In `npm run dev`, serve the Vercel serverless functions in api/*.js from the Vite dev server,
// with the same req.body / res.status().json() shape Vercel provides.
function devApi() {
  const loaded = new Map()
  return {
    name: 'dev-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api', async (req, res, next) => {
        const name = (req.url || '').split('?')[0].replace(/^\/+/, '')
        const file = path.resolve('api', `${name}.js`)
        if (!/^[a-z0-9-]+$/.test(name) || !fs.existsSync(file)) return next()
        let raw = ''
        for await (const chunk of req) raw += chunk
        try { req.body = raw ? JSON.parse(raw) : {} } catch { req.body = {} }
        res.status = (code) => { res.statusCode = code; return res }
        res.json = (data) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(data)) }
        const mtime = fs.statSync(file).mtimeMs
        const cached = loaded.get(file)
        if (!cached || cached.mtime !== mtime) {
          loaded.set(file, { mtime, mod: await import(`${pathToFileURL(file).href}?t=${mtime}`) })
        }
        await loaded.get(file).mod.default(req, res)
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  // Make server-only keys from .env (e.g. OPENAI_API_KEY) visible to the dev API.
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''))
  return {
    plugins: [react(), tailwindcss(), devApi()],
    build: {
      target: 'es2020',
      cssCodeSplit: true,
      chunkSizeWarningLimit: 700,
      rollupOptions: {
        output: {
          // Separate, long-cached vendor files that download in parallel with the app code.
          manualChunks: {
            react: ['react', 'react-dom', 'react-router-dom'],
            motion: ['motion/react'],
            icons: ['@phosphor-icons/react'],
          },
        },
      },
    },
  }
})
