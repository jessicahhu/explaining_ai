import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import ChatMockup from './components/ChatMockup.jsx'
import InfoPopup from './components/InfoPopup.jsx'
import { HotspotContext } from './components/Hotspot.jsx'
import { HOTSPOTS } from './content.jsx'

const CLOSE_DELAY_MS = 180

export default function App() {
  // active = { id, el, pinned } | null
  const [active, setActive] = useState(null)
  // The mockup starts "frozen"; clicking it engages it (page goes dark, hotspots come alive).
  const [engaged, setEngaged] = useState(false)
  const closeTimer = useRef(null)
  const activeRef = useRef(null)
  activeRef.current = active

  const cancelClose = useCallback(() => {
    clearTimeout(closeTimer.current)
  }, [])

  // Hovering/focusing previews a popup; clicking pins it open.
  const open = useCallback((id, el, pinned) => {
    clearTimeout(closeTimer.current)
    setActive((prev) => {
      // Don't let a hover replace a different pinned popup.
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

  // Escape closes the popup first, then freezes the mockup again.
  // Clicking outside closes a pinned popup.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      if (activeRef.current) close()
      else disengage()
    }
    const onDown = (e) => {
      if (e.target.closest('[data-hotspot], .info-popup')) return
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
          <h1>how the world sees AI</h1>
          <p className="subtitle">a recursive look at AI in it's most tangible form: a language models</p>
          <p className="intro">Lorem ipsum</p>
        </header>

        <div className={`stage ${engaged ? 'is-engaged' : ''}`}>
          {engaged && (
            <button type="button" className="stage-close" onClick={disengage}>
              Close <span aria-hidden="true">×</span>
            </button>
          )}
          <ChatMockup frozen={!engaged} onActivate={engage} dimmed={!!active} />
        </div>
      </main>

      {engaged && <div className="stage-backdrop" onClick={disengage} aria-hidden="true" />}

      {active && (
        <InfoPopup
          key={active.id}
          hotspot={HOTSPOTS[active.id]}
          anchor={active.el}
          pinned={active.pinned}
          onClose={close}
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
        />
      )}
    </HotspotContext.Provider>
  )
}
