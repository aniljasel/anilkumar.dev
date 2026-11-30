import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { ArrowUpRightIcon, TrendUpIcon } from '@phosphor-icons/react'
import PageHeader from '../components/PageHeader'
import { Container, Reveal } from '../components/ui'
import { COMPANY, EXPERIENCE } from '../data/profile'
import { findProject } from '../data/projects'
import { usePageMeta } from '../lib/meta'
import { projectIcon } from '../lib/icons'

export default function Experience() {
  usePageMeta({ title: 'Experience', description: 'Experience of Anil Kumar: Automation Specialist and Digital Marketing Executive at Apex Web Cube, and MERN trainee and team leader at AU Ignite.', path: '/experience' })
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const scaleY = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0, 1])

  return (
    <>
      <PageHeader title="Experience" intro="From SEO execution to building the team's automation, in one company, in one year." crumbs={[{ label: 'Experience' }]} />
      <Container className="pb-24">
        <Reveal className="mb-16 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl bg-accent p-7 text-on-accent">
            <TrendUpIcon size={28} />
            <p className="mt-8 text-2xl font-semibold tracking-tight">Promoted in 4 months</p>
            <p className="mt-1 text-sm opacity-75">Digital Marketing Executive to Automation Specialist</p>
          </div>
          <div className="rounded-3xl border border-line bg-surface p-7 md:col-span-2">
            <p className="font-mono text-xs text-muted">About the company</p>
            <p className="mt-4 text-lg leading-relaxed text-fg/85">
              {COMPANY.name}, {COMPANY.city}, runs{' '}
              <a href={COMPANY.vefogixUrl} target="_blank" rel="noopener noreferrer" className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent-ink">{COMPANY.vefogix}</a>, its US-registered guest-post and link-building marketplace. My tools are built for its SEO and link-building team.
            </p>
          </div>
        </Reveal>

        <ol ref={ref} className="relative">
          <span aria-hidden className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-line" />
          <motion.span aria-hidden style={{ scaleY }} className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-accent-ink" />
          {EXPERIENCE.map((job, i) => (
            <Reveal as="li" key={job.role} delay={i * 0.04} className="relative grid gap-8 pb-20 pl-10 last:pb-0 lg:grid-cols-12">
              <span aria-hidden className="absolute left-0 top-1.5 grid size-[15px] place-items-center rounded-full border border-line-strong bg-bg">
                <span className={'size-[7px] rounded-full ' + (i === 0 ? 'bg-accent-ink' : 'bg-line-strong')} />
              </span>
              <div className="lg:col-span-5">
                <p className="font-mono text-xs text-muted">{job.period}</p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight">{job.role}</h2>
                <p className="mt-1 text-muted">{job.org}, {job.place}</p>
              </div>
              <div className="lg:col-span-7">
                <ul className="space-y-3">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 leading-relaxed text-fg/85">
                      <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-line-strong" />
                      {p}
                    </li>
                  ))}
                </ul>
                {job.built && (
                  <div className="mt-6">
                    <p className="font-mono text-xs text-muted">Built here</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {job.built.map((slug) => {
                        const p = findProject(slug)
                        const Icon = projectIcon(slug)
                        return (
                          <li key={slug}>
                            <Link to={`/projects/${slug}`} className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-sm transition-colors hover:border-accent-ink">
                              <Icon size={15} /> {p.name} <ArrowUpRightIcon size={12} className="text-muted" />
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </>
  )
}
