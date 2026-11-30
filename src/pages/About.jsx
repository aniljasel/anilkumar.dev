import { Link } from 'react-router-dom'
import { ArrowRightIcon, BrowserIcon, DesktopIcon, GraduationCapIcon, MagnifyingGlassIcon, RobotIcon, UsersThreeIcon } from '@phosphor-icons/react'
import PageHeader from '../components/PageHeader'
import { Container, Reveal } from '../components/ui'
import { COMPANY, EDUCATION, PROFILE } from '../data/profile'
import { usePageMeta } from '../lib/meta'
import portrait960 from '../assets/portrait-960.webp'
import portrait560 from '../assets/portrait-560.webp'

const WHAT = [
  { icon: DesktopIcon, title: 'Desktop automation', body: 'Windows apps with Electron and Python that run reports, crawls, checks and browser automation for the whole team.', to: '/projects/vefogix-studio' },
  { icon: RobotIcon, title: 'AI assistants and agents', body: 'Tool-calling assistants with permission checks and schema validation, on Claude, OpenAI and Gemini.', to: '/projects/vex-ai' },
  { icon: BrowserIcon, title: 'Chrome extensions', body: 'Manifest V3 extensions for work that has to happen inside a real browser tab: Gmail, Google search, Maps.', to: '/projects?filter=extension' },
  { icon: MagnifyingGlassIcon, title: 'SEO workflows', body: 'On-page, off-page and local SEO, from Search Console reports to link building and Business Profiles.', to: '/projects?filter=web' },
  { icon: UsersThreeIcon, title: 'Team tools', body: 'Roles, per-tool access, activity logs and remote control, so a tool can be rolled out to a whole team.', to: '/projects/vefogix-studio' },
]

const STORY = [
  { year: '2023', text: 'Started a Bachelor of Computer Applications at Poornima University, Jaipur.' },
  { year: '2024', text: 'Certified in Python and Problem Solving (HackerRank) and Networking Basics (Cisco).' },
  { year: '2025', text: 'Completed 12-week MERN training at AU Ignite as team leader of a 7-developer team.' },
  { year: '2026', text: 'Joined Apex Web Cube as Digital Marketing Executive, then promoted to Automation Specialist within four months. Completed the Google Cloud Career Launchpad Cloud Engineer track.' },
]

export default function About() {
  usePageMeta({ title: 'About', description: 'About Anil Kumar: Automation Specialist at Apex Web Cube, Jaipur, building automation and AI tools for SEO teams.', path: '/about' })
  return (
    <>
      <PageHeader title="About" crumbs={[{ label: 'About' }]} />
      <Container className="pb-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div aria-hidden className="absolute -inset-3 rounded-[2rem] border border-line" />
              <img src={portrait960} srcSet={`${portrait560} 560w, ${portrait960} 960w`} sizes="(min-width: 1024px) 38vw, 90vw" width="960" height="1200" alt="Portrait of Anil Kumar" className="relative aspect-[4/5] w-full rounded-3xl object-cover shadow-card" />
            </div>
          </Reveal>
          <Reveal delay={0.06} className="space-y-6 text-xl leading-relaxed text-fg/85 md:text-2xl md:leading-relaxed lg:col-span-7">
            <p>
              I'm {PROFILE.name}, an <span className="text-fg">Automation Specialist</span> at {COMPANY.name} in Jaipur. I build the tools an SEO team uses to get repetitive work off their plates.
            </p>
            <p className="text-lg text-muted md:text-xl">
              I joined as a Digital Marketing Executive working on on-page and off-page SEO, and was promoted within four months. Since then I have built Vefogix Studio (a 25-tool Windows desktop suite with the Vex AI assistant), Vefogix Studio Web (17 web tools) and six Chrome extensions for the{' '}
              <a href={COMPANY.vefogixUrl} target="_blank" rel="noopener noreferrer" className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent-ink">Vefogix</a> SEO and link-building team.
            </p>
            <p className="text-lg text-muted md:text-xl">
              My base is full-stack JavaScript (MERN, Next.js) and Python, and I design my own interfaces in Figma and Canva.
            </p>
            <div className="flex flex-wrap gap-3 pt-2 text-base">
              <Link to="/projects" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-on-accent">See projects <ArrowRightIcon size={15} /></Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm font-medium">Get in touch</Link>
            </div>
          </Reveal>
        </div>

        <section aria-labelledby="what-title" className="mt-28">
          <Reveal><h2 id="what-title" className="text-3xl font-semibold tracking-[-0.03em] md:text-5xl">What I build</h2></Reveal>
          <ul className="mt-10 grid gap-4 md:grid-cols-6">
            {WHAT.map((w, i) => (
              <Reveal as="li" key={w.title} delay={(i % 3) * 0.05} className={i < 2 ? 'md:col-span-3' : 'md:col-span-2'}>
                <Link to={w.to} className="group flex h-full flex-col rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-line-strong md:p-7">
                  <w.icon size={26} className="text-accent-ink" />
                  <h3 className="mt-8 text-lg font-semibold tracking-tight">{w.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{w.body}</p>
                </Link>
              </Reveal>
            ))}
          </ul>
        </section>

        <section aria-labelledby="story-title" className="mt-28 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 id="story-title" className="text-3xl font-semibold tracking-[-0.03em] md:text-5xl">Timeline</h2>
          </Reveal>
          <ol className="lg:col-span-8">
            {STORY.map((s, i) => (
              <Reveal as="li" key={s.year} delay={i * 0.04} className="grid grid-cols-[80px_1fr] gap-6 border-t border-line py-6">
                <span className="font-mono text-lg text-accent-ink">{s.year}</span>
                <p className="leading-relaxed text-fg/85">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </section>

        <section aria-labelledby="edu-title" className="mt-28">
          <Reveal className="flex items-center gap-3">
            <GraduationCapIcon size={28} className="text-accent-ink" />
            <h2 id="edu-title" className="text-3xl font-semibold tracking-[-0.03em] md:text-5xl">Education</h2>
          </Reveal>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {EDUCATION.map((e, i) => (
              <Reveal as="li" key={e.title} delay={i * 0.05} className={i === 0 ? 'rounded-3xl bg-fg p-7 text-bg' : 'rounded-3xl border border-line bg-surface p-7'}>
                <p className="font-mono text-xs opacity-70">{e.period}</p>
                <p className="mt-6 text-xl font-semibold tracking-tight">{e.title}</p>
                <p className="mt-1 text-sm opacity-70">{e.org}</p>
              </Reveal>
            ))}
          </ul>
        </section>
      </Container>
    </>
  )
}
