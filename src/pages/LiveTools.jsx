import { useState } from 'react'
import { motion } from 'motion/react'
import { AddressBookIcon, CalendarDotsIcon, FunnelIcon, ShieldCheckIcon } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { Container, cx, Reveal } from '../components/ui'
import ContactFinder from '../tools/ContactFinder'
import DomainAgeChecker from '../tools/DomainAgeChecker'
import DomainDistiller from '../tools/DomainDistiller'
import { usePageMeta } from '../lib/meta'

const TOOLS = [
  {
    id: 'contact-finder', name: 'Contact Details Finder', icon: AddressBookIcon, Comp: ContactFinder, project: 'contact-details-finder',
    about: 'Scans a website for emails, phone numbers, WhatsApp, social profiles, its contact page and address. Each domain is scanned on the server by the same engine as the Chrome extension: it reads the homepage, likely contact pages and the sitemap, validates phone numbers with libphonenumber and checks each email domain for a mail server.',
    safety: 'Server-side fetching is SSRF-safe: only public http(s) addresses on ports 80 and 443, checked again on every redirect, with size and time limits.',
  },
  {
    id: 'domain-age', name: 'Domain Age Checker', icon: CalendarDotsIcon, Comp: DomainAgeChecker, project: 'domain-age-checker',
    about: "Creation date, age, registrar and expiry for up to 20 domains, from public RDAP records. Your browser asks each domain's registry directly, using the list IANA publishes.",
  },
  {
    id: 'distiller', name: 'Domain Distiller', icon: FunnelIcon, Comp: DomainDistiller, project: 'domain-distiller',
    about: 'Paste messy log lines and get a clean, de-duplicated list of domains. Same rule as the tool in Vefogix Studio; nothing leaves your browser.',
  },
]

export default function LiveTools() {
  usePageMeta({
    title: 'Live tools',
    description: 'Try Anil Kumar\'s tools live: Contact Details Finder scans any website for emails, phones, WhatsApp and social profiles; plus Domain Age Checker and Domain Distiller.',
    path: '/live-tools',
  })
  const initial = TOOLS.some((t) => `#${t.id}` === window.location.hash) ? window.location.hash.slice(1) : TOOLS[0].id
  const [active, setActive] = useState(initial)
  const tool = TOOLS.find((t) => t.id === active)

  const select = (id) => {
    setActive(id)
    window.history.replaceState(null, '', `#${id}`)
  }

  return (
    <>
      <PageHeader
        title="Live tools"
        intro="Real tools from my projects, running on this site. Not screenshots: put in your own domains and see the results."
        crumbs={[{ label: 'Live tools' }]}
      />
      <Container className="pb-24">
        <div role="tablist" aria-label="Choose a tool" className="grid gap-3 md:grid-cols-3">
          {TOOLS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={active === t.id}
              aria-controls={`panel-${t.id}`}
              onClick={() => select(t.id)}
              className={cx('relative flex items-center gap-4 rounded-3xl border p-5 text-left transition-colors', active === t.id ? 'border-transparent' : 'border-line hover:border-line-strong')}
            >
              {active === t.id && <motion.span layoutId="tool-tab" className="absolute inset-0 -z-10 rounded-3xl bg-surface shadow-card ring-1 ring-accent-ink/50" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
              <span className={cx('grid size-11 shrink-0 place-items-center rounded-2xl', active === t.id ? 'bg-accent text-on-accent' : 'bg-surface-2 text-fg')}>
                <t.icon size={22} />
              </span>
              <span>
                <span className="block font-semibold">{t.name}</span>
                <span className="text-xs text-muted">{t.id === 'contact-finder' ? 'Runs on the server' : 'Runs in your browser'}</span>
              </span>
            </button>
          ))}
        </div>

        <section id={`panel-${tool.id}`} role="tabpanel" aria-label={tool.name} className="mt-10">
          <Reveal key={tool.id} className="mb-8 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{tool.name}</h2>
              <p className="mt-4 max-w-[70ch] leading-relaxed text-muted">{tool.about}</p>
            </div>
            <div className="flex flex-col justify-end gap-3 lg:col-span-4 lg:items-end">
              {tool.safety && (
                <p className="flex gap-2 rounded-2xl border border-line bg-surface p-4 text-xs leading-relaxed text-muted">
                  <ShieldCheckIcon size={18} className="shrink-0 text-accent-ink" /> {tool.safety}
                </p>
              )}
              <Link to={`/projects/${tool.project}`} className="text-sm text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent-ink">About this project</Link>
            </div>
          </Reveal>
          {/* All tools stay mounted, so switching tabs keeps each one's input and results. */}
          {TOOLS.map((t) => (
            <div key={t.id} hidden={t.id !== active}>
              <t.Comp />
            </div>
          ))}
        </section>
      </Container>
    </>
  )
}
