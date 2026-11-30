import { useCallback, useEffect, useSyncExternalStore } from 'react'

// The theme lives on <html data-theme>, set before first paint by the inline script in index.html.
// Every component reads it from there, so a toggle anywhere updates all of them.
const read = () => (document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark')

function subscribe(onChange) {
  const mo = new MutationObserver(onChange)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => mo.disconnect()
}

function apply(next, save) {
  document.documentElement.setAttribute('data-theme', next)
  if (save) {
    try { localStorage.setItem('theme', next) } catch { /* storage blocked */ }
  }
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, read, () => 'dark')

  useEffect(() => {
    // Follow the system setting until the visitor picks a theme themselves.
    const mq = window.matchMedia('(prefers-color-scheme: light)')
    const onChange = (e) => {
      let saved = null
      try { saved = localStorage.getItem('theme') } catch { /* storage blocked */ }
      if (!saved) apply(e.matches ? 'light' : 'dark', false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const toggle = useCallback(() => apply(read() === 'dark' ? 'light' : 'dark', true), [])
  return { theme, toggle }
}
