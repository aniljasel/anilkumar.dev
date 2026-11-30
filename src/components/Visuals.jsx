// Diagrams of how the flagship projects actually work (drawn from their code, not mock screenshots).
import { CloudIcon } from '@phosphor-icons/react'
import { FLAGSHIP, findProject, WEB_GROUPS } from '../data/projects'
import BrandIcon from './BrandIcon'
import { cx, Meta } from './ui'

function Node({ children, dashed, className }) {
  return (
    <div
      className={cx(
        'rounded-2xl border px-3 py-3 text-center text-[13px] font-medium leading-tight text-fg',
        dashed ? 'border-dashed border-line-strong bg-transparent' : 'border-line bg-surface',
        className,
      )}
    >
      {children}
    </div>
  )
}

/** Vefogix Studio: what Electron starts on the PC, and what lives in the cloud. */
export function StudioArchitecture({ compact }) {
  const { shell, local, cloud } = FLAGSHIP[0].architecture
  return (
    <figure className={cx('dots relative overflow-hidden rounded-3xl border border-line bg-surface-2/60', compact ? 'p-4 md:p-6' : 'p-5 md:p-8')}>
      <figcaption className="mb-5 flex items-center justify-between gap-3">
        <Meta>How Vefogix Studio runs on a Windows PC</Meta>
        <Meta className="hidden sm:inline">auto-restart on crash</Meta>
      </figcaption>
      <div className="mx-auto flex max-w-[280px] items-center justify-center gap-2 rounded-2xl bg-fg px-4 py-3 text-sm font-semibold text-bg">
        <BrandIcon name="Electron" size={16} /> {shell}
      </div>
      <div className="grid grid-cols-2 gap-x-3 md:grid-cols-4">
        {local.map((n, i) => (
          <div key={n} className="flex flex-col items-center">
            <span aria-hidden className="flow block h-8 w-px bg-line-strong" style={{ '--delay': `${i * 0.35}s` }} />
            <Node className="w-full">{n}</Node>
            {i < 2 && <span aria-hidden className="h-3 md:hidden" />}
          </div>
        ))}
      </div>
      <div className="my-5 flex items-center gap-3">
        <span className="h-px flex-1 border-t border-dashed border-line-strong" />
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted"><CloudIcon size={14} /> cloud</span>
        <span className="h-px flex-1 border-t border-dashed border-line-strong" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        {cloud.map((n) => <Node key={n} dashed>{n}</Node>)}
      </div>
    </figure>
  )
}

/** Vex AI: the path every tool call takes, from the model to a result. */
export function VexPipeline() {
  const steps = ['Model asks for a tool', 'Tool registry', 'Permission policy', 'Team access check', 'Zod schema validation', 'User confirmation', 'Sanitized result']
  return (
    <figure className="relative overflow-hidden rounded-3xl border border-line bg-surface p-5 md:p-8">
      <figcaption className="mb-5 flex items-center justify-between">
        <Meta>Every Vex AI tool call</Meta>
        <span className="inline-flex items-center gap-2 text-xs text-muted">
          <BrandIcon name="Claude" size={14} /> Claude <span className="text-line-strong">/</span> OpenAI
        </span>
      </figcaption>
      <ol className="relative space-y-2.5">
        <span aria-hidden className="flow absolute bottom-4 left-[15px] top-4 w-px bg-line-strong" />
        {steps.map((s, i) => (
          <li key={s} className="relative flex items-center gap-3">
            <span className={cx('relative z-10 grid size-[31px] shrink-0 place-items-center rounded-full border font-mono text-xs', i === steps.length - 1 ? 'border-transparent bg-accent text-on-accent' : 'border-line-strong bg-surface text-muted')}>
              {i + 1}
            </span>
            <span className={cx('flex-1 rounded-xl border px-3.5 py-2.5 text-sm', i === steps.length - 1 ? 'border-accent-ink/40 bg-accent/10 text-fg' : 'border-line bg-bg text-fg')}>{s}</span>
          </li>
        ))}
      </ol>
    </figure>
  )
}

/** Vefogix Studio Web: the 17 tools by category. */
export function WebToolCloud() {
  return (
    <figure className="relative overflow-hidden rounded-3xl border border-line bg-surface p-5 md:p-8">
      <figcaption className="mb-5"><Meta>17 tools on Vefogix Studio Web</Meta></figcaption>
      <div className="space-y-5">
        {WEB_GROUPS.map((g) => (
          <div key={g.name}>
            <p className="mb-2 text-xs font-semibold text-fg">{g.name}</p>
            <ul className="flex flex-wrap gap-1.5">
              {g.tools.map((slug) => (
                <li key={slug} className="rounded-full border border-line bg-bg px-2.5 py-1 text-xs text-fg/85">
                  {findProject(slug)?.name.replace(/ \((web)\)$/, '') || slug}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </figure>
  )
}

export function FlagshipVisual({ slug, compact }) {
  if (slug === 'vefogix-studio') return <StudioArchitecture compact={compact} />
  if (slug === 'vex-ai') return <VexPipeline />
  if (slug === 'vefogix-studio-web') return <WebToolCloud />
  return null
}
