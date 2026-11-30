import { Link, useParams } from 'react-router-dom'
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, CheckIcon, GithubLogoIcon, PlayIcon } from '@phosphor-icons/react'
import PageHeader from '../components/PageHeader'
import ProjectCard, { projectImage } from '../components/ProjectCard'
import { FlagshipVisual } from '../components/Visuals'
import { Chip, Container, cx, Meta, Reveal } from '../components/ui'
import { ALL_PROJECTS, findProject, WEB_GROUPS } from '../data/projects'
import { COMPANY } from '../data/profile'
import { usePageMeta } from '../lib/meta'
import { projectIcon } from '../lib/icons'
import NotFound from './NotFound'

function Stats({ stats }) {
  return (
    <dl className={cx('grid gap-px overflow-hidden rounded-3xl border border-line bg-line', stats.length === 3 ? 'grid-cols-3' : 'grid-cols-2')}>
      {stats.map((s) => (
        <div key={s.label} className="bg-surface p-5 md:p-6">
          <dd className="font-mono text-4xl font-medium tracking-tight">{s.value}</dd>
          <dt className="mt-1 text-sm text-muted">{s.label}</dt>
        </div>
      ))}
    </dl>
  )
}

function Sections({ sections }) {
  return (
    <div className="space-y-16">
      {sections.map((s) => (
        <section key={s.title} aria-label={s.title}>
          <Reveal className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{s.title}</h2>
            <Meta>{s.items.length} {s.items.length === 1 ? 'item' : 'items'}</Meta>
          </Reveal>
          {/* Column count that leaves no lonely card in the last row. */}
          <ul className={cx('mt-6 grid gap-4 sm:grid-cols-2', s.items.length % 3 === 0 ? 'lg:grid-cols-3' : s.items.length % 4 === 0 ? 'lg:grid-cols-4' : 'lg:grid-cols-3')}>
            {s.items.map((it, i) => (
              <Reveal as="li" key={it.name} delay={(i % 3) * 0.04} className="rounded-3xl border border-line bg-surface p-6">
                <h3 className="font-semibold tracking-tight">
                  {it.link ? <Link to={it.link} className="inline-flex items-center gap-1 hover:text-accent-ink">{it.name} <ArrowUpRightIcon size={14} /></Link> : it.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{it.body}</p>
              </Reveal>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

function Features({ features }) {
  return (
    <section aria-label="Features">
      <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Features</h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {features.map((f) => (
          <li key={f} className="flex gap-3 rounded-2xl border border-line bg-surface p-4 text-[15px] leading-relaxed">
            <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent text-on-accent"><CheckIcon size={13} weight="bold" /></span>
            {f}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const p = findProject(slug)
  usePageMeta({ title: p?.name || 'Project not found', description: p ? `${p.name}: ${p.summary}` : '', path: `/projects/${slug}` })
  if (!p) return <NotFound />

  const Icon = projectIcon(p.slug)
  const earlier = p.tags.includes('earlier')
  const flagship = p.tags.includes('flagship') && p.sections
  const parent = p.partOf ? findProject(p.partOf) : null
  const index = ALL_PROJECTS.indexOf(p)
  const prev = ALL_PROJECTS[(index - 1 + ALL_PROJECTS.length) % ALL_PROJECTS.length]
  const next = ALL_PROJECTS[(index + 1) % ALL_PROJECTS.length]
  const primary = earlier ? 'earlier' : p.version ? 'extension' : p.partOf ? 'web' : 'flagship'
  const related = ALL_PROJECTS.filter((x) => x !== p && x.tags.includes(primary)).slice(0, 3)

  return (
    <>
      <PageHeader title={p.name} intro={p.summary} crumbs={[{ label: 'Projects', to: '/projects' }, { label: p.name }]}>
        <span className="inline-flex items-center gap-2 rounded-full bg-surface-2 px-3 py-1.5 text-xs font-medium"><Icon size={14} weight="bold" /> {p.version ? `Chrome extension, v${p.version}` : p.kind}</span>
        {p.live && (
          <Link to={p.live} className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-on-accent"><PlayIcon size={14} weight="fill" /> Try it live</Link>
        )}
        {earlier && (
          <>
            <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-on-accent">Live demo <ArrowUpRightIcon size={14} /></a>
            <a href={p.code} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm font-medium"><GithubLogoIcon size={15} /> Code</a>
          </>
        )}
      </PageHeader>

      <Container className="space-y-16 pb-24">
        {!earlier && (
          <Reveal className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
            <span>
              Built at {COMPANY.name} for the{' '}
              <a href={COMPANY.vefogixUrl} target="_blank" rel="noopener noreferrer" className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent-ink">Vefogix</a>{' '}
              SEO and link-building team
            </span>
            {parent && (
              <span>Part of <Link to={`/projects/${parent.slug}`} className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent-ink">{parent.name}</Link></span>
            )}
          </Reveal>
        )}

        {earlier && (
          <Reveal className="overflow-hidden rounded-3xl border border-line bg-surface-2">
            <img src={projectImage(p.image)} alt={`Screenshot of ${p.name}`} width="960" height="540" className="w-full" />
          </Reveal>
        )}

        {flagship && (
          <div className="grid gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-7"><FlagshipVisual slug={p.slug} /></Reveal>
            <Reveal delay={0.06} className="flex flex-col justify-between gap-6 lg:col-span-5">
              {p.stats && <Stats stats={p.stats} />}
              <div>
                <Meta>Built with</Meta>
                <ul className="mt-3 flex flex-wrap gap-2">{p.stack.map((t) => <li key={t}><Chip>{t}</Chip></li>)}</ul>
              </div>
            </Reveal>
          </div>
        )}

        {p.slug === 'vefogix-studio-web' && (
          <div className="space-y-14">
            {WEB_GROUPS.map((g) => (
              <section key={g.name} aria-label={`${g.name} tools`}>
                <Reveal className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
                  <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{g.name} tools</h2>
                  <Meta>{g.tools.length} tools</Meta>
                </Reveal>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {g.tools.map((slug) => <ProjectCard key={slug} project={findProject(slug)} />)}
                </div>
              </section>
            ))}
          </div>
        )}

        {flagship && <Sections sections={p.sections} />}
        {p.features && <Features features={p.features} />}

        {!flagship && (
          <section aria-label="Built with">
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Built with</h2>
            <ul className="mt-5 flex flex-wrap gap-2">{p.stack.map((t) => <li key={t}><Chip className="px-4 py-2 text-sm">{t}</Chip></li>)}</ul>
          </section>
        )}

        {related.length > 0 && (
          <section aria-label="Related projects">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Related</h2>
              <Link to={`/projects?filter=${primary}`} className="text-sm text-muted hover:text-fg">See all</Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => <ProjectCard key={r.slug} project={r} />)}
            </div>
          </section>
        )}

        <nav aria-label="More projects" className="grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
          <Link to={`/projects/${prev.slug}`} className={cx('group rounded-3xl border border-line p-5 transition-colors hover:border-line-strong')}>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted"><ArrowLeftIcon size={12} /> Previous</span>
            <p className="mt-2 font-semibold">{prev.name}</p>
          </Link>
          <Link to={`/projects/${next.slug}`} className="group rounded-3xl border border-line p-5 text-right transition-colors hover:border-line-strong">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">Next <ArrowRightIcon size={12} /></span>
            <p className="mt-2 font-semibold">{next.name}</p>
          </Link>
        </nav>
      </Container>
    </>
  )
}
