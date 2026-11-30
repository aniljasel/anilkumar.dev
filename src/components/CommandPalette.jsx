import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowRightIcon, CopyIcon, DownloadSimpleIcon, GithubLogoIcon, LinkedinLogoIcon, MagnifyingGlassIcon,
  MoonIcon, SparkleIcon, WhatsappLogoIcon,
} from '@phosphor-icons/react'
import { useNavigate } from 'react-router-dom'
import { NAV, PROFILE } from '../data/profile'
import { ALL_PROJECTS } from '../data/projects'
import { useTheme } from '../lib/theme'
import { projectIcon } from '../lib/icons'
import { cx, EASE } from './ui'

// Ctrl/Cmd + K quick actions: open a page or any project, copy the email, get the resume, ask the AI.
export default function CommandPalette({ open, setOpen, openChat }) {
  const { toggle } = useTheme()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const inputRef = useRef(null)

  const actions = useMemo(
    () => [
      { id: 'home', label: 'Go to Home', icon: ArrowRightIcon, run: () => navigate('/') },
      ...NAV.map((n) => ({ id: n.to, label: `Go to ${n.label}`, icon: ArrowRightIcon, run: () => navigate(n.to) })),
      { id: 'cf', label: 'Run Contact Details Finder live', icon: SparkleIcon, run: () => navigate('/live-tools') },
      { id: 'ask', label: 'Ask the AI about Anil', icon: SparkleIcon, run: openChat },
      ...ALL_PROJECTS.map((p) => ({ id: `p-${p.slug}`, label: `Project: ${p.name}`, icon: projectIcon(p.slug), run: () => navigate(`/projects/${p.slug}`) })),
      { id: 'email', label: `Copy email (${PROFILE.email})`, icon: CopyIcon, run: () => navigator.clipboard?.writeText(PROFILE.email).catch(() => {}) },
      { id: 'resume', label: 'Download resume (PDF)', icon: DownloadSimpleIcon, run: () => window.open(PROFILE.resume, '_blank', 'noopener') },
      { id: 'whatsapp', label: 'Message on WhatsApp', icon: WhatsappLogoIcon, run: () => window.open(PROFILE.whatsapp, '_blank', 'noopener') },
      { id: 'linkedin', label: 'Open LinkedIn', icon: LinkedinLogoIcon, run: () => window.open(PROFILE.links.linkedin, '_blank', 'noopener') },
      { id: 'github', label: 'Open GitHub', icon: GithubLogoIcon, run: () => window.open(PROFILE.links.github, '_blank', 'noopener') },
      { id: 'theme', label: 'Switch light / dark theme', icon: MoonIcon, run: toggle },
    ],
    [openChat, toggle, navigate],
  )

  const results = actions.filter((a) => a.label.toLowerCase().includes(query.trim().toLowerCase()))

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setOpen])

  useEffect(() => {
    if (open) {
      setQuery('')
      setIndex(0)
      setTimeout(() => inputRef.current?.focus(), 30)
    }
  }, [open])

  const choose = (a) => {
    setOpen(false)
    setTimeout(a.run, 60)
  }

  const onKeyDown = (e) => {
    if (e.key === 'Escape') setOpen(false)
    else if (e.key === 'ArrowDown') { e.preventDefault(); setIndex((i) => Math.min(i + 1, results.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setIndex((i) => Math.max(i - 1, 0)) }
    else if (e.key === 'Enter' && results[index]) choose(results[index])
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-black/50 px-4 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick actions"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="w-full max-w-lg overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_40px_100px_-20px_rgb(0_0_0/0.6)]"
          >
            <div className="flex items-center gap-3 border-b border-line px-5">
              <MagnifyingGlassIcon size={18} className="text-muted" />
              <input
                ref={inputRef}
                autoFocus
                value={query}
                onChange={(e) => { setQuery(e.target.value); setIndex(0) }}
                onKeyDown={onKeyDown}
                placeholder="Search actions"
                aria-label="Search actions"
                className="h-14 flex-1 bg-transparent text-[15px] text-fg placeholder:text-muted focus:outline-none"
              />
              <kbd className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[11px] text-muted">Esc</kbd>
            </div>
            <ul className="max-h-[50vh] overflow-y-auto p-2" role="listbox" aria-label="Actions">
              {results.length === 0 && <li className="px-4 py-6 text-center text-sm text-muted">No matching action</li>}
              {results.map((a, i) => (
                <li key={a.id} role="option" aria-selected={i === index}>
                  <button
                    type="button"
                    onMouseEnter={() => setIndex(i)}
                    onClick={() => choose(a)}
                    className={cx('flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm', i === index ? 'bg-surface-2 text-fg' : 'text-muted')}
                  >
                    <a.icon size={16} />
                    {a.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
