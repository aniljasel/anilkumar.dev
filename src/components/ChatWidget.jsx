import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { PaperPlaneRightIcon, SparkleIcon, XIcon } from '@phosphor-icons/react'
import { offlineAnswer, SUGGESTIONS } from '../lib/answers'
import { cx, EASE } from './ui'

const GREETING = { role: 'assistant', content: "Hi, I can answer questions about Anil's work, skills and experience. What would you like to know?" }

// Becomes false once the server says the AI is not set up (503), so later questions go
// straight to the offline answers instead of repeating a request that cannot succeed.
let aiAvailable = true

async function ask(messages) {
  const question = messages[messages.length - 1].content
  if (aiAvailable) {
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: messages.filter((m) => m !== GREETING) }),
      })
      if (res.status === 503) aiAvailable = false
      if (res.ok) {
        const data = await res.json()
        if (data.reply) return data.reply
      }
    } catch { /* offline or blocked: fall through */ }
  }
  return offlineAnswer(question)
}

export default function ChatWidget({ open, setOpen }) {
  const reduce = useReducedMotion()
  const [messages, setMessages] = useState([GREETING])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const listRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50)
  }, [open])

  useEffect(() => {
    const el = listRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduce ? 'auto' : 'smooth' })
  }, [messages, busy, reduce])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, setOpen])

  const send = async (text) => {
    const q = text.trim()
    if (!q || busy) return
    const next = [...messages, { role: 'user', content: q }]
    setMessages(next)
    setInput('')
    setBusy(true)
    const reply = await ask(next)
    setMessages((m) => [...m, { role: 'assistant', content: reply }])
    setBusy(false)
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 md:bottom-6 md:right-6">
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Ask about Anil"
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="flex h-[min(560px,calc(100dvh-7rem))] w-[min(380px,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_30px_80px_-20px_rgb(0_0_0/0.45)]"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div>
                <p className="flex items-center gap-2 font-semibold">
                  <SparkleIcon size={16} weight="fill" className="text-accent-ink" /> Ask about Anil
                </p>
                <p className="text-xs text-muted">Answers come from this portfolio</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} className="grid size-9 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-fg" aria-label="Close chat">
                <XIcon size={18} />
              </button>
            </div>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
              {messages.map((m, i) => (
                <div key={i} className={cx('flex', m.role === 'user' ? 'justify-end' : 'justify-start')}>
                  <p
                    className={cx(
                      'max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed',
                      m.role === 'user' ? 'rounded-br-md bg-accent text-on-accent' : 'rounded-bl-md bg-surface-2 text-fg',
                    )}
                  >
                    {m.content}
                  </p>
                </div>
              ))}
              {busy && (
                <div className="flex gap-1 px-2 py-2" aria-label="Thinking">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="size-1.5 rounded-full bg-muted"
                      animate={reduce ? {} : { opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              )}
              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-line-strong px-3 py-1.5 text-left text-xs text-fg hover:bg-surface-2">
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => { e.preventDefault(); send(input) }}
              className="flex items-center gap-2 border-t border-line p-3"
            >
              <label htmlFor="chat-input" className="sr-only">Your question</label>
              <input
                id="chat-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={500}
                placeholder="Ask a question"
                autoComplete="off"
                className="min-w-0 flex-1 rounded-xl border border-line-strong bg-bg px-3.5 py-2.5 text-sm text-fg placeholder:text-muted focus:border-accent-ink focus:outline-none"
              />
              <button type="submit" disabled={!input.trim() || busy} className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-on-accent transition-transform active:scale-95 disabled:opacity-50" aria-label="Send question">
                <PaperPlaneRightIcon size={16} weight="bold" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="inline-flex items-center gap-2 rounded-full bg-fg px-4 py-3 text-sm font-medium text-bg shadow-[0_14px_40px_-12px_rgb(0_0_0/0.5)] transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
      >
        {open ? <XIcon size={16} /> : <SparkleIcon size={16} weight="fill" className="text-accent" />}
        {open ? 'Close' : 'Ask AI about me'}
      </button>
    </div>
  )
}
