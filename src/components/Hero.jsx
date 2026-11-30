import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRightIcon, PlayIcon } from '@phosphor-icons/react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { PROFILE } from '../data/profile'
import portrait960 from '../assets/portrait-960.webp'
import portrait560 from '../assets/portrait-560.webp'
import { Container, EASE } from './ui'

const words = PROFILE.headline.split(' ')
const HIGHLIGHT = new Set(['automation', 'AI'])

export default function Hero() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // The portrait drifts slower than the page while the hero scrolls away: a little depth.
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80])

  const rise = (i) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay: 0.1 + i * 0.08, ease: EASE },
  })

  return (
    <section id="top" ref={ref} className="relative flex min-h-[100dvh] items-center pb-16 pt-28 md:pt-24">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <motion.p {...rise(0)} className="font-mono text-sm text-muted">
            {PROFILE.name} <span className="text-accent-ink">/</span> {PROFILE.role}
          </motion.p>

          <h1 className="mt-6 text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.045em] text-fg sm:text-6xl lg:text-[4.4rem]">
            {words.map((w, i) => (
              <motion.span
                key={i}
                className="inline-block pr-[0.22em]"
                initial={reduce ? false : { opacity: 0, y: '0.5em', filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.05, ease: EASE }}
              >
                {HIGHLIGHT.has(w) ? <span className="text-accent-ink">{w}</span> : w}
              </motion.span>
            ))}
          </h1>

          <motion.p {...rise(4)} className="mt-6 max-w-[46ch] text-lg leading-relaxed text-muted md:text-xl">
            {PROFILE.intro}
          </motion.p>

          <motion.div {...rise(5)} className="mt-9 flex flex-wrap items-center gap-3">
            <Link to="/projects" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-5 py-3 text-sm font-medium text-on-accent transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98]">
              View projects <ArrowRightIcon size={16} weight="bold" />
            </Link>
            <Link to="/live-tools" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-line-strong px-5 py-3 text-sm font-medium text-fg transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-surface active:scale-[0.98]">
              <PlayIcon size={15} weight="fill" /> Try a live tool
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-[400px] lg:col-span-5 lg:max-w-none"
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
        >
          <motion.div style={{ y }} className="relative">
            <div aria-hidden className="absolute -inset-3 rounded-[2rem] border border-line" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-surface-2 shadow-card">
              <img
                src={portrait960}
                srcSet={`${portrait560} 560w, ${portrait960} 960w`}
                sizes="(min-width: 1024px) 40vw, 90vw"
                width="960"
                height="1200"
                alt="Portrait of Anil Kumar"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
