// Plain-text fact sheet built from profile.js and projects.js. The AI chat (api/chat.js) answers only from this.
import { PROFILE, COMPANY, EXPERIENCE, SKILLS, EDUCATION, CERTIFICATES, CERTIFICATES_TEXT } from './profile.js'
import { FLAGSHIP, EXTENSIONS, WEB_TOOL_LIST, EARLIER_WORK, CONTEXT } from './projects.js'

export function buildFacts() {
  const lines = []
  const add = (s = '') => lines.push(s)

  add(`Name: ${PROFILE.name}. Current role: ${PROFILE.role} at ${COMPANY.name}, ${COMPANY.city}. Location: ${PROFILE.location}.`)
  add(`About ${COMPANY.name}: it also runs ${COMPANY.vefogix} (${COMPANY.vefogixUrl}), ${COMPANY.vefogixAbout}.`)
  add(`Contact: email ${PROFILE.email}; phone and WhatsApp ${PROFILE.phone}; LinkedIn ${PROFILE.links.linkedin}; GitHub ${PROFILE.links.github}. Resume PDF: ${PROFILE.site}${PROFILE.resume}. Contact page: ${PROFILE.site}/contact.`)
  add('Looking for: automation, AI and full-stack roles.')
  add()
  add('EXPERIENCE')
  for (const j of EXPERIENCE) add(`- ${j.role}, ${j.org}, ${j.place} (${j.period}): ${j.points.join(' ')}`)
  add()
  add(`MAIN PROJECTS (${CONTEXT}):`)
  for (const p of FLAGSHIP) {
    add(`PROJECT: ${p.name} (${p.kind}). ${p.summary} Page: ${PROFILE.site}/projects/${p.slug}`)
    for (const s of p.sections || []) add(`- ${s.title}: ${s.items.map((i) => `${i.name} (${i.body})`).join('; ')}`)
    if (p.stats) add(`- Numbers: ${p.stats.map((s) => `${s.value} ${s.label}`).join(', ')}.`)
    add(`- Stack: ${p.stack.join(', ')}.`)
  }
  add()
  add('CHROME EXTENSIONS (Manifest V3):')
  for (const e of EXTENSIONS) add(`- ${e.name} v${e.version}: ${e.summary} Features: ${e.features.join('; ')}.`)
  add()
  add('WEB TOOLS on Vefogix Studio Web:')
  for (const t of WEB_TOOL_LIST) add(`- ${t.name}: ${t.summary}`)
  add()
  add(`LIVE DEMO: the Live tools page (${PROFILE.site}/live-tools) runs Contact Details Finder on any domain, plus Domain Age Checker and Domain Distiller.`)
  add()
  add('EARLIER WEB APPS (live demos and GitHub code):')
  for (const p of EARLIER_WORK) add(`- ${p.name}: ${p.summary} (${p.stack.join(', ')}). Demo: ${p.demo}`)
  add()
  add('SKILLS')
  for (const s of SKILLS) add(`- ${s.group}: ${s.items.join(', ')}.`)
  add()
  add('EDUCATION')
  for (const e of EDUCATION) add(`- ${e.title}, ${e.org} (${e.period}).`)
  add()
  add('CERTIFICATIONS')
  for (const c of [...CERTIFICATES, ...CERTIFICATES_TEXT]) add(`- ${c.title}, ${c.issuer} (${c.date}).${c.courses ? ` Courses: ${c.courses.join('; ')}.` : ''}`)
  return lines.join('\n')
}
