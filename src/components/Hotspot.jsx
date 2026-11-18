import { createContext, useContext, useRef } from 'react'

export const HotspotContext = createContext(null)

/**
 * Wraps any part of the mockup and makes it explorable.
 * Hover/focus previews its popup; click pins it.
 */
export default function Hotspot({ id, className = '', children, label }) {
  const { activeId, enabled, open, scheduleClose } = useContext(HotspotContext)
  const ref = useRef(null)
  const isActive = activeId === id

  return (
    <button
      ref={ref}
      type="button"
      tabIndex={enabled ? 0 : -1}
      data-hotspot={id}
      aria-label={label}
      aria-expanded={isActive}
      className={`hotspot ${isActive ? 'is-active' : ''} ${className}`}
      onMouseEnter={() => open(id, ref.current, false)}
      onMouseLeave={scheduleClose}
      onFocus={() => open(id, ref.current, false)}
      onBlur={scheduleClose}
      onClick={() => open(id, ref.current, true)}
    >
      {children}
    </button>
  )
}
