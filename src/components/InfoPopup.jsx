import { useLayoutEffect, useRef, useState } from 'react'

const GAP = 14
const MARGIN = 16

/** Places the popup beside its anchor (right, else left, else below), kept on screen. */
function computePosition(anchor, popup) {
  const a = anchor.getBoundingClientRect()
  const w = popup.offsetWidth
  const h = popup.offsetHeight
  const vw = window.innerWidth
  const vh = window.innerHeight

  let left
  let top
  if (a.right + GAP + w <= vw - MARGIN) {
    left = a.right + GAP
    top = a.top + a.height / 2 - h / 2
  } else if (a.left - GAP - w >= MARGIN) {
    left = a.left - GAP - w
    top = a.top + a.height / 2 - h / 2
  } else {
    left = a.left + a.width / 2 - w / 2
    top = a.bottom + GAP
    if (top + h > vh - MARGIN) top = a.top - GAP - h
  }

  left = Math.max(MARGIN, Math.min(left, vw - w - MARGIN))
  top = Math.max(MARGIN, Math.min(top, vh - h - MARGIN))
  return { left, top }
}

export default function InfoPopup({ hotspot, anchor, pinned, onClose, onMouseEnter, onMouseLeave }) {
  const ref = useRef(null)
  const [pos, setPos] = useState(null)

  useLayoutEffect(() => {
    if (!anchor || !ref.current) return
    const update = () => setPos(computePosition(anchor, ref.current))
    update()
    window.addEventListener('resize', update)
    window.addEventListener('scroll', update, true)
    return () => {
      window.removeEventListener('resize', update)
      window.removeEventListener('scroll', update, true)
    }
  }, [anchor])

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label={hotspot.title}
      className={`info-popup ${pinned ? 'is-pinned' : ''}`}
      style={pos ? { left: pos.left, top: pos.top } : { visibility: 'hidden' }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="popup-head">
        <span className="kicker">{hotspot.kicker ?? ''}</span>
        {pinned ? (
          <button className="popup-close" onClick={onClose} aria-label="Close">×</button>
        ) : (
          <span className="pin-hint">click to pin</span>
        )}
      </div>
      <h2>{hotspot.title}</h2>
      <div className="popup-body">{hotspot.body}</div>
      {hotspot.takeaway && <p className="takeaway">{hotspot.takeaway}</p>}
    </div>
  )
}
