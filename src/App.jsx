import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import ChatMockup from './components/ChatMockup.jsx'
import FullView from './components/FullView.jsx'
import { HotspotContext } from './components/Hotspot.jsx'
import { HOTSPOTS, OPEN_PROBLEMS } from './content.jsx'

const CLOSE_DELAY_MS = 180

export default function App() {
  // active = { id, el, pinned } | null
  const [active, setActive] = useState(null)
  // The mockup starts "frozen"; clicking it engages it (page goes dark, hotspots come alive).
  const [engaged, setEngaged] = useState(false)
  const closeTimer = useRef(null)
  const activeRef = useRef(null)
  activeRef.current = active

  // Hovering/focusing highlights a part; clicking opens its detail view.
  const open = useCallback((id, el, pinned) => {
    clearTimeout(closeTimer.current)
    setActive((prev) => {
      // Don't let a hover replace an open detail view.
      if (prev?.pinned && !pinned && prev.id !== id) return prev
      // Clicking the already-pinned hotspot toggles it closed.
      if (pinned && prev?.pinned && prev.id === id) return null
      return { id, el, pinned: pinned || (prev?.id === id && prev.pinned) }
    })
  }, [])

  const scheduleClose = useCallback(() => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => {
      setActive((prev) => (prev?.pinned ? prev : null))
    }, CLOSE_DELAY_MS)
  }, [])

  const close = useCallback(() => setActive(null), [])

  const engage = useCallback(() => setEngaged(true), [])
  const disengage = useCallback(() => {
    setActive(null)
    setEngaged(false)
  }, [])

  // Escape closes the detail view first, then freezes the mockup again.
  // Clicking outside closes the detail view.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      if (activeRef.current) close()
      else disengage()
    }
    const onDown = (e) => {
      if (e.target.closest('[data-hotspot], .fullview')) return
      close()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [close, disengage])

  const ctx = useMemo(
    () => ({ activeId: active?.id, enabled: engaged, open, scheduleClose }),
    [active?.id, engaged, open, scheduleClose]
  )

  return (
    <HotspotContext.Provider value={ctx}>
      <main className="page">
        <header className="page-header">
          <h1>How the World Sees AI</h1>
          <p className="subtitle">a recursive look at AI in its most tangible form</p>
        </header>

        <div className={`mock-stage ${engaged ? 'is-engaged' : ''}`}>
          {engaged && (
            <button type="button" className="stage-close" onClick={disengage}>
              Close <span aria-hidden="true">×</span>
            </button>
          )}
          <ChatMockup
            frozen={!engaged}
            onActivate={engage}
            dimmed={!!active && !active.pinned}
          >
            {/* click = detail view filling the mockup; hover = highlight only */}
            {active?.pinned && (
              <FullView
                key={active.id}
                id={active.id}
                onClose={close}
              />
            )}
          </ChatMockup>
        </div>

        <section className="open-problems">
          <h2>Open Problems in AI</h2>
          <ul className="open-problem-list">
            {OPEN_PROBLEMS.map(({ id, body }) => (
              <li key={id} className="open-problem">
                <details>
                  <summary>{HOTSPOTS[id].title}</summary>
                  <div className="open-problem-body fullview-body">{body}</div>
                </details>
              </li>
            ))}
          </ul>
        </section>

        <a className="sources-link" href="sources.html">
          Sources &amp; Additional Resources <span aria-hidden="true">→</span>
        </a>
      </main>

      {engaged && <div className="stage-backdrop" onClick={disengage} aria-hidden="true" />}
    </HotspotContext.Provider>
  )
}
