import { Link } from 'react-router-dom'
import { ArrowRightIcon } from '@phosphor-icons/react'
import { Container } from '../components/ui'
import { NAV } from '../data/profile'
import { usePageMeta } from '../lib/meta'

export default function NotFound() {
  usePageMeta({ title: 'Page not found', description: 'This page does not exist.', path: window.location.pathname })
  return (
    <Container className="flex min-h-[80dvh] flex-col justify-center pb-16 pt-32">
      <p className="font-mono text-sm text-accent-ink">404</p>
      <h1 className="mt-4 max-w-[16ch] text-5xl font-semibold tracking-[-0.04em] md:text-7xl">This page does not exist.</h1>
      <p className="mt-6 max-w-[48ch] text-lg text-muted">The link may be old. These pages do:</p>
      <ul className="mt-8 flex flex-wrap gap-2">
        <li><Link to="/" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-on-accent">Home <ArrowRightIcon size={15} /></Link></li>
        {NAV.map((n) => <li key={n.to}><Link to={n.to} className="inline-flex rounded-full border border-line-strong px-5 py-3 text-sm hover:bg-surface">{n.label}</Link></li>)}
      </ul>
    </Container>
  )
}
