// Vercel serverless function: POST /api/contact-finder  { domain }
// Live demo of Contact Details Finder: scans one domain (fast mode) with the extension's engine.
// Same-origin only, rate limited, and every page fetch is SSRF-safe (see _lib/contact-finder-server.js).
import { serverEngine } from './_lib/contact-finder-server.js'

const DOMAIN_RE = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/
const WINDOW_MS = 10 * 60 * 1000
const LIMIT = 12 // scans per IP per 10 minutes (per server instance)
const hits = new Map()

function limited(ip) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > LIMIT
}

function cleanDomain(raw) {
  let d = String(raw || '').trim().toLowerCase()
  d = d.replace(/^[a-z]+:\/\//, '').replace(/^www\./, '').split(/[/?#:]/)[0]
  return d
}

function sameOrigin(req) {
  const origin = req.headers.origin
  if (!origin) return false
  try {
    return new URL(origin).host === req.headers.host
  } catch {
    return false
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' })
  if (!sameOrigin(req)) return res.status(403).json({ error: 'Invalid request origin.' })

  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim()
  if (limited(ip)) return res.status(429).json({ error: 'Demo limit reached. Please try again in a few minutes.' })

  const domain = cleanDomain(req.body?.domain)
  if (!domain || domain.length > 253 || !DOMAIN_RE.test(domain)) return res.status(400).json({ error: 'Enter a valid domain, like example.com.' })

  // Stop the crawl only if the visitor goes away before the answer is sent. (req 'close' is no good:
  // it fires as soon as the request body has been read, which aborted every scan on Vercel.)
  const controller = new AbortController()
  res.on('close', () => { if (!res.writableEnded) controller.abort() })

  let engine
  try {
    engine = await serverEngine()
  } catch (err) {
    console.error('contact-finder: engine failed to load', err)
    return res.status(500).json({ error: 'The scanner could not start. Please try again later.', code: err.code || 'engine_load_failed' })
  }
  try {
    const result = await engine.scan(domain, { mode: 'fast', signal: controller.signal, mxCheck: engine.mxChecker() })
    return res.status(200).json(result)
  } catch (err) {
    console.error('contact-finder: scan failed', domain, err)
    return res.status(500).json({ error: 'The scan failed. Please try again.', code: err?.name === 'AbortError' ? 'aborted' : 'scan_error' })
  }
}
