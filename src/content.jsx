/**
 * Popup content, keyed by hotspot id (the `id` on each <Hotspot> in ChatMockup.jsx).
 * Key order = order of the chips under the mockup.
 *
 * Fields:
 *   label    – short name shown in the chip row under the mockup
 *   kicker   – small uppercase line above the popup title (optional)
 *   title    – popup heading
 *   body     – any JSX (paragraphs, lists, images…)
 *   takeaway – highlighted line at the bottom of the popup (optional)
 */

const placeholder = <p className="placeholder-text">Add content here.</p>

export const HOTSPOTS = {
  product: {
    label: 'ChatGPT',
    title: 'ChatGPT',
    body: placeholder,
  },
  pretraining: {
    label: 'Pre-training',
    title: 'Pre-training',
    body: placeholder,
  },
  midtraining: {
    label: 'Mid-training',
    title: 'Mid-training',
    body: placeholder,
  },
  posttraining: {
    label: 'Post-training',
    title: 'Post-training',
    body: placeholder,
  },
  safety: {
    title: 'Safety & alignment',
    body: placeholder,
  },
  thinking: {
    label: 'Thinking',
    title: 'Thinking……2k tokens',
    body: placeholder,
  },
  refusal: {
    title: 'Refusal',
    body: placeholder,
  },
  context: {
    label: 'Input box',
    title: 'Input box',
    body: placeholder,
  },
  send: {
    label: 'Send button',
    title: 'Send button',
    body: placeholder,
  },
}
