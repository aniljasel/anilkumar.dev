import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowSquareOutIcon, CheckIcon, CircleNotchIcon, CopyIcon, EnvelopeSimpleIcon, FacebookLogoIcon, FileCsvIcon,
  InstagramLogoIcon, LinkedinLogoIcon, MapPinIcon, PhoneIcon, PinterestLogoIcon, PlayIcon, StopIcon,
  TelegramLogoIcon, ThreadsLogoIcon, TiktokLogoIcon, WarningCircleIcon, WhatsappLogoIcon, XLogoIcon, YoutubeLogoIcon,
} from '@phosphor-icons/react'
import { Button, cx, Meta } from '../components/ui'

// Live demo of Contact Details Finder. Each domain is scanned on the server (api/contact-finder.js)
// by the extension's own engine; the browser cannot read other sites itself (CORS).
const MAX_DOMAINS = 5
const SAMPLES = ['vefogix.com', 'apexwebcube.com']

const SOCIALS = [
  ['facebook', 'Facebook', FacebookLogoIcon], ['instagram', 'Instagram', InstagramLogoIcon], ['linkedin', 'LinkedIn', LinkedinLogoIcon],
  ['twitter', 'X', XLogoIcon], ['youtube', 'YouTube', YoutubeLogoIcon], ['tiktok', 'TikTok', TiktokLogoIcon],
  ['telegram', 'Telegram', TelegramLogoIcon], ['pinterest', 'Pinterest', PinterestLogoIcon], ['threads', 'Threads', ThreadsLogoIcon],
]

function parseDomains(text) {
  const out = []
  for (const token of text.split(/[\s,;]+/)) {
    const d = token.trim().toLowerCase().replace(/^[a-z]+:\/\//, '').replace(/^www\./, '').split(/[/?#:]/)[0]
    if (d && /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(d) && !out.includes(d)) out.push(d)
  }
  return out
}

async function scan(domain, signal) {
  const res = await fetch('/api/contact-finder', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ domain }),
    signal,
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || `Scan failed (${res.status})`)
  return data
}

function csv(rows) {
  const cols = ['domain', 'status', 'emails', 'phones', 'whatsapp', 'contactPage', 'address', ...SOCIALS.map(([k]) => k)]
  const esc = (v) => `"${String(Array.isArray(v) ? v.join(' | ') : v ?? '').replace(/"/g, '""')}"`
  return [cols.join(','), ...rows.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\n')
}

function Copyable({ value, icon: Icon, href }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1400)
    } catch { /* clipboard blocked */ }
  }
  return (
    <li className="flex items-center gap-2 text-sm">
      <Icon size={15} className="shrink-0 text-muted" />
      {href ? <a href={href} className="truncate text-fg hover:text-accent-ink">{value}</a> : <span className="truncate text-fg">{value}</span>}
      <button type="button" onClick={copy} className="ml-auto shrink-0 rounded-full p-1 text-muted hover:bg-surface-2 hover:text-fg" aria-label={`Copy ${value}`}>
        {copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
      </button>
    </li>
  )
}

const STATUS_STYLE = {
  Found: 'bg-accent text-on-accent',
  'No contacts': 'bg-surface-2 text-fg',
  Unreachable: 'bg-red-500/15 text-red-600 dark:text-red-400',
}

