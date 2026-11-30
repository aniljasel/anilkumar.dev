import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import LogoMarquee from '../components/LogoMarquee'
import { Container, Reveal } from '../components/ui'
import { SKILLS } from '../data/profile'
import { usePageMeta } from '../lib/meta'

// Where each skill shows up in real work, so the list is backed by something.
const PROOF = {
  'Automation & AI': { text: 'Vex AI, 33 Python automations, 6 Chrome extensions', to: '/projects/vex-ai' },
  'Front-end': { text: 'Vefogix Studio Web, this site, earlier web apps', to: '/projects/vefogix-studio-web' },
  'Back-end': { text: 'Vefogix Studio: Electron, local Next.js server, Redis job queue', to: '/projects/vefogix-studio' },
  Databases: { text: 'Supabase with row-level security, MongoDB in MERN apps', to: '/projects?filter=earlier' },
  Cloud: { text: 'Google Cloud Career Launchpad, Cloud Engineer track', to: '/certificates' },
  SEO: { text: 'Search Console reports, link building, local SEO tools', to: '/projects?filter=web' },
  Practice: { text: '167 automated tests on the AI module', to: '/projects/vex-ai' },
}

export default function Skills() {
  usePageMeta({ title: 'Skills', description: 'Skills of Anil Kumar: automation and AI, front-end, back-end, databases, cloud and SEO.', path: '/skills' })
  return (
    <>
      <PageHeader title="Skills" intro="What I work with, grouped, and where each group shows up in my projects." crumbs={[{ label: 'Skills' }]} />
      <div className="overflow-hidden pb-6"><LogoMarquee /></div>
      <Container className="pb-24 pt-10">
        <div className="grid gap-4 md:grid-cols-2">
          {SKILLS.map((g, i) => (
            <Reveal key={g.group} delay={(i % 2) * 0.05} className={i === 0 ? 'md:col-span-2' : ''}>
              <section aria-label={g.group} className="flex h-full flex-col rounded-3xl border border-line bg-surface p-6 md:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h2 className="text-2xl font-semibold tracking-tight">{g.group}</h2>
                  <span className="font-mono text-xs text-muted">{g.items.length} skills</span>
                </div>
                <ul className="mt-5 flex flex-1 flex-wrap content-start gap-2">
                  {g.items.map((s) => <li key={s} className="rounded-full bg-surface-2 px-3.5 py-1.5 text-sm text-fg/90">{s}</li>)}
                </ul>
                {PROOF[g.group] && (
                  <Link to={PROOF[g.group].to} className="mt-6 border-t border-line pt-4 text-sm text-muted hover:text-fg">
                    Used in: <span className="text-fg underline decoration-line-strong underline-offset-4">{PROOF[g.group].text}</span>
                  </Link>
                )}
              </section>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  )
}
