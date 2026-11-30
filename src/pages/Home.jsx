import { Link } from 'react-router-dom'
import { ArrowRightIcon, ArrowUpRightIcon, PlayIcon, SealCheckIcon } from '@phosphor-icons/react'
import Hero from '../components/Hero'
import Proof from '../components/Proof'
import ProjectCard from '../components/ProjectCard'
import { FlagshipVisual } from '../components/Visuals'
import LogoMarquee from '../components/LogoMarquee'
import { Chip, cx, Meta, Reveal, Section, SectionTitle } from '../components/ui'
import { CONTEXT, EXTENSIONS, FLAGSHIP, WEB_TOOL_LIST } from '../data/projects'
import { CERTIFICATES, COMPANY, EXPERIENCE } from '../data/profile'
import { usePageMeta } from '../lib/meta'
import { projectIcon } from '../lib/icons'

function Flagship({ project: p, index }) {
  const Icon = projectIcon(p.slug)
  const flip = index % 2 === 1
  const highlights = p.sections.flatMap((s) => s.items).slice(0, 4)
  return (
    <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <Reveal className={cx('lg:col-span-6', flip && 'lg:order-2')}>
        <span className="inline-flex items-center gap-2 rounded-full bg-surface-2 px-3 py-1.5 text-xs font-medium">
          <Icon size={14} weight="bold" /> {p.kind}
        </span>
        <h3 className="mt-5 text-3xl font-semibold tracking-[-0.03em] md:text-5xl">{p.name}</h3>
        <p className="mt-2 text-muted">{p.tagline}</p>
        <p className="mt-5 max-w-[56ch] leading-relaxed text-fg/85">{p.summary}</p>
        <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {highlights.map((h) => (
            <li key={h.name} className="border-l-2 border-accent-ink/60 pl-3">
              <p className="text-sm font-semibold">{h.name}</p>
              <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted">{h.body}</p>
            </li>
          ))}
        </ul>
        {p.stats && (
          <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-4">
            {p.stats.slice(0, 3).map((s) => (
              <div key={s.label}>
                <dd className="font-mono text-3xl font-medium tracking-tight">{s.value}</dd>
                <dt className="text-xs text-muted">{s.label}</dt>
              </div>
            ))}
          </dl>
        )}
        <Link to={`/projects/${p.slug}`} className="mt-8 inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5">
          Explore {p.name} <ArrowRightIcon size={16} />
        </Link>
      </Reveal>
      <Reveal delay={0.08} className={cx('lg:col-span-6', flip && 'lg:order-1')}>
        <FlagshipVisual slug={p.slug} />
      </Reveal>
    </article>
  )
}

