import { useRef, useState } from 'react'
import { CircleNotchIcon, FileCsvIcon, PlayIcon, StopIcon } from '@phosphor-icons/react'
import { Button, cx, Meta } from '../components/ui'

// Port of Bulk Domain Age Checker from Vefogix Studio Web: public RDAP records, looked up straight
// from the browser via the registry IANA lists for each domain suffix.
const BOOTSTRAP_URL = 'https://data.iana.org/rdap/dns.json'
const MAX_DOMAINS = 20
const CONCURRENCY = 4
const TIMEOUT_MS = 15000

function parseDomains(text) {
  const out = []
  for (const token of text.split(/[\s,;]+/)) {
    const d = token.trim().toLowerCase().replace(/^[a-z]+:\/\//, '').replace(/^www\./, '').split(/[/?#:]/)[0]
    if (d && /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(d) && !out.includes(d)) out.push(d)
  }
  return out
}

function parseRdap(data) {
  const events = Array.isArray(data.events) ? data.events : []
  const dateFor = (actions) => {
    const ev = events.find((e) => actions.includes(String(e.eventAction || '').toLowerCase()))
    const date = typeof ev?.eventDate === 'string' ? new Date(ev.eventDate) : null
    return date && !Number.isNaN(date.getTime()) ? date.toISOString().slice(0, 10) : ''
  }
  const entities = Array.isArray(data.entities) ? data.entities : []
  const registrar = entities.find((e) => Array.isArray(e.roles) && e.roles.some((r) => String(r).toLowerCase() === 'registrar'))
  let name = ''
  const vcard = registrar?.vcardArray
  if (Array.isArray(vcard) && Array.isArray(vcard[1])) {
    const fn = vcard[1].find((f) => Array.isArray(f) && String(f[0]).toLowerCase() === 'fn')
    if (Array.isArray(fn) && typeof fn[3] === 'string') name = fn[3]
  }
  return { created: dateFor(['registration', 'registered', 'creation']), expires: dateFor(['expiration', 'expiry']), registrar: name }
}

function ageOf(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  const created = new Date(y, m - 1, d)
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  if (created > today) return ''
  let years = today.getFullYear() - created.getFullYear()
  let months = today.getMonth() - created.getMonth()
  let days = today.getDate() - created.getDate()
  if (days < 0) { months--; days += new Date(today.getFullYear(), today.getMonth(), 0).getDate() }
  if (months < 0) { years--; months += 12 }
  const parts = []
  if (years) parts.push(`${years} ${years === 1 ? 'year' : 'years'}`)
  if (months) parts.push(`${months} ${months === 1 ? 'month' : 'months'}`)
  if (days || !parts.length) parts.push(`${days} ${days === 1 ? 'day' : 'days'}`)
  return parts.join(', ')
}

function endpointFor(domain, bootstrap) {
  const tld = domain.split('.').pop()
  for (const [tlds, urls] of bootstrap.services || []) {
    if (tlds.some((t) => String(t).toLowerCase() === tld) && urls.length) return urls.find((u) => /^https:\/\//i.test(u)) || ''
  }
  return ''
}

async function lookup(domain, bootstrap, signal) {
  const endpoint = endpointFor(domain, bootstrap)
  if (!endpoint) return { status: 'error', error: 'No RDAP service for this suffix' }
  const ctrl = new AbortController()
  const abort = () => ctrl.abort()
  signal.addEventListener('abort', abort, { once: true })
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS)
  try {
    const base = endpoint.endsWith('/') ? endpoint : `${endpoint}/`
    const res = await fetch(`${base}domain/${encodeURIComponent(domain)}`, { signal: ctrl.signal, headers: { Accept: 'application/rdap+json, application/json' } })
    if (res.status === 404) return { status: 'not-found' }
    if (!res.ok) return { status: 'error', error: `Registry returned HTTP ${res.status}` }
    const info = parseRdap(await res.json())
    if (!info.created) return { status: 'no-date', ...info }
    return { status: 'registered', ...info, age: ageOf(info.created) }
  } catch {
    return signal.aborted ? { status: 'stopped' } : { status: 'error', error: 'Lookup failed or timed out' }
  } finally {
    clearTimeout(timer)
    signal.removeEventListener('abort', abort)
  }
}

const LABEL = { checking: 'Checking', registered: 'Registered', 'not-found': 'Not registered', 'no-date': 'No date in record', error: 'Error', stopped: 'Stopped' }

export default function DomainAgeChecker() {
  const [input, setInput] = useState('google.com\nvefogix.com\nwikipedia.org')
  const [rows, setRows] = useState([])
  const [running, setRunning] = useState(false)
  const [fail, setFail] = useState('')
  const stopRef = useRef(null)
  const domains = parseDomains(input)

  const run = async () => {
    const list = domains.slice(0, MAX_DOMAINS)
    if (!list.length) return
    setFail('')
    setRows(list.map((domain) => ({ domain, status: 'checking' })))
    setRunning(true)
    const controller = new AbortController()
    stopRef.current = controller
    let bootstrap
    try {
      bootstrap = await (await fetch(BOOTSTRAP_URL, { signal: controller.signal })).json()
    } catch {
      setFail('Could not load the IANA RDAP list. Check your connection and try again.')
      setRows([])
      setRunning(false)
      return
    }
    let next = 0
    const worker = async () => {
      while (next < list.length && !controller.signal.aborted) {
        const domain = list[next++]
        const r = await lookup(domain, bootstrap, controller.signal)
        setRows((rs) => rs.map((x) => (x.domain === domain ? { domain, ...r } : x)))
      }
    }
    await Promise.all(Array.from({ length: CONCURRENCY }, worker))
    setRows((rs) => rs.map((x) => (x.status === 'checking' ? { ...x, status: 'stopped' } : x)))
    setRunning(false)
  }

  const exportCsv = () => {
    const head = 'domain,status,created,age,registrar,expires'
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
    const body = rows.map((r) => [r.domain, LABEL[r.status], r.created, r.age, r.registrar, r.expires].map(esc).join(','))
    const url = URL.createObjectURL(new Blob([[head, ...body].join('\n')], { type: 'text/csv' }))
    Object.assign(document.createElement('a'), { href: url, download: 'domain-age.csv' }).click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[360px_1fr]">
      <div className="rounded-3xl border border-line bg-surface p-5 md:p-6">
        <div className="flex items-center justify-between">
          <label htmlFor="age-input" className="text-sm font-medium text-fg">Domains</label>
          <Meta>{domains.length} / {MAX_DOMAINS}</Meta>
        </div>
        <textarea
          id="age-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={8}
          spellCheck={false}
          className="mt-3 w-full resize-y rounded-xl border border-line-strong bg-bg p-4 font-mono text-sm text-fg focus:border-accent-ink focus:outline-none"
        />
        <div className="mt-4 flex gap-2">
          {!running
            ? <Button onClick={run} disabled={!domains.length}><PlayIcon size={16} weight="fill" /> Check age</Button>
            : <Button variant="ghost" onClick={() => stopRef.current?.abort()}><StopIcon size={16} weight="fill" /> Stop</Button>}
          {rows.length > 0 && !running && <Button variant="quiet" onClick={exportCsv}><FileCsvIcon size={16} /> CSV</Button>}
        </div>
        {fail && <p className="mt-3 text-sm text-red-600 dark:text-red-400">{fail}</p>}
      </div>

      <div className="overflow-hidden rounded-3xl border border-line bg-surface">
        {rows.length === 0 ? (
          <p className="grid min-h-[260px] place-items-center p-6 text-center text-sm text-muted">Results appear here: creation date, age, registrar and expiry for each domain.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="border-b border-line font-mono text-xs text-muted">
                <tr>{['Domain', 'Status', 'Created', 'Age', 'Registrar', 'Expires'].map((h) => <th key={h} className="px-5 py-3 font-normal">{h}</th>)}</tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.domain} className="border-b border-line last:border-0">
                    <td className="px-5 py-3 font-medium text-fg">{r.domain}</td>
                    <td className="px-5 py-3">
                      <span className={cx('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs', r.status === 'registered' ? 'bg-accent/20 text-accent-ink' : r.status === 'error' ? 'bg-red-500/10 text-red-600 dark:text-red-400' : 'bg-surface-2 text-muted')} title={r.error || ''}>
                        {r.status === 'checking' && <CircleNotchIcon size={12} className="animate-spin" />} {LABEL[r.status]}
                      </span>
                    </td>
                    <td className="px-5 py-3 font-mono text-xs text-fg/85">{r.created || '-'}</td>
                    <td className="px-5 py-3 text-fg/85">{r.age || '-'}</td>
                    <td className="max-w-[200px] truncate px-5 py-3 text-fg/85">{r.registrar || '-'}</td>
                    <td className="px-5 py-3 font-mono text-xs text-fg/85">{r.expires || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
