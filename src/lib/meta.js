import { useEffect } from 'react'

const SITE = 'https://anilkumar-dev.vercel.app'
const DEFAULT_TITLE = 'Anil Kumar | Automation Specialist building AI tools for SEO teams'

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

// Per-page <title>, description, canonical and Open Graph tags for this single-page app.
export function usePageMeta({ title, description, path }) {
  useEffect(() => {
    const full = title ? `${title} | Anil Kumar` : DEFAULT_TITLE
    document.title = full
    if (description) {
      setMeta('meta[name="description"]', 'content', description)
      setMeta('meta[property="og:description"]', 'content', description)
      setMeta('meta[name="twitter:description"]', 'content', description)
    }
    setMeta('meta[property="og:title"]', 'content', full)
    setMeta('meta[name="twitter:title"]', 'content', full)
    const url = `${SITE}${path || '/'}`
    setMeta('link[rel="canonical"]', 'href', url)
    setMeta('meta[property="og:url"]', 'content', url)
  }, [title, description, path])
}
