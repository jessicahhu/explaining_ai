import { useEffect, useRef, useState } from 'react'
import { HOTSPOTS } from '../content.jsx'
import { RELATED_VISUALS } from './RelatedVisuals.jsx'

/**
 * Detail view that fills the mockup, opened by clicking part of it.
 * Shows title, subtitle, body and "Related" cards from content.jsx.
 * Related cards open further pages; Back steps back one page at a time.
 */
export default function FullView({ id, onClose }) {
  const [stack, setStack] = useState([id])
  const rootRef = useRef(null)
  const backRef = useRef(null)

  const current = HOTSPOTS[stack[stack.length - 1]]
  const parent = stack.length > 1 ? HOTSPOTS[stack[stack.length - 2]] : null

  const back = () => (parent ? setStack((s) => s.slice(0, -1)) : onClose())
  const go = (nextId) => setStack((s) => [...s, nextId])

  // New page: start at the top, focus Back.
  useEffect(() => {
    if (rootRef.current) rootRef.current.scrollTop = 0
    backRef.current?.focus({ preventScroll: true })
  }, [stack.length])

  return (
    <div ref={rootRef} className="fullview" role="dialog" aria-modal="true" aria-label={current.title}>
      <div className="fullview-bar">
        <button ref={backRef} type="button" className="fullview-back" onClick={back}>
          <span aria-hidden="true">←</span> Back to {parent ? parent.title : 'chat'}
        </button>
      </div>

      <div className="fullview-inner" key={stack.length}>
        <h1 className="fullview-title">{current.title}</h1>
        {current.subtitle && <p className="fullview-subtitle">{current.subtitle}</p>}
        {current.body && <div className="fullview-body">{current.body}</div>}

        {current.related && (
          <section className="related">
            <h2 className="related-heading">Related</h2>
            <div className="related-row">
              {current.related.map((rid) => (
                <button
                  key={rid}
                  type="button"
                  className="related-card"
                  onClick={() => go(rid)}
                  aria-label={HOTSPOTS[rid].title}
                  title={HOTSPOTS[rid].title}
                >
                  {RELATED_VISUALS[rid] ?? HOTSPOTS[rid].title}
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