function ResultCard({ row }) {
  const r = row.result
  const socials = r ? SOCIALS.filter(([k]) => r[k]) : []
  return (
    <motion.li layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-line bg-surface p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <a href={`https://${row.domain}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-lg font-semibold tracking-tight hover:text-accent-ink">
          {row.domain} <ArrowSquareOutIcon size={15} className="text-muted" />
        </a>
        {row.state === 'scanning' && <span className="inline-flex items-center gap-2 text-sm text-muted"><CircleNotchIcon size={15} className="animate-spin" /> Scanning the site</span>}
        {row.state === 'queued' && <Meta>Queued</Meta>}
        {row.state === 'error' && <span className="inline-flex items-center gap-1.5 text-sm text-red-600 dark:text-red-400"><WarningCircleIcon size={15} /> {row.error}</span>}
        {r && (
          <span className="flex items-center gap-3">
            <Meta>{r.pages} pages, {(r.ms / 1000).toFixed(1)} s</Meta>
            <span className={cx('rounded-full px-3 py-1 text-xs font-semibold', STATUS_STYLE[r.status] || 'bg-surface-2')}>{r.status}</span>
          </span>
        )}
      </div>

      {r && r.status !== 'Unreachable' && (
        <div className="mt-5 grid gap-6 md:grid-cols-3">
          <div>
            <p className="mb-2 text-xs font-semibold text-muted">Emails</p>
            {r.emails.length || r.emailsLow.length ? (
              <ul className="space-y-1.5">
                {r.emails.map((e) => <Copyable key={e} value={e} icon={EnvelopeSimpleIcon} href={`mailto:${e}`} />)}
                {r.emailsLow.map((e) => <Copyable key={e} value={e} icon={EnvelopeSimpleIcon} />)}
              </ul>
            ) : <p className="text-sm text-muted">None found</p>}
            {r.noMx?.length > 0 && <p className="mt-2 text-xs text-muted">No mail server: {r.noMx.join(', ')}</p>}
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold text-muted">Phones and WhatsApp</p>
            {r.phones.length || r.whatsapp.length || r.phonesLow.length ? (
              <ul className="space-y-1.5">
                {r.phones.map((p) => <Copyable key={`p${p}`} value={p} icon={PhoneIcon} href={`tel:${p.replace(/\s/g, '')}`} />)}
                {r.phonesLow.map((p) => <Copyable key={`l${p}`} value={p} icon={PhoneIcon} />)}
                {r.whatsapp.map((w) => <Copyable key={`w${w}`} value={w} icon={WhatsappLogoIcon} />)}
              </ul>
            ) : <p className="text-sm text-muted">None found</p>}
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold text-muted">Profiles and pages</p>
            {socials.length > 0 && (
              <ul className="mb-3 flex flex-wrap gap-1.5">
                {socials.map(([k, label, Icon]) => (
                  <li key={k}>
                    <a href={r[k]} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg">
                      <Icon size={16} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
            {r.contactPage && <a href={r.contactPage} target="_blank" rel="noopener noreferrer" className="block truncate text-sm text-fg hover:text-accent-ink">Contact page <ArrowSquareOutIcon size={12} className="inline" /></a>}
            {r.address && <p className="mt-2 flex gap-1.5 text-sm text-muted"><MapPinIcon size={15} className="mt-0.5 shrink-0" /> {r.address}</p>}
            {!socials.length && !r.contactPage && !r.address && <p className="text-sm text-muted">None found</p>}
          </div>
        </div>
      )}
      {r?.notes && <p className="mt-4 text-xs text-muted">{r.notes}</p>}
    </motion.li>
  )
}

export default function ContactFinder() {
  const [input, setInput] = useState('')
  const [rows, setRows] = useState([])
  const [running, setRunning] = useState(false)
  const [notice, setNotice] = useState('')
  const stopRef = useRef(null)

  const domains = parseDomains(input)
  const update = (domain, patch) => setRows((rs) => rs.map((r) => (r.domain === domain ? { ...r, ...patch } : r)))

  const run = async (list) => {
    const todo = list.slice(0, MAX_DOMAINS)
    if (!todo.length) return
    setNotice(list.length > MAX_DOMAINS ? `The demo scans up to ${MAX_DOMAINS} domains at a time; the first ${MAX_DOMAINS} were taken.` : '')
    setRows(todo.map((domain) => ({ domain, state: 'queued' })))
    setRunning(true)
    const controller = new AbortController()
    stopRef.current = controller
    for (const domain of todo) {
      if (controller.signal.aborted) break
      update(domain, { state: 'scanning' })
      try {
        const result = await scan(domain, controller.signal)
        update(domain, { state: 'done', result })
      } catch (e) {
        if (controller.signal.aborted) { update(domain, { state: 'error', error: 'Stopped' }); break }
        update(domain, { state: 'error', error: e.message || 'Scan failed' })
      }
    }
    setRows((rs) => rs.map((r) => (r.state === 'queued' ? { ...r, state: 'error', error: 'Stopped' } : r)))
    setRunning(false)
  }

  const exportCsv = () => {
    const done = rows.filter((r) => r.result).map((r) => r.result)
    if (!done.length) return
    const url = URL.createObjectURL(new Blob([csv(done)], { type: 'text/csv' }))
    Object.assign(document.createElement('a'), { href: url, download: 'contacts.csv' }).click()
    URL.revokeObjectURL(url)
  }

  return (
    <div>
      <form
        onSubmit={(e) => { e.preventDefault(); run(domains) }}
        className="rounded-3xl border border-line bg-surface p-5 shadow-card md:p-7"
      >
        <label htmlFor="cf-input" className="text-sm font-medium text-fg">Domains to scan</label>
        <p className="mt-1 text-xs text-muted">One per line or separated by commas. Up to {MAX_DOMAINS} per run in this demo.</p>
        <textarea
          id="cf-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={4}
          spellCheck={false}
          placeholder={'example.com\nanother-site.com'}
          className="mt-3 w-full resize-y rounded-xl border border-line-strong bg-bg p-4 font-mono text-sm text-fg placeholder:text-muted/80 focus:border-accent-ink focus:outline-none"
        />
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {!running ? (
            <Button type="submit" disabled={!domains.length}>
              <PlayIcon size={16} weight="fill" /> Find contacts
            </Button>
          ) : (
            <Button type="button" variant="ghost" onClick={() => stopRef.current?.abort()}>
              <StopIcon size={16} weight="fill" /> Stop
            </Button>
          )}
          <span className="mx-1 text-xs text-muted">Try:</span>
          {SAMPLES.map((s) => (
            <button key={s} type="button" disabled={running} onClick={() => { setInput(s); run([s]) }} className="rounded-full border border-line-strong px-3 py-1.5 font-mono text-xs text-fg hover:bg-surface-2 disabled:opacity-50">
              {s}
            </button>
          ))}
          {rows.some((r) => r.result) && !running && (
            <Button type="button" variant="quiet" onClick={exportCsv} className="ml-auto">
              <FileCsvIcon size={16} /> Export CSV
            </Button>
          )}
        </div>
        {notice && <p className="mt-3 text-xs text-muted">{notice}</p>}
      </form>

      <ul className="mt-5 space-y-4" aria-live="polite">
        <AnimatePresence>
          {rows.map((row) => <ResultCard key={row.domain} row={row} />)}
        </AnimatePresence>
      </ul>
    </div>
  )
}