export default function Home() {
  usePageMeta({
    title: '',
    description: 'Anil Kumar builds automation and AI tools for SEO teams: Vefogix Studio (a 25-tool desktop suite with the Vex AI assistant), a 17-tool web platform and 6 Chrome extensions.',
    path: '/',
  })
  const gc = CERTIFICATES[0]
  const now = EXPERIENCE[0]

  return (
    <>
      <Hero />
      <Proof />

      <Section labelledBy="flagship-title">
        <Reveal>
          <SectionTitle id="flagship-title">Flagship projects</SectionTitle>
          <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-muted">
            {CONTEXT}. Here is what each one does and how it is built.
          </p>
        </Reveal>
        <div className="mt-20 space-y-28 md:space-y-36">
          {FLAGSHIP.map((p, i) => <Flagship key={p.slug} project={p} index={i} />)}
        </div>
      </Section>

      <Section labelledBy="live-title" className="bg-surface/40">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionTitle id="live-title">Try a real tool, right here</SectionTitle>
            <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-muted">
              Contact Details Finder scans any website for emails, phone numbers, WhatsApp, social profiles and its contact page. The same engine as the Chrome extension, running live on this site.
            </p>
            <Link to="/live-tools" className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-on-accent transition-transform hover:-translate-y-0.5">
              <PlayIcon size={15} weight="fill" /> Open Live tools
            </Link>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-3xl border border-line bg-surface p-6 shadow-card md:p-8">
              <div className="flex items-center justify-between">
                <p className="text-lg font-semibold">vefogix.com</p>
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-on-accent">Found</span>
              </div>
              <p className="mt-1 font-mono text-xs text-muted">Example result from a real scan: 6 pages read in about 3 seconds</p>
              <dl className="mt-6 grid gap-5 sm:grid-cols-3">
                {[['Email', '1 address'], ['Phone and WhatsApp', '1 number, WhatsApp too'], ['Profiles', '7 social profiles + contact page']].map(([k, v]) => (
                  <div key={k} className="rounded-2xl bg-surface-2 p-4">
                    <dt className="text-xs text-muted">{k}</dt>
                    <dd className="mt-1 font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-sm text-muted">Run it yourself on any domain, plus Domain Age Checker and Domain Distiller.</p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section labelledBy="ext-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionTitle id="ext-title">Chrome extensions</SectionTitle>
            <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-muted">Six Manifest V3 extensions for the work that has to happen inside a real browser tab.</p>
          </Reveal>
          <Link to="/projects?filter=extension" className="inline-flex items-center gap-1.5 text-sm font-medium text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent-ink">
            All extensions <ArrowUpRightIcon size={14} />
          </Link>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EXTENSIONS.map((e, i) => (
            <Reveal key={e.slug} delay={(i % 3) * 0.05}><ProjectCard project={e} /></Reveal>
          ))}
        </div>
      </Section>

      <Section labelledBy="web-title" className="pt-0 md:pt-0">
        <Reveal className="rounded-[2rem] border border-line bg-surface p-6 md:p-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 id="web-title" className="text-3xl font-semibold tracking-[-0.03em] md:text-4xl">{WEB_TOOL_LIST.length} more web tools</h2>
              <p className="mt-3 max-w-[52ch] text-muted">Every tool on Vefogix Studio Web has its own page with what it does and its features.</p>
            </div>
            <Link to="/projects?filter=web" className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm font-medium hover:bg-surface-2">
              Browse web tools <ArrowRightIcon size={15} />
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2">
            {WEB_TOOL_LIST.map((t) => {
              const Icon = projectIcon(t.slug)
              return (
                <li key={t.slug}>
                  <Link to={`/projects/${t.slug}`} className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-3.5 py-2 text-sm transition-colors hover:border-accent-ink hover:text-accent-ink">
                    <Icon size={15} /> {t.name}
                  </Link>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </Section>

      <Section labelledBy="now-title" className="pt-0 md:pt-0">
        <div className="grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="h-full rounded-3xl bg-fg p-7 text-bg md:p-10">
              <p className="font-mono text-xs opacity-60">{now.period}</p>
              <h2 id="now-title" className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{now.role}</h2>
              <p className="mt-1 opacity-70">{now.org}, {now.place}. Promoted from Digital Marketing Executive within four months.</p>
              <p className="mt-6 max-w-[52ch] leading-relaxed opacity-85">
                {COMPANY.name} also runs{' '}
                <a href={COMPANY.vefogixUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{COMPANY.vefogix}</a>, its US-registered guest-post and link-building marketplace. The tools on this site are built for that team.
              </p>
              <Link to="/experience" className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-on-accent">
                Full experience <ArrowRightIcon size={15} />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <Link to="/certificates" className="group flex h-full flex-col justify-between rounded-3xl border border-line bg-surface p-7 transition-colors hover:border-line-strong md:p-10">
              <SealCheckIcon size={32} className="text-accent-ink" />
              <div className="mt-10">
                <Meta>{gc.issuer}, {gc.date}</Meta>
                <p className="mt-2 text-2xl font-semibold tracking-tight">{gc.title}</p>
                <p className="mt-2 text-sm text-muted">{gc.courses.length} courses and labs, plus Terraform and Load Balancing skill badges.</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink">All certificates <ArrowUpRightIcon size={14} className="transition-transform group-hover:translate-x-0.5" /></span>
              </div>
            </Link>
          </Reveal>
        </div>
      </Section>

      <section aria-label="Tools I use" className="overflow-hidden pb-10">
        <LogoMarquee />
        <div className="mt-6 flex justify-center">
          <Link to="/skills" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
            <Chip>All skills</Chip>
          </Link>
        </div>
      </section>
    </>
  )
}
