// Contact Details Finder, server side (ported from Vefogix Studio Web).
// Runs the Chrome extension's own engine (api/_lib/contact-engine: engine.js, tlds.js and libphonenumber,
// byte-identical copies) in a vm context with a DOMParser, the same setup as the extension's Node test bench.
//
// Every page request goes through safeFetch():
//   - http/https on ports 80/443 only, no credentials in the URL;
//   - the address is checked when the socket connects (custom DNS lookup), so private, loopback,
//     link-local and cloud-metadata addresses are refused, also behind a redirect or DNS rebinding;
//   - redirects followed here, at most 5, each hop re-checked; at most 3 MB read per page.
import dns from 'node:dns'
import fs from 'node:fs'
import http from 'node:http'
import https from 'node:https'
import net from 'node:net'
import path from 'node:path'
import vm from 'node:vm'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'
import { DOMParser as FastDOMParser } from 'linkedom'

const MAX_BYTES = 3 * 1024 * 1024
const MAX_HOPS = 5
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36'

const blocked = new net.BlockList()
for (const [ip, prefix] of [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12],
  ['192.0.0.0', 24], ['192.0.2.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['198.51.100.0', 24],
  ['203.0.113.0', 24], ['224.0.0.0', 4], ['240.0.0.0', 4],
]) blocked.addSubnet(ip, prefix, 'ipv4')
for (const [ip, prefix] of [
  ['::', 128], ['::1', 128], ['64:ff9b::', 96], ['100::', 64], ['2001:db8::', 32],
  ['fc00::', 7], ['fe80::', 10], ['ff00::', 8],
]) blocked.addSubnet(ip, prefix, 'ipv6')

function isBlockedIp(ip) {
  if (net.isIPv4(ip)) return blocked.check(ip, 'ipv4')
  return net.isIPv6(ip) ? blocked.check(ip, 'ipv6') : true
}

const refused = () => Object.assign(new Error('Address not allowed'), { code: 'EBLOCKED' })

// Runs when the socket connects, so the address we check is the one we connect to.
function safeLookup(hostname, options, callback) {
  dns.lookup(hostname, { all: true, verbatim: true, family: options.family }, (err, addresses) => {
    if (err) return callback(err, '', 4)
    if (!addresses.length || addresses.some((a) => isBlockedIp(a.address))) return callback(refused(), '', 4)
    if (options.all) return callback(null, addresses)
    callback(null, addresses[0].address, addresses[0].family)
  })
}

function urlAllowed(url) {
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return false
  if (url.username || url.password) return false
  if (url.port && url.port !== '80' && url.port !== '443') return false
  const host = url.hostname.replace(/^\[|\]$/g, '')
  return !!host && !(net.isIP(host) && isBlockedIp(host))
}

function request(url, accept, signal) {
  return new Promise((resolve, reject) => {
    const req = (url.protocol === 'https:' ? https : http).request(url, {
      method: 'GET',
      lookup: safeLookup,
      signal: signal || undefined,
      headers: { 'User-Agent': UA, Accept: accept, 'Accept-Language': 'en-US,en;q=0.9', 'Accept-Encoding': 'gzip, deflate, br' },
    }, resolve)
    req.on('error', reject)
    req.end()
  })
}

function decoded(res) {
  const enc = String(res.headers['content-encoding'] || '').toLowerCase().trim()
  const unzip = enc === 'gzip' || enc === 'x-gzip' ? zlib.createGunzip()
    : enc === 'br' ? zlib.createBrotliDecompress()
    : enc === 'deflate' ? zlib.createInflate()
    : null
  if (!unzip) return res
  res.on('error', (e) => unzip.destroy(e))
  return res.pipe(unzip)
}

function toResponse(res, finalUrl, status) {
  const headers = new Headers()
  if (res.headers['content-type']) headers.set('content-type', String(res.headers['content-type']))
  if (res.headers['cf-mitigated']) headers.set('cf-mitigated', String(res.headers['cf-mitigated'])) // bot-wall check
  let body = null
  if (status === 204 || status === 205 || status === 304) res.resume()
  else {
    const src = decoded(res)
    let sent = 0
    let closed = false
    body = new ReadableStream({
      start(ctrl) {
        const end = () => {
          if (closed) return
          closed = true
          ctrl.close()
          res.destroy()
        }
        src.on('data', (chunk) => {
          if (closed) return
          sent += chunk.length
          ctrl.enqueue(new Uint8Array(chunk))
          if (sent >= MAX_BYTES) end()
        })
        src.on('end', end)
        src.on('close', end)
        src.on('error', end) // keep what arrived: a cut-off page is still worth reading
      },
      cancel() {
        closed = true
        res.destroy()
      },
    })
  }
  const out = new Response(body, { status, headers })
  Object.defineProperty(out, 'url', { value: finalUrl.href }) // the engine reads the redirected URL from here
  return out
}

