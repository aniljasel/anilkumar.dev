import { STACK_LOGOS } from '../data/profile'
import BrandIcon from './BrandIcon'

// The site's only marquee: logos of the tools I build with. Pauses on hover, static under reduced motion.
export default function LogoMarquee() {
  const row = [...STACK_LOGOS, ...STACK_LOGOS]
  return (
    <div className="marquee relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <ul className="marquee-track flex w-max items-center gap-12 py-4" aria-label="Tools I use">
        {row.map((name, i) => (
          <li key={i} aria-hidden={i >= STACK_LOGOS.length} className="flex items-center gap-3 text-muted transition-colors hover:text-fg">
            <BrandIcon name={name} size={24} />
            <span className="text-sm">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
