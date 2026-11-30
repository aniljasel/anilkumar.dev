import { useMemo, useState } from 'react'
import { CheckIcon, CopyIcon, DownloadSimpleIcon, FunnelIcon, TrashIcon } from '@phosphor-icons/react'
import { Button, Meta } from '../components/ui'

// Same rule as Domain Distiller in Vefogix Studio: keep lines that are a bare domain,
// skip lines starting with "-", lower-case and de-duplicate. Runs fully in the browser.
function extractDomains(raw) {
  const domains = new Set()
  const re = /^([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/i
  for (const line of raw.split(/\r?\n/)) {
    const t = line.trim()
    if (!t || t.startsWith('-')) continue
    if (re.test(t)) domains.add(t.toLowerCase())
  }
  return [...domains]
}

const SAMPLE = `Report export 2026-11-02 09:41
- checked by crawler
techcrunch.com
TechCrunch.com
https://www.theverge.com/news
blog.hubspot.com
200 OK www.searchenginejournal.com
searchenginejournal.com
- skipped: duplicate
moz.com
not-a-domain
ahrefs.com
blog.hubspot.com`

export default function DomainDistiller() {
  const [input, setInput] = useState(SAMPLE)
  const [result, setResult] = useState(null)
  const [copied, setCopied] = useState(false)
  const lines = useMemo(() => input.split(/\r?\n/).filter((l) => l.trim()).length, [input])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(result.join('\n'))
      setCopied(true)
      setTimeout(() => setCopied(false), 1400)
    } catch { /* clipboard blocked */ }
  }
  const download = () => {
    const url = URL.createObjectURL(new Blob([result.join('\n')], { type: 'text/plain' }))
    Object.assign(document.createElement('a'), { href: url, download: 'domains.txt' }).click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="grid overflow-hidden rounded-3xl border border-line bg-surface lg:grid-cols-2">
      <div className="flex flex-col border-b border-line p-5 md:p-7 lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between">
          <label htmlFor="distiller-input" className="text-sm font-medium text-fg">Raw input</label>
          <Meta>{lines} lines</Meta>
        </div>
        <textarea
          id="distiller-input"
          value={input}
          onChange={(e) => { setInput(e.target.value); setResult(null) }}
          spellCheck={false}
          rows={12}
          className="mt-3 w-full flex-1 resize-none rounded-xl border border-line-strong bg-bg p-4 font-mono text-[13px] leading-relaxed text-fg focus:border-accent-ink focus:outline-none"
        />
        <div className="mt-4 flex flex-wrap gap-2">
          <Button onClick={() => setResult(extractDomains(input))} disabled={!input.trim()}><FunnelIcon size={16} weight="bold" /> Extract domains</Button>
          <Button variant="quiet" onClick={() => { setInput(''); setResult(null) }}><TrashIcon size={16} /> Clear</Button>
          <Button variant="quiet" onClick={() => { setInput(SAMPLE); setResult(null) }}>Load sample</Button>
        </div>
      </div>
      <div className="flex min-h-[300px] flex-col p-5 md:p-7" aria-live="polite">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-fg">Clean domains</p>
          {result && <Meta>{result.length} unique</Meta>}
        </div>
        <div className="mt-3 flex-1 rounded-xl border border-dashed border-line-strong p-4">
          {!result && <p className="grid h-full min-h-[180px] place-items-center text-center text-sm text-muted">Press Extract domains to run the rule.</p>}
          {result && result.length === 0 && <p className="grid h-full min-h-[180px] place-items-center text-center text-sm text-muted">No bare domains found. Put one per line, like example.com.</p>}
          {result && result.length > 0 && (
            <ul className="space-y-1.5 font-mono text-[13px]">
              {result.map((d) => <li key={d} className="flex items-center gap-2"><CheckIcon size={13} weight="bold" className="text-accent-ink" /> {d}</li>)}
            </ul>
          )}
        </div>
        <div className="mt-4 flex gap-2">
          <Button variant="ghost" onClick={copy} disabled={!result?.length}>{copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />} {copied ? 'Copied' : 'Copy'}</Button>
          <Button variant="ghost" onClick={download} disabled={!result?.length}><DownloadSimpleIcon size={16} /> Download .txt</Button>
        </div>
      </div>
    </div>
  )
}
