import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import ChatWidget from './components/ChatWidget'
import CommandPalette from './components/CommandPalette'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

// Inner pages load on demand, so the home page downloads only what it shows.
const About = lazy(() => import('./pages/About'))
const Projects = lazy(() => import('./pages/Projects'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const LiveTools = lazy(() => import('./pages/LiveTools'))
const Experience = lazy(() => import('./pages/Experience'))
const Skills = lazy(() => import('./pages/Skills'))
const Certificates = lazy(() => import('./pages/Certificates'))
const Contact = lazy(() => import('./pages/Contact'))

function PageLoading() {
  return (
    <div className="mx-auto min-h-[100dvh] w-full max-w-[1200px] px-5 pt-40 md:px-8" aria-busy="true" aria-label="Loading page">
      <div className="h-3 w-24 animate-pulse rounded-full bg-surface-2" />
      <div className="mt-6 h-14 w-2/3 animate-pulse rounded-2xl bg-surface-2" />
      <div className="mt-6 h-4 w-1/2 animate-pulse rounded-full bg-surface-2" />
    </div>
  )
}

// New page: start at the top. Same page with a #hash: let the page handle it.
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const openChat = useCallback(() => setChatOpen(true), [])

  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <span id="top" />
      <Nav onOpenPalette={() => setPaletteOpen(true)} />
      <main id="main">
        <Suspense fallback={<PageLoading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/project" element={<Navigate to="/projects" replace />} />
          <Route path="/live-tools" element={<LiveTools />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </main>
      <Footer />
      <ChatWidget open={chatOpen} setOpen={setChatOpen} />
      <CommandPalette open={paletteOpen} setOpen={setPaletteOpen} openChat={openChat} />
    </MotionConfig>
  )
}
