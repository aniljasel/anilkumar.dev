import { useState } from 'react'
import {
  ArrowUpRightIcon, CheckIcon, CircleNotchIcon, CopyIcon, DownloadSimpleIcon, EnvelopeSimpleIcon, GithubLogoIcon,
  LinkedinLogoIcon, MapPinIcon, PaperPlaneRightIcon, PhoneIcon, WarningCircleIcon, WhatsappLogoIcon,
} from '@phosphor-icons/react'
import PageHeader from '../components/PageHeader'
import { Button, Container, cx, Reveal } from '../components/ui'
import { PROFILE } from '../data/profile'
import { usePageMeta } from '../lib/meta'

const CHANNELS = [
  { label: 'Phone', value: PROFILE.phone, href: PROFILE.phoneHref, icon: PhoneIcon },
  { label: 'WhatsApp', value: 'Message me', href: PROFILE.whatsapp, icon: WhatsappLogoIcon, external: true },
  { label: 'LinkedIn', value: 'in/-anil-kumar', href: PROFILE.links.linkedin, icon: LinkedinLogoIcon, external: true },
  { label: 'GitHub', value: 'aniljasel', href: PROFILE.links.github, icon: GithubLogoIcon, external: true },
]

const input = 'w-full rounded-xl border border-line-strong bg-bg px-4 py-3 text-[15px] text-fg placeholder:text-muted/80 transition-colors focus:border-accent-ink focus:outline-none'

function Field({ id, label, hint, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-fg">{label}</label>
      {children}
      {hint && <p className="text-xs text-muted">{hint}</p>}
    </div>
  )
}

export default function Contact() {
  usePageMeta({ title: 'Contact', description: 'Contact Anil Kumar: email, phone, WhatsApp, LinkedIn or the contact form.', path: '/contact' })
  const [status, setStatus] = useState('idle')
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch { /* clipboard blocked */ }
  }

  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      const res = await fetch(PROFILE.formspree, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <PageHeader title="Get in touch" intro="Open to automation, AI and full-stack roles. Send a message or reach me directly." crumbs={[{ label: 'Contact' }]} />
      <Container className="pb-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="rounded-3xl bg-fg p-7 text-bg md:p-8">
              <p className="font-mono text-xs opacity-60">Email</p>
              <a href={`mailto:${PROFILE.email}`} className="mt-3 block break-all text-xl font-semibold tracking-tight md:text-2xl">{PROFILE.email}</a>
              <div className="mt-6 flex flex-wrap gap-2">
                <button type="button" onClick={copyEmail} className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-on-accent">
                  {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />} {copied ? 'Copied' : 'Copy email'}
                </button>
                <a href={PROFILE.resume} download="Anil-Kumar-Resume.pdf" className="inline-flex items-center gap-1.5 rounded-full border border-bg/25 px-4 py-2 text-sm">
                  <DownloadSimpleIcon size={14} /> Resume
                </a>
              </div>
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {CHANNELS.map(({ label, value, href, icon: Icon, external }) => (
                <li key={label}>
                  <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="group flex h-full flex-col gap-3 rounded-3xl border border-line bg-surface p-5 transition-colors hover:border-line-strong">
                    <span className="flex items-center justify-between text-muted">
                      <Icon size={20} />
                      <ArrowUpRightIcon size={14} className="opacity-0 transition-opacity group-hover:opacity-100" />
                    </span>
                    <span>
                      <span className="block text-xs text-muted">{label}</span>
                      <span className="block text-sm font-medium text-fg">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted"><MapPinIcon size={16} /> {PROFILE.location}</p>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-7">
            <form onSubmit={submit} className="rounded-3xl border border-line bg-surface p-6 shadow-card md:p-9">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label="Your name"><input id="name" name="name" required autoComplete="name" className={input} /></Field>
                <Field id="email" label="Your email"><input id="email" name="email" type="email" required autoComplete="email" className={input} /></Field>
              </div>
              <div className="mt-5 grid gap-5">
                <Field id="subject" label="Subject"><input id="subject" name="subject" required className={input} /></Field>
                <Field id="message" label="Message" hint="A role, a project or a question about one of the tools.">
                  <textarea id="message" name="message" required rows={7} className={cx(input, 'resize-y')} />
                </Field>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Button type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? <CircleNotchIcon size={16} className="animate-spin" /> : <PaperPlaneRightIcon size={16} weight="bold" />}
                  {status === 'sending' ? 'Sending' : 'Send message'}
                </Button>
                <p role="status" aria-live="polite" className="text-sm">
                  {status === 'sent' && <span className="inline-flex items-center gap-1.5 text-accent-ink"><CheckIcon size={15} weight="bold" /> Thanks, your message was sent.</span>}
                  {status === 'error' && <span className="inline-flex items-center gap-1.5 text-red-600 dark:text-red-400"><WarningCircleIcon size={15} weight="bold" /> Could not send. Please email me directly.</span>}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </>
  )
}
