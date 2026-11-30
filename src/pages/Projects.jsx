import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import PageHeader from '../components/PageHeader'
import ProjectCard from '../components/ProjectCard'
import { FlagshipVisual } from '../components/Visuals'
import { Container, cx, EASE } from '../components/ui'
import { ALL_PROJECTS, CONTEXT, FILTERS, FLAGSHIP } from '../data/projects'
import { usePageMeta } from '../lib/meta'
import { Link } from 'react-router-dom'
import { ArrowRightIcon } from '@phosphor-icons/react'

export default function Projects() {
  usePageMeta({
    title: 'Projects',
    description: 'Every project by Anil Kumar: Vefogix Studio desktop suite, Vex AI, Vefogix Studio Web and its 14 web tools, 6 Chrome extensions, and earlier web apps.',
    path: '/projects',
  })
  const [params, setParams] = useSearchParams()
  const filter = FILTERS.some((f) => f.id === params.get('filter')) ? params.get('filter') : 'all'
  const counts = useMemo(() => Object.fromEntries(FILTERS.map((f) => [f.id, f.id === 'all' ? ALL_PROJECTS.length : ALL_PROJECTS.filter((p) => p.tags.includes(f.id)).length])), [])
  const list = filter === 'all' ? ALL_PROJECTS : ALL_PROJECTS.filter((p) => p.tags.includes(filter))

  return (
    <>
      <PageHeader
        title="Projects"
        intro={`${ALL_PROJECTS.length} projects: a desktop suite, an AI agent, a web platform with its tools, Chrome extensions, and the web apps I built before. ${CONTEXT}, except the earlier web apps.`}
        crumbs={[{ label: 'Projects' }]}
      />

      {filter === 'all' && (
        <Container className="mb-16 grid gap-4 lg:grid-cols-3">
          {FLAGSHIP.map((p) => (
            <Link key={p.slug} to={`/projects/${p.slug}`} className="group flex flex-col gap-5 rounded-3xl border border-line bg-surface p-4 transition-colors hover:border-line-strong">
              <div className="pointer-events-none max-h-[330px] overflow-hidden rounded-[1.25rem] [mask-image:linear-gradient(to_bottom,#000_70%,transparent)]">
                <FlagshipVisual slug={p.slug} compact />
              </div>
              <div className="px-2 pb-2">
                <p className="font-mono text-xs text-muted">{p.kind}</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight">{p.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink">Explore <ArrowRightIcon size={14} className="transition-transform group-hover:translate-x-0.5" /></span>
              </div>
            </Link>
          ))}
        </Container>
      )}

      <Container className="pb-24">
        <div role="tablist" aria-label="Filter projects" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setParams(f.id === 'all' ? {} : { filter: f.id }, { replace: true })}
              className={cx('relative shrink-0 rounded-full px-4 py-2 text-sm transition-colors', filter === f.id ? 'text-on-accent' : 'border border-line text-muted hover:text-fg')}
            >
              {filter === f.id && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
              {f.label} <span className="ml-1 font-mono text-xs opacity-70">{counts[f.id]}</span>
            </button>
          ))}
        </div>

        <motion.ul layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.li key={p.slug} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.35, ease: EASE }}>
                <ProjectCard project={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </Container>
    </>
  )
}
