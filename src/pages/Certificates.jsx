import { useEffect, useRef, useState } from 'react'
import { ArrowsOutSimpleIcon, CertificateIcon, CheckIcon, XIcon } from '@phosphor-icons/react'
import PageHeader from '../components/PageHeader'
import { Container, Meta, Reveal } from '../components/ui'
import { CERTIFICATES, CERTIFICATES_TEXT } from '../data/profile'
import { usePageMeta } from '../lib/meta'

const images = import.meta.glob('../assets/certificates/*.webp', { eager: true, import: 'default' })
const img = (name) => images[`../assets/certificates/${name}.webp`]

function Lightbox({ cert, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (cert && !d.open) d.showModal()
    if (!cert && d.open) d.close()
  }, [cert])
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto max-h-[92dvh] w-[min(1100px,94vw)] overflow-hidden rounded-3xl border border-line bg-surface p-0 text-fg backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      {cert && (
        <figure>
          <img src={img(cert.image)} alt={`${cert.title} certificate, ${cert.issuer}`} className="max-h-[78dvh] w-full bg-white object-contain" />
          <figcaption className="flex items-center justify-between gap-4 p-4 md:p-5">
            <span>
              <span className="block font-medium">{cert.title}</span>
              <span className="text-sm text-muted">{cert.issuer}, {cert.date}</span>
            </span>
            <button type="button" onClick={onClose} className="grid size-10 shrink-0 place-items-center rounded-full border border-line-strong" aria-label="Close certificate"><XIcon size={18} /></button>
          </figcaption>
        </figure>
      )}
    </dialog>
  )
}

function Card({ c, onOpen }) {
  return (
    <button type="button" onClick={() => onOpen(c)} className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-line bg-surface text-left transition-colors hover:border-line-strong" aria-label={`View certificate: ${c.title}`}>
      <div className="relative aspect-[16/11] overflow-hidden bg-white">
        <img src={img(c.image)} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
        <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-bg/80 text-fg opacity-0 backdrop-blur transition-opacity group-hover:opacity-100"><ArrowsOutSimpleIcon size={16} /></span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="font-medium leading-snug text-fg">{c.title}</span>
        <span className="mt-1 text-sm text-muted">{c.issuer}</span>
        {c.note && <span className="mt-2 text-xs leading-relaxed text-muted">{c.note}</span>}
        <span className="mt-auto pt-3 font-mono text-xs text-muted">{c.date}</span>
      </div>
    </button>
  )
}

export default function Certificates() {
  usePageMeta({ title: 'Certificates', description: 'Certificates of Anil Kumar: Google Cloud Career Launchpad Cloud Engineer track and skill badges, AU Ignite Full Stack, NPTEL IIT Kharagpur, Cisco, HackerRank and more.', path: '/certificates' })
  const [open, setOpen] = useState(null)
  const [gc, terraform, ...rest] = CERTIFICATES
  const total = CERTIFICATES.length + CERTIFICATES_TEXT.length

  return (
    <>
      <PageHeader title="Certificates" intro={`${total} certificates and badges, from Google Cloud to HackerRank. Click any certificate to see it full size.`} crumbs={[{ label: 'Certificates' }]} />
      <Container className="pb-24">
        <section aria-label="Google Cloud" className="grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-7"><Card c={gc} onOpen={setOpen} /></Reveal>
          <Reveal delay={0.05} className="flex flex-col gap-4 lg:col-span-5">
            <div className="rounded-3xl border border-line bg-surface p-6">
              <Meta>Courses and labs completed in the track</Meta>
              <ul className="mt-4 space-y-2">
                {gc.courses.map((c) => (
                  <li key={c} className="flex gap-2.5 text-sm leading-snug">
                    <CheckIcon size={15} weight="bold" className="mt-0.5 shrink-0 text-accent-ink" /> {c}
                  </li>
                ))}
              </ul>
            </div>
            <button type="button" onClick={() => setOpen(terraform)} className="flex items-center gap-4 rounded-3xl border border-line bg-surface p-4 text-left transition-colors hover:border-line-strong">
              <img src={img(terraform.image)} alt="" className="size-20 shrink-0 rounded-2xl bg-white object-contain" />
              <span>
                <span className="block font-medium leading-snug">{terraform.title}</span>
                <span className="text-sm text-muted">{terraform.note}</span>
              </span>
            </button>
          </Reveal>
        </section>

        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((c, i) => (
            <Reveal as="li" key={c.id} delay={(i % 4) * 0.05}><Card c={c} onOpen={setOpen} /></Reveal>
          ))}
        </ul>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {CERTIFICATES_TEXT.map((c, i) => (
            <Reveal as="li" key={c.title} delay={(i + 1) * 0.05}>
              <div className="dots flex h-full min-h-[220px] flex-col justify-between rounded-3xl border border-line bg-surface-2/50 p-6">
                <CertificateIcon size={28} className="text-accent-ink" />
                <div className="mt-10">
                  <p className="font-medium leading-snug">{c.title}</p>
                  <p className="mt-1 text-sm text-muted">{c.issuer}</p>
                  <p className="mt-3 font-mono text-xs text-muted">{c.date}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
      <Lightbox cert={open} onClose={() => setOpen(null)} />
    </>
  )
}
