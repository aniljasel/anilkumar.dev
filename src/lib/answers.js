// Offline answers for the chat widget, used when the AI endpoint is not configured or fails.
// Every answer is assembled from profile.js and projects.js, so it can never drift from the site.
import { PROFILE, COMPANY, EXPERIENCE, SKILLS, EDUCATION, CERTIFICATES, CERTIFICATES_TEXT } from '../data/profile'
import { ALL_PROJECTS, EXTENSIONS, FLAGSHIP, WEB_TOOL_LIST } from '../data/projects'

const [STUDIO, VEX, WEB] = FLAGSHIP

const INTENTS = [
  {
    keys: ['contact', 'email', 'mail', 'phone', 'call', 'whatsapp', 'reach', 'hire', 'number', 'linkedin'],
    answer: () => `You can email Anil at ${PROFILE.email}, call or WhatsApp ${PROFILE.phone}, or use the form on the Contact page. LinkedIn: ${PROFILE.links.linkedin}`,
  },
  {
    keys: ['resume', 'cv', 'pdf'],
    answer: () => `Anil's resume is a one-page PDF: use the Resume button in the header, or open ${PROFILE.site}${PROFILE.resume}.`,
  },
  {
    keys: ['vex', 'agent', 'assistant', 'tool calling', 'llm', 'claude', 'openai', 'gpt', 'gemini', 'ai'],
    answer: () => `${VEX.name} is the AI agent inside Vefogix Studio. ${VEX.summary} It has ${VEX.stats.map((s) => `${s.value} ${s.label}`).join(', ')}. Anil also built Reply Drafter AI (Gmail and WhatsApp Web, with Gemini, ChatGPT or Claude) and GMB Content AI.`,
  },
  {
    keys: ['vefogix studio', 'desktop', 'studio', 'electron', 'windows', 'report', 'python', 'suite'],
    answer: () => `${STUDIO.name} is a ${STUDIO.kind} Anil built for the Vefogix SEO team at ${COMPANY.name}. ${STUDIO.summary} Tool groups: ${STUDIO.sections.slice(0, 5).map((s) => s.title).join(', ')}.`,
  },
  {
    keys: ['extension', 'chrome', 'browser', 'plugin', 'addon'],
    answer: () => `Anil has shipped ${EXTENSIONS.length} Chrome extensions (Manifest V3): ${EXTENSIONS.map((e) => `${e.name} v${e.version}`).join(', ')}.`,
  },
  {
    keys: ['contact details finder', 'contact finder', 'live', 'demo', 'try'],
    answer: () => `Contact Details Finder scans websites for emails, phones, WhatsApp, social profiles and contact pages. You can run it live on the Live tools page: ${PROFILE.site}/live-tools`,
  },
  {
    keys: ['web', 'platform', 'gmb', 'google business', 'local seo', 'tools', 'website'],
    answer: () => `${WEB.name} is a web platform with 17 SEO tools, including ${WEB_TOOL_LIST.slice(0, 8).map((t) => t.name).join(', ')} and more. Every tool has its own page under Projects.`,
  },
  {
    keys: ['project', 'built', 'build', 'portfolio', 'work'],
    answer: () => `Anil's main projects: ${FLAGSHIP.map((p) => p.name).join(', ')}, plus ${EXTENSIONS.length} Chrome extensions and ${WEB_TOOL_LIST.length} more web tools, ${ALL_PROJECTS.length} projects in all. See ${PROFILE.site}/projects`,
  },
  {
    keys: ['experience', 'job', 'company', 'apex', 'vefogix', 'role', 'current', 'promot', 'career'],
    answer: () => `${EXPERIENCE.map((j) => `${j.role} at ${j.org} (${j.period})`).join('; ')}. ${COMPANY.name} also runs ${COMPANY.vefogix}, ${COMPANY.vefogixAbout}.`,
  },
  {
    keys: ['skill', 'stack', 'tech', 'language', 'react', 'node', 'next', 'framework', 'know'],
    answer: () => SKILLS.slice(0, 5).map((s) => `${s.group}: ${s.items.slice(0, 6).join(', ')}`).join('. ') + '.',
  },
  {
    keys: ['education', 'degree', 'college', 'university', 'bca', 'study'],
    answer: () => EDUCATION.map((e) => `${e.title}, ${e.org} (${e.period})`).join('; ') + '.',
  },
  {
    keys: ['certif', 'course', 'nptel', 'hackerrank', 'cisco', 'google cloud', 'hubspot', 'badge'],
    answer: () => [...CERTIFICATES, ...CERTIFICATES_TEXT].map((c) => `${c.title} (${c.issuer})`).join('; ') + '.',
  },
  {
    keys: ['where', 'location', 'city', 'based', 'jaipur'],
    answer: () => `Anil is based in ${PROFILE.location}.`,
  },
]

export const SUGGESTIONS = [
  'What is Vefogix Studio?',
  'What AI work has he done?',
  'Which Chrome extensions did he build?',
  'How can I contact him?',
]

export function offlineAnswer(question) {
  const q = question.toLowerCase()
  // Short keys ("ai", "cv", "web") must be whole words, so "email" does not count as "ai".
  const has = (k) => (k.length <= 3 ? new RegExp(`\\b${k}\\b`).test(q) : q.includes(k))
  let best = null
  let score = 0
  for (const intent of INTENTS) {
    const s = intent.keys.reduce((n, k) => n + (has(k) ? k.length : 0), 0)
    if (s > score) { score = s; best = intent }
  }
  if (best) return best.answer()
  return `I can answer questions about Anil's projects, skills, experience, certificates and how to contact him. In short: ${PROFILE.name} is an ${PROFILE.role} at ${COMPANY.name} who built Vefogix Studio, Vex AI, Vefogix Studio Web and 6 Chrome extensions.`
}
