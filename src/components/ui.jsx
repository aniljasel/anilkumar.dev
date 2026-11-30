import { motion, useReducedMotion } from 'motion/react'

export const EASE = [0.16, 1, 0.3, 1]

export function cx(...parts) {
  return parts.filter(Boolean).join(' ')
}

// Page column. Every section shares the same max width and gutters.
export function Container({ className, children }) {
  return <div className={cx('mx-auto w-full max-w-[1200px] px-5 md:px-8', className)}>{children}</div>
}

export function Section({ id, className, children, labelledBy }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cx('relative py-24 md:py-32', className)}>
      <Container>{children}</Container>
    </section>
  )
}

// Fade + rise as an element enters the viewport (once). Static under reduced motion.
export function Reveal({ as = 'div', delay = 0, y = 22, className, children, ...rest }) {
  const reduce = useReducedMotion()
  const Tag = motion[as] || motion.div
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export function SectionTitle({ id, children, className }) {
  return (
    <h2 id={id} className={cx('max-w-[18ch] text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-fg md:text-6xl', className)}>
      {children}
    </h2>
  )
}

const btnBase =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-sm font-medium transition-[transform,background-color,border-color,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60'

export function ButtonLink({ variant = 'primary', className, children, ...props }) {
  return (
    <a className={cx(btnBase, variants[variant], className)} {...props}>
      {children}
    </a>
  )
}

export function Button({ variant = 'primary', className, children, ...props }) {
  return (
    <button className={cx(btnBase, variants[variant], className)} {...props}>
      {children}
    </button>
  )
}

const variants = {
  primary: 'bg-accent text-on-accent hover:-translate-y-0.5',
  ghost: 'border border-line-strong text-fg hover:-translate-y-0.5 hover:border-fg/40 hover:bg-surface',
  quiet: 'px-3 py-2 text-muted hover:text-fg',
}

export function Chip({ children, className }) {
  return (
    <span className={cx('inline-flex items-center rounded-full border border-line px-3 py-1 text-xs text-muted', className)}>
      {children}
    </span>
  )
}

// Small mono label used inside cards (not as section eyebrows).
export function Meta({ children, className }) {
  return <span className={cx('font-mono text-xs text-muted', className)}>{children}</span>
}
