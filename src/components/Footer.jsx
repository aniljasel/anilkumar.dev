import { Link } from 'react-router-dom'
import {
  ArrowUpIcon, ArrowUpRightIcon, CodepenLogoIcon, DownloadSimpleIcon, EnvelopeSimpleIcon, GithubLogoIcon,
  LinkedinLogoIcon, MapPinIcon, MediumLogoIcon, PhoneIcon, WhatsappLogoIcon,
} from '@phosphor-icons/react'
import { NAV, PROFILE } from '../data/profile'
import { FLAGSHIP, EXTENSIONS } from '../data/projects'
import { Container } from './ui'

const SOCIAL = [
  { label: 'GitHub', href: PROFILE.links.github, icon: GithubLogoIcon },
  { label: 'LinkedIn', href: PROFILE.links.linkedin, icon: LinkedinLogoIcon },
  { label: 'WhatsApp', href: PROFILE.whatsapp, icon: WhatsappLogoIcon },
  { label: 'Medium', href: PROFILE.links.medium, icon: MediumLogoIcon },
  { label: 'CodePen', href: PROFILE.links.codepen, icon: CodepenLogoIcon },
]

const FEATURED = [...FLAGSHIP, ...EXTENSIONS.slice(0, 2)]

function Column({ title, children }) {
  return (
    <div>
      <p className="font-mono text-xs text-muted">{title}</p>
      <ul className="mt-4 space-y-2.5 text-[15px]">{children}</ul>
    </div>
  )
}

const linkCls = 'text-fg/80 transition-colors hover:text-fg'

export default function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden border-t border-line pb-28">
      {/* Call to action band */}
      <Container className="py-16 md:py-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-accent p-8 text-on-accent md:p-14">
          <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 size-72 rounded-full border-[40px] border-on-accent/5" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 right-40 size-56 rounded-full border-[30px] border-on-accent/5" />
          <p className="relative font-mono text-sm opacity-70">Open to automation, AI and full-stack roles</p>
          <h2 className="relative mt-4 max-w-[18ch] text-4xl font-semibold leading-[1.02] tracking-[-0.04em] md:text-6xl">
            Have work that should run by itself?
          </h2>
          <div className="relative mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-on-accent px-5 py-3 text-sm font-medium text-accent transition-transform hover:-translate-y-0.5">
              Get in touch <ArrowUpRightIcon size={16} />
            </Link>
            <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-2 rounded-full border border-on-accent/25 px-5 py-3 text-sm font-medium transition-colors hover:bg-on-accent/10">
              <EnvelopeSimpleIcon size={16} /> {PROFILE.email}
            </a>
            <a href={PROFILE.resume} download="Anil-Kumar-Resume.pdf" className="inline-flex items-center gap-2 rounded-full border border-on-accent/25 px-5 py-3 text-sm font-medium transition-colors hover:bg-on-accent/10">
              <DownloadSimpleIcon size={16} /> Resume
            </a>
          </div>
        </div>
      </Container>

      {/* Link columns */}
      <Container className="grid gap-12 border-t border-line pt-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-accent font-mono text-xs font-bold text-on-accent">AK</span>
            <span className="text-lg font-semibold tracking-tight">{PROFILE.name}</span>
          </Link>
          <p className="mt-4 max-w-[34ch] leading-relaxed text-muted">
            Automation Specialist at Apex Web Cube. I build desktop apps, web platforms, Chrome extensions and AI assistants for SEO teams.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {SOCIAL.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="grid size-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:bg-surface hover:text-fg">
                  <Icon size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <Column title="Pages">
            <li><Link to="/" className={linkCls}>Home</Link></li>
            {NAV.map((n) => <li key={n.to}><Link to={n.to} className={linkCls}>{n.label}</Link></li>)}
          </Column>
        </div>

        <div className="lg:col-span-3">
          <Column title="Projects">
            {FEATURED.map((p) => <li key={p.slug}><Link to={`/projects/${p.slug}`} className={linkCls}>{p.name}</Link></li>)}
            <li><Link to="/projects" className="inline-flex items-center gap-1 text-accent-ink hover:underline">All projects <ArrowUpRightIcon size={13} /></Link></li>
          </Column>
        </div>

        <div className="lg:col-span-3">
          <Column title="Contact">
            <li><a href={`mailto:${PROFILE.email}`} className={`${linkCls} inline-flex items-center gap-2 break-all`}><EnvelopeSimpleIcon size={16} className="shrink-0 text-muted" /> {PROFILE.email}</a></li>
            <li><a href={PROFILE.phoneHref} className={`${linkCls} inline-flex items-center gap-2`}><PhoneIcon size={16} className="text-muted" /> {PROFILE.phone}</a></li>
            <li><a href={PROFILE.whatsapp} target="_blank" rel="noopener noreferrer" className={`${linkCls} inline-flex items-center gap-2`}><WhatsappLogoIcon size={16} className="text-muted" /> WhatsApp</a></li>
            <li className="inline-flex items-center gap-2 text-fg/80"><MapPinIcon size={16} className="text-muted" /> {PROFILE.location}</li>
          </Column>
        </div>
      </Container>

      {/* Wordmark + bottom bar */}
      <Container className="mt-16">
        <p aria-hidden className="select-none whitespace-nowrap text-center text-[15vw] font-semibold leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_var(--line-strong)] xl:text-[11.5rem]">
          ANIL KUMAR
        </p>
        <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} {PROFILE.name}. Built with React, Tailwind CSS and Motion.</p>
          <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="inline-flex items-center gap-1.5 hover:text-fg">
            Back to top <ArrowUpIcon size={14} />
          </a>
        </div>
      </Container>
    </footer>
  )
}
