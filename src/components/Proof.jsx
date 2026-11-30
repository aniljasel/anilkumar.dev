import { animate, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { PROOF } from '../data/profile'
import { Container, Reveal } from './ui'

// Counts up once when visible. Writes to the DOM node directly (no React re-render per frame).
function Count({ to }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  useEffect(() => {
    if (!inView || !ref.current) return
    if (reduce) { ref.current.textContent = String(to); return }
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => { if (ref.current) ref.current.textContent = String(Math.round(v)) },
    })
    return () => controls.stop()
  }, [inView, reduce, to])
  return <span ref={ref}>{to}</span>
}

export default function Proof() {
  return (
    <section aria-label="Highlights" className="border-y border-line">
      <Container className="grid grid-cols-2 md:grid-cols-4">
        {PROOF.map((p, i) => (
          <Reveal
            key={p.label}
            delay={i * 0.06}
            className={
              'flex flex-col gap-2 py-8 md:py-10 ' +
              (i % 2 === 1 ? 'pl-5 md:pl-8 ' : 'pr-5 md:pr-8 ') +
              (i > 0 ? 'md:border-l md:border-line md:pl-8 ' : '') +
              (i % 2 === 1 ? 'border-l border-line ' : '') +
              (i > 1 ? 'border-t border-line md:border-t-0' : '')
            }
          >
            <span className="font-mono text-5xl font-medium tracking-tight text-fg md:text-6xl">
              <Count to={p.value} />
            </span>
            <span className="max-w-[22ch] text-sm leading-snug text-muted">{p.label}</span>
          </Reveal>
        ))}
      </Container>
    </section>
  )
}
