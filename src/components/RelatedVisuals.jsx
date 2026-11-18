import claudeLogo from '../assets/logos/claude.svg'
import openaiLogo from '../assets/logos/openai.svg'
import huggingfaceLogo from '../assets/logos/huggingface.svg'

/**
 * Pictures for the "Related" cards on detail pages, keyed by content id.
 * A card with no picture here just shows its title.
 */

// Logos come from simple-icons (CC0). Cognition and Cursor aren't in that set,
// so they're shown as name tiles. Add an `icon` to swap in a real logo file.
const HARNESSES = [
  { name: 'Cognition' },
  { name: 'Claude Code', icon: claudeLogo },
  { name: 'Codex', icon: openaiLogo },
  { name: 'Cursor' },
]

function HarnessLogos() {
  return (
    <div className="harness-logos">
      {HARNESSES.map((h) => (
        <span key={h.name} className="harness-logo">
          {h.icon && <img src={h.icon} alt="" />}
          {h.name}
        </span>
      ))}
    </div>
  )
}

function BlackBox() {
  return <span className="black-box" />
}

function AgentDoodle() {
  return (
    <svg className="agent-doodle" viewBox="0 0 140 120" fill="none" stroke="currentColor"
      strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* antenna */}
      <path d="M70 18 C69 13 71 10 70 6" />
      <circle cx="70" cy="5" r="3" />
      {/* head */}
      <path d="M48 20 C58 17 84 17 93 21 C96 30 95 42 92 49 C80 52 60 52 49 49 C45 40 45 29 48 20 Z" />
      {/* eyes */}
      <circle cx="61" cy="34" r="3.2" fill="currentColor" />
      <circle cx="80" cy="34" r="3.2" fill="currentColor" />
      {/* smile */}
      <path d="M63 42 C67 45 74 45 78 42" />
      {/* body */}
      <path d="M53 56 C63 54 79 54 88 57 C90 70 89 84 86 93 C75 96 64 96 55 93 C51 82 51 68 53 56 Z" />
      <path d="M62 70 h17 M62 78 h11" />
      {/* left arm waving */}
      <path d="M53 63 C44 58 38 50 34 40" />
      <path d="M34 40 l-5 -4 M34 40 l-1 -6 M34 40 l4 -4" />
      {/* right arm holding a wrench */}
      <path d="M88 64 C97 68 103 74 107 80" />
      <path d="M107 80 l10 10" />
      <path d="M115 88 c4 -1 7 2 6 6 l-3 -2 l-2 2 l2 3 c-4 1 -7 -2 -6 -6" />
      {/* legs */}
      <path d="M63 95 C62 102 61 108 58 113 M78 95 C79 102 80 108 83 113" />
      <path d="M53 113 h9 M80 113 h9" />
      {/* sparkles */}
      <path d="M22 70 v8 M18 74 h8" />
      <path d="M118 30 v6 M115 33 h6" />
    </svg>
  )
}

function HuggingFaceLogo() {
  return <img className="hf-logo" src={huggingfaceLogo} alt="" />
}

export const RELATED_VISUALS = {
  harness: <HarnessLogos />,
  blackbox: <BlackBox />,
  agents: <AgentDoodle />,
  huggingface: <HuggingFaceLogo />,
}
