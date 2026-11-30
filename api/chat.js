// Vercel serverless function: POST /api/chat
// Answers visitor questions about Anil with OpenAI GPT-6 Luna, grounded only in src/data/knowledge.js.
// Needs OPENAI_API_KEY in the Vercel project's environment variables (OPENAI_MODEL optional,
// default "gpt-6-luna"). Without a key this returns 503 and the chat widget answers from its
// built-in offline answers instead.
import OpenAI from 'openai'
import { buildFacts } from '../src/data/knowledge.js'

const MODEL = process.env.OPENAI_MODEL || 'gpt-6-luna'

const INSTRUCTIONS = `You are the assistant on Anil Kumar's portfolio website. Visitors are mostly recruiters and hiring managers.

Answer only from the facts below. If the facts do not cover a question, say you do not know and suggest emailing Anil at anilkumar.dev7834@gmail.com. Never invent numbers, employers, dates, clients or skills. Speak about Anil in the third person.

Keep answers short: two to five sentences, or a short list when listing things. Plain text only, no markdown headings or tables. Reply in the visitor's language (English, Hindi or Hinglish).

FACTS
${buildFacts()}`

// Light per-instance rate limit: 20 requests per IP per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000
const LIMIT = 20
const hits = new Map()
function limited(ip) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > LIMIT
}

function cleanMessages(raw) {
  const list = (Array.isArray(raw) ? raw : [])
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-8)
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, 1000) }))
  while (list.length && list[0].role !== 'user') list.shift()
  return list
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' })
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: 'not_configured' })

  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim()
  if (limited(ip)) return res.status(429).json({ error: 'rate_limited' })

  const messages = cleanMessages(req.body?.messages)
  if (!messages.length || messages[messages.length - 1].role !== 'user') return res.status(400).json({ error: 'bad_request' })

  const client = new OpenAI()
  try {
    const response = await client.responses.create({
      model: MODEL,
      instructions: INSTRUCTIONS,
      input: messages,
      reasoning: { effort: 'low' },
      max_output_tokens: 800, // short chat answers; caps the cost of a public endpoint
    })
    const reply = (response.output_text || '').trim()
    if (!reply) return res.status(502).json({ error: 'empty_reply' })
    return res.status(200).json({ reply })
  } catch (err) {
    if (err instanceof OpenAI.RateLimitError) return res.status(429).json({ error: 'rate_limited' })
    if (err instanceof OpenAI.AuthenticationError) return res.status(503).json({ error: 'not_configured' })
    if (err instanceof OpenAI.APIError) return res.status(502).json({ error: 'upstream', status: err.status })
    return res.status(500).json({ error: 'server_error' })
  }
}
