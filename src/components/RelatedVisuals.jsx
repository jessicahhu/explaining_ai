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

// Shared settings so every doodle has the same hand-drawn line.
const doodleProps = {
  className: 'doodle',
  viewBox: '0 0 140 120',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '2.2',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
}

// Benchmarks & Evals: a graded test on a clipboard
function EvalsDoodle() {
  return (
    <svg {...doodleProps}>
      {/* clipboard */}
      <path d="M44 16 C60 14 82 14 97 16 C99 46 99 82 97 110 C80 112 60 112 44 110 C42 82 42 46 44 16 Z" />
      <path d="M60 10 C66 9 75 9 80 10 L82 22 C74 24 66 24 58 22 Z" />
      {/* two right, one wrong */}
      <path d="M51 40 l4 5 l8 -10" />
      <path d="M70 40 h20" />
      <path d="M51 62 l4 5 l8 -10" />
      <path d="M70 62 h16" />
      <path d="M52 80 l9 9 M61 80 l-9 9" />
      <path d="M70 85 h18" />
      {/* sparkles */}
      <path d="M22 50 v8 M18 54 h8" />
      <path d="M118 26 v6 M115 29 h6" />
    </svg>
  )
}

// Jailbreaks: a cracked padlock whose shackle has popped open
function JailbreakDoodle() {
  return (
    <svg {...doodleProps}>
      {/* shackle, popped out on the right */}
      <path d="M56 56 V38 C56 18 86 18 86 36 V44" />
      {/* lock body */}
      <path d="M44 57 C58 55 82 55 97 57 C99 72 99 92 97 107 C82 109 58 109 44 107 C42 92 42 72 44 57 Z" />
      {/* keyhole */}
      <circle cx="70" cy="76" r="5" />
      <path d="M70 81 v10" />
      {/* crack */}
      <path d="M92 59 l-7 9 l5 5 l-6 9" />
      {/* pop lines */}
      <path d="M95 30 l9 -5 M97 41 h10" />
      {/* sparkles */}
      <path d="M24 44 v8 M20 48 h8" />
      <path d="M116 78 v6 M113 81 h6" />
    </svg>
  )
}

// Hallucination: a thought cloud with a dreamed-up moon and stars
function HallucinationDoodle() {
  return (
    <svg {...doodleProps}>
      <g transform="translate(0 12)">
      {/* cloud */}
      <path d="M40 50 C32 50 30 38 38 34 C36 22 52 18 58 26 C62 14 82 14 86 24 C94 16 110 24 104 36 C114 40 110 56 100 56 C98 66 84 66 80 60 C74 68 58 66 56 58 C48 62 38 58 40 50 Z" />
      {/* trailing thought bubbles */}
      <circle cx="46" cy="76" r="5" />
      <circle cx="36" cy="90" r="3.5" />
      <circle cx="29" cy="101" r="2" />
      {/* moon and stars inside */}
      <path d="M70 29 C60 31 58 48 72 51 C64 46 64 35 70 29 Z" />
      <path d="M88 33 v12 M82 39 h12" />
      <path d="M80 49 v4 M78 51 h4" />
      {/* sparkles */}
      <path d="M116 80 v8 M112 84 h8" />
      <path d="M100 98 v5 M97.5 100.5 h5" />
      </g>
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
  evals: <EvalsDoodle />,
  jailbreaks: <JailbreakDoodle />,
  hallucination: <HallucinationDoodle />,
}
