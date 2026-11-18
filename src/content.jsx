/**
 * Detail-page content, keyed by hotspot id (the `id` on each <Hotspot> in ChatMockup.jsx).
 *
 * Fields:
 *   title    – heading on the detail page
 *   subtitle – italic line under the title (optional)
 *   body     – regular text under that: any JSX (paragraphs, lists, images…) (optional)
 *   related  – list of other ids, shown as clickable cards under "Related" (optional)
 *
 * Entries don't have to belong to a part of the mockup: they can be reached
 * only through Related cards: Models → Black Box / Agents, then Agents → Harness.
 */

export const HOTSPOTS = {
  product: {
    title: 'Models',
    subtitle: "Examples: OpenAI's ChatGPT, Anthropic's Claude, Google's Gemini, Moonshot's Kimi",
    body: (
      <>
        <p>
          A model is a “black box” that takes an input, uses the information it
          knows from its training data, and generates output. In simple terms,
          think of a model as an apprentice. The goal is to give the apprentice
          information and make it smarter so it can be helpful.
        </p>
        <p>
          Today, we give models a wide range of inputs: natural language (e.g.
          English sentences), pictures and videos, computer code, etc.
        </p>
        <p>
          <strong>Open v. Closed Source.</strong> The key difference is how much
          behind-the-scenes information we know and can manipulate about the
          model. With open-source models, we can know information like model
          weights, architecture, and even training data. You can download them
          on{' '}
          <a href="https://huggingface.co/models" target="_blank" rel="noreferrer">
            HuggingFace
          </a>
          .
        </p>
      </>
    ),
    // ids of pages shown as cards under "Related" (pictures in components/RelatedVisuals.jsx)
    related: ['blackbox', 'agents', 'huggingface'],
  },
  pretraining: {
    title: 'Pre-training',
  },
  midtraining: {
    title: 'Mid-training',
  },
  posttraining: {
    title: 'Post-training',
  },
  safety: {
    title: 'Safety & alignment',
  },
  thinking: {
    title: 'Thinking……2k tokens',
  },
  refusal: {
    title: 'Refusal',
  },
  context: {
    title: 'Input box',
  },
  send: {
    title: 'Send button',
  },

  // ----- pages opened from "Related" cards -----
  harness: {
    title: 'Harness',
    subtitle: 'Examples: Codex, Claude Code, Cognition, Cursor',
    body: (
      <>
        <p>A harness serves models. It’s the interface that makes these models usable.</p>
        <p>
          For example, Claude Code is a specialized coding harness. It organizes
          all the components that a model might need to do reasoning tasks. In
          Claude Code’s case, one of the harness’s tasks is to provide the
          infrastructure for files to be read/written.
        </p>
      </>
    ),
  },
  blackbox: {
    title: '“Black Box”',
  },
  huggingface: {
    title: 'HuggingFace',
    body: (
      <>
        <p>
          HuggingFace is a one-stop shop for anyone interested in manipulating
          models. You can access and download various open-source models and
          training data for free.
        </p>
      </>
    ),
  },
  agents: {
    title: 'Agents',
    related: ['harness'],
  },
}
