import { Link } from 'react-router-dom'
import { ArrowUpRightIcon, GithubLogoIcon } from '@phosphor-icons/react'
import { projectIcon } from '../lib/icons'
import BrandIcon from './BrandIcon'
import { cx } from './ui'

const images = import.meta.glob('../assets/projects/*.webp', { eager: true, import: 'default' })
export const projectImage = (name) => images[`../assets/projects/${name}.webp`]

const kindLabel = (p) => (p.version ? `Chrome extension, v${p.version}` : p.kind)

/** Card for one project. Earlier web apps show their screenshot; tools and extensions their icon. */
export default function ProjectCard({ project: p, className }) {
  const Icon = projectIcon(p.slug)
  const isEarlier = p.tags.includes('earlier')
  return (
    <article className={cx('group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-[border-color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-line-strong', className)}>
      {isEarlier && (
        <div className="aspect-[16/9] overflow-hidden bg-surface-2">
          <img src={projectImage(p.image)} alt={`Screenshot of ${p.name}`} loading="lazy" decoding="async" width="960" height="540" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        {!isEarlier && (
          <div className="flex items-start justify-between">
            <span className="grid size-11 place-items-center rounded-2xl bg-surface-2 text-fg transition-colors duration-500 group-hover:bg-accent group-hover:text-on-accent">
              <Icon size={22} />
            </span>
            {p.version && <BrandIcon name="Google Chrome" size={16} className="text-muted" />}
          </div>
        )}
        <p className={cx('font-mono text-xs text-muted', !isEarlier && 'mt-6')}>{kindLabel(p)}</p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight">
          <Link to={`/projects/${p.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {p.name}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.tagline}</p>
        <div className="relative z-10 mt-5 flex items-center justify-between gap-3">
          {isEarlier ? (
            <span className="flex gap-4 text-sm font-medium">
              <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-fg hover:text-accent-ink">Live <ArrowUpRightIcon size={14} /></a>
              <a href={p.code} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-fg"><GithubLogoIcon size={15} /> Code</a>
            </span>
          ) : (
            <span className="truncate font-mono text-[11px] text-muted">{p.stack.slice(0, 3).join(' / ')}</span>
          )}
          <ArrowUpRightIcon size={18} className="shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
        </div>
      </div>
    </article>
  )
}
