import { Link } from 'react-router-dom'
import { CaretRightIcon } from '@phosphor-icons/react'
import { Container, Reveal } from './ui'

// Top of every inner page: breadcrumb, big title, one-paragraph intro, optional actions.
export default function PageHeader({ title, intro, crumbs = [], children }) {
  return (
    <header className="relative overflow-hidden pb-14 pt-32 md:pb-20 md:pt-40">
      <div aria-hidden className="dots pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-60 [mask-image:linear-gradient(to_bottom,#000,transparent)]" />
      <Container className="relative">
        <Reveal>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-muted">
            <Link to="/" className="hover:text-fg">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-1.5">
                <CaretRightIcon size={11} />
                {c.to ? <Link to={c.to} className="hover:text-fg">{c.label}</Link> : <span className="text-fg">{c.label}</span>}
              </span>
            ))}
          </nav>
          <h1 className="mt-6 max-w-[20ch] text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-7xl">{title}</h1>
          {intro && <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted md:text-xl">{intro}</p>}
          {children && <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div>}
        </Reveal>
      </Container>
    </header>
  )
}
