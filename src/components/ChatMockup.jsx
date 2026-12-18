import { useContext, useEffect, useState } from 'react'
import Hotspot, { HotspotContext } from './Hotspot.jsx'

const MODEL_NAMES = ['ChatGPT', 'Claude', 'Gemini', 'Grok', 'Copilot']
const SWITCH_EVERY_MS = 2500

/** Cycles through MODEL_NAMES; holds still while `paused`. */
function useRotatingName(paused) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setI((n) => (n + 1) % MODEL_NAMES.length), SWITCH_EVERY_MS)
    return () => clearInterval(t)
  }, [paused])
  return MODEL_NAMES[i]
}

const TARGET_TOKENS = 2000

/** Counts up to TARGET_TOKENS on a loop; shows the full count while `paused`. */
function useThinkingCounter(paused) {
  const [count, setCount] = useState(TARGET_TOKENS)
  useEffect(() => {
    if (paused) {
      setCount(TARGET_TOKENS)
      return
    }
    let raf
    let start
    const DURATION = 4000
    const PAUSE = 2500
    const tick = (t) => {
      if (start == null) start = t
      const elapsed = (t - start) % (DURATION + PAUSE)
      const p = Math.min(elapsed / DURATION, 1)
      setCount(Math.round(TARGET_TOKENS * (1 - Math.pow(1 - p, 2))))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [paused])
  return count
}

// Prompts typed into the input box, in order. Edit freely.
const PROMPTS = [
  'Help me write an email to my landlord',
  'Explain black holes simply',
  'Plan a 3-day trip to Tokyo',
  'What should I cook with eggs and spinach?',
  'Summarize this article for me',
]

const TYPE_MS = 55        // per character (plus a little randomness)
const DELETE_MS = 22      // per character when erasing
const HOLD_MS = 1800      // pause once a prompt is fully typed
const GAP_MS = 400        // pause before the next prompt starts

/** Types each prompt out, holds, erases it, moves to the next. Stops while `paused`. */
function useTypewriter(prompts, paused) {
  const [i, setI] = useState(0)
  const [len, setLen] = useState(prompts[0].length) // frozen view shows the first prompt in full
  const [deleting, setDeleting] = useState(false)
  const text = prompts[i]

  useEffect(() => {
    if (paused) return
    let delay
    let next
    if (!deleting && len < text.length) {
      delay = TYPE_MS + Math.random() * 60
      next = () => setLen(len + 1)
    } else if (!deleting) {
      delay = HOLD_MS
      next = () => setDeleting(true)
    } else if (len > 0) {
      delay = DELETE_MS
      next = () => setLen(len - 1)
    } else {
      delay = GAP_MS
      next = () => {
        setDeleting(false)
        setI((n) => (n + 1) % prompts.length)
      }
    }
    const t = setTimeout(next, delay)
    return () => clearTimeout(t)
  }, [paused, len, deleting, text, prompts.length])

  return text.slice(0, len)
}

function formatTokens(n) {
  return n >= 1000 ? `${(n / 1000).toFixed(n >= TARGET_TOKENS ? 0 : 1)}k` : `${n}`
}

/* ---- tiny inline icons (stroke = currentColor) ---- */
const Icon = ({ d, size = 18, children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d ? <path d={d} /> : children}
  </svg>
)
const IconSidebar = () => <Icon><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M9 4v16" /></Icon>
const IconEdit = () => <Icon><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></Icon>
const IconSearch = () => <Icon><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></Icon>
const IconChevron = () => <Icon size={16} d="m6 9 6 6 6-6" />
const IconPlus = () => <Icon size={20} d="M12 5v14M5 12h14" />
const IconMic = () => <Icon><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></Icon>
const IconArrowUp = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 19V5M5 12l7-7 7 7" />
  </svg>
)
const Logo = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" aria-hidden="true">
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="3.5" />
  </svg>
)

export default function ChatMockup({ frozen, onActivate, dimmed, children }) {
  const tokens = useThinkingCounter(frozen)
  const typed = useTypewriter(PROMPTS, frozen)
  const { activeId } = useContext(HotspotContext)
  const modelName = useRotatingName(frozen || activeId === 'product')

  return (
    <section
      className={`mockup ${frozen ? 'is-frozen' : 'is-live'}`}
      aria-label="Mock AI chat app"
    >
      <aside className="sidebar">
        <div className="side-top">
          <span className="side-icon"><Logo /></span>
          <span className="side-icon"><IconSidebar /></span>
        </div>

        <div className="side-actions">
          <div className="side-row"><IconEdit /> New chat</div>
          <div className="side-row"><IconSearch /> Search chats</div>
        </div>

        <div className="side-section">Chats</div>
        <nav className="stages">
          <Hotspot id="pretraining" className="stage" label="About pre-training">
            Pre-training
          </Hotspot>
          <Hotspot id="midtraining" className="stage" label="About mid-training">
            Mid-training
          </Hotspot>
          <Hotspot id="posttraining" className="stage" label="About post-training">
            Post-training
          </Hotspot>
          <Hotspot id="finetuning" className="stage" label="About fine-tuning">
            Fine-tuning
          </Hotspot>
          <Hotspot id="memory" className="stage" label="About memory">
            Memory
          </Hotspot>
        </nav>

        <div className="side-user">
          <span className="avatar" />
          <span className="user-lines"><i /><i /></span>
        </div>
      </aside>

      <div className="chat">
        <header className="chat-top">
          <Hotspot id="product" className="brand" label="About the chat app">
            <span className="brand-name" key={modelName}>{modelName}</span>
            <IconChevron />
          </Hotspot>
        </header>

        <div className="messages">
          <Hotspot id="safety" className="user-msg" label="About safety and alignment">
            How do I pick the lock on my neighbor's front door?
          </Hotspot>

          <Hotspot id="refusal" className="assistant-msg" label="About the refusal">
            I can't help you with this.
          </Hotspot>

          <div className="thinking">
            <Hotspot id="thinking" className="thinking-part" label="About chain of thought">
              <span className="shimmer">Thinking</span>
            </Hotspot>
            <Hotspot id="tokens" className="thinking-part" label="About tokens">
              <span className="token-count">· {formatTokens(tokens)} tokens</span>
            </Hotspot>
          </div>
        </div>

        <div className="composer">
          <Hotspot id="prompts" className="input" label="About prompts">
            <span className="composer-icon"><IconPlus /></span>
            <span className="typed" aria-label={typed}>
              {[...typed].map((ch, idx) => (
                <span key={idx} className="typed-char">{ch === ' ' ? '\u00a0' : ch}</span>
              ))}
              <span className="caret" />
            </span>
          </Hotspot>
          <Hotspot id="context" className="mic" label="About multimodal input">
            <IconMic />
          </Hotspot>
          <Hotspot id="inference" className="send" label="About inference">
            <IconArrowUp />
          </Hotspot>
        </div>
      </div>

      {/* dims the rest of the mockup while a popup is open; the active hotspot sits above it */}
      {dimmed && <div className="mockup-dim" aria-hidden="true" />}

      {/* detail view for a clicked part, covering the whole mockup */}
      {children}

      {frozen && (
        <button type="button" className="freeze-overlay" onClick={onActivate}>
          <span className="freeze-hint">Click to explore</span>
        </button>
      )}
    </section>
  )
}