/** fetch() for the engine's page requests: same answers a browser would get, minus anything internal. */
export async function safeFetch(input, init = {}) {
  const accept = (new Headers(init.headers).get('accept') || 'text/html,*/*;q=0.8').slice(0, 200)
  let url = new URL(input)
  for (let hop = 0; ; hop++) {
    if (!urlAllowed(url)) throw new TypeError('fetch failed: address not allowed')
    let res
    try {
      res = await request(url, accept, init.signal)
    } catch {
      throw new TypeError('fetch failed')
    }
    const code = res.statusCode || 0
    const status = code >= 200 && code <= 599 ? code : 503
    const location = res.headers.location
    if (status >= 300 && status < 400 && location) {
      res.resume()
      if (hop >= MAX_HOPS) throw new TypeError('fetch failed: too many redirects')
      url = new URL(location, url)
      continue
    }
    return toResponse(res, url, status)
  }
}

// linkedom is fast but does not follow the HTML5 tree-building rules on broken pages (repeated
// <html>/<head>/<body>, markup after </html>). Those pages go to jsdom (the same parser browsers use).
let specParser = null
const fastParser = new FastDOMParser()
function needsSpecParser(html) {
  const count = (re) => (html.match(re) || []).length
  if (count(/<html[\s>]/gi) > 1 || count(/<head[\s>]/gi) > 1 || count(/<body[\s>]/gi) > 1) return true
  const end = html.search(/<\/html\s*>/i)
  return end !== -1 && /\S/.test(html.slice(end).replace(/^<\/html\s*>/i, ''))
}
class HybridDOMParser {
  parseFromString(html, type) {
    // Without jsdom (it failed to load), linkedom reads every page: a broken page may lose some text.
    if (!specParser || !needsSpecParser(html)) return fastParser.parseFromString(html, type)
    return specParser.parseFromString(html, type)
  }
}

// The engine files ship with the function (vercel.json includeFiles). Look next to this file first,
// then at the project path, so it works however the platform lays the function out.
const HERE = path.dirname(fileURLToPath(import.meta.url))
const ENGINE_DIRS = [
  path.join(HERE, 'contact-engine'),
  path.join(HERE, '_lib', 'contact-engine'),
  path.join(process.cwd(), 'api', '_lib', 'contact-engine'),
]

export class EngineError extends Error {
  constructor(code, message) {
    super(message)
    this.code = code
  }
}

let engine = null

export async function serverEngine() {
  if (engine) return engine
  if (!specParser) {
    try {
      const { JSDOM } = await import('jsdom')
      specParser = new new JSDOM('').window.DOMParser()
    } catch {
      specParser = null // optional: scans still run on linkedom alone
    }
  }
  const dir = ENGINE_DIRS.find((d) => fs.existsSync(path.join(d, 'engine.js')))
  if (!dir) throw new EngineError('engine_files_missing', `engine files not found (looked in ${ENGINE_DIRS.length} places)`)
  const ctx = {
    TextDecoder, TextEncoder, URL, URLSearchParams, Headers, Response, AbortController, AbortSignal, DOMException,
    ReadableStream, setTimeout, clearTimeout, console, atob, btoa, DOMParser: HybridDOMParser,
    fetch, // only the MX check's DNS-over-HTTPS calls use it; pages go through safeFetch
  }
  ctx.globalThis = ctx
  vm.createContext(ctx)
  for (const file of ['libphonenumber-max.js', 'tlds.js', 'engine.js']) {
    vm.runInContext(fs.readFileSync(path.join(dir, file), 'utf8'), ctx, { filename: file })
  }
  const cdf = vm.runInContext('CDF', ctx)
  cdf.setFetch(safeFetch)
  engine = cdf
  return engine
}
