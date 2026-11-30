import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { CommandIcon, DownloadSimpleIcon, ListIcon, MoonIcon, SunIcon, XIcon } from '@phosphor-icons/react'
import { NAV, PROFILE } from '../data/profile'
import { useTheme } from '../lib/theme'
import { cx, EASE } from './ui'

export default function Nav({ onOpenPalette }) {
  const { theme, toggle } = useTheme()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24))

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div
        className={cx(
          'mx-auto mt-3 flex h-14 w-[calc(100%-1.5rem)] max-w-[1240px] items-center justify-between rounded-full px-3 pl-5 transition-[background-color,border-color,box-shadow] duration-500 md:mt-4 md:h-16',
          scrolled || open ? 'border border-line bg-surface/80 shadow-card backdrop-blur-xl' : 'border border-transparent',
        )}
      >
        <Link to="/" className="group flex items-center gap-2.5" aria-label="Anil Kumar, home">
          <span className="grid size-7 place-items-center rounded-lg bg-accent font-mono text-[11px] font-bold text-on-accent transition-transform duration-300 group-hover:rotate-[-8deg]">AK</span>
          <span className="text-[15px] font-semibold tracking-tight">{PROFILE.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) => cx('relative rounded-full px-3 py-2 text-sm transition-colors', isActive ? 'text-fg' : 'text-muted hover:text-fg')}
            >
              {({ isActive }) => (
                <>
                  {isActive && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-surface-2" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                  {n.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button type="button" onClick={onOpenPalette} className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-xs text-muted transition-colors hover:text-fg sm:flex" aria-label="Open quick actions">
            <CommandIcon size={14} />
            <kbd className="font-mono">{isMac ? 'K' : 'Ctrl K'}</kbd>
          </button>
          <button
            type="button"
            onClick={toggle}
            className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-fg"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <SunIcon size={18} /> : <MoonIcon size={18} />}
          </button>
          <a href={PROFILE.resume} download="Anil-Kumar-Resume.pdf" className="ml-1 hidden items-center gap-2 rounded-full bg-fg px-4 py-2.5 text-sm font-medium text-bg transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98] sm:inline-flex">
            <DownloadSimpleIcon size={16} /> Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full text-fg xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <XIcon size={20} /> : <ListIcon size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="mx-auto mt-2 grid w-[calc(100%-1.5rem)] max-w-[1240px] gap-1 rounded-3xl border border-line bg-surface/95 p-3 shadow-card backdrop-blur-xl sm:grid-cols-2 xl:hidden"
          >
            <NavLink to="/" end className={({ isActive }) => cx('rounded-2xl px-4 py-3 text-lg font-medium hover:bg-surface-2', isActive ? 'bg-surface-2 text-fg' : 'text-fg/85')}>Home</NavLink>
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => cx('rounded-2xl px-4 py-3 text-lg font-medium hover:bg-surface-2', isActive ? 'bg-surface-2 text-fg' : 'text-fg/85')}>
                {n.label}
              </NavLink>
            ))}
            <a href={PROFILE.resume} download="Anil-Kumar-Resume.pdf" className="mt-1 flex items-center justify-center gap-2 rounded-full bg-fg px-4 py-3 text-sm font-medium text-bg sm:col-span-2">
              <DownloadSimpleIcon size={16} /> Resume
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
