# How the World Sees AI

An interactive web page that teaches people how AI works, using the thing they already know: a chat app.

The page shows a mock AI chat window. It starts frozen. Click it and the rest of the page goes dark and the mockup comes to life. Hover over any part of it (the model name, the training stages, the "Thinking…" line, the input box, the send button) to highlight it, and click to open a detail page about that part inside the chat window.

## Running it

You need [Node.js](https://nodejs.org/) 18 or newer.

```bash
npm install     # first time only
npm run dev     # start the local site at http://localhost:5173
```

The page reloads automatically when you save a file.

To make a production build (static files in `dist/`):

```bash
npm run build
npm run preview # serve the built files locally to check them
```

## Editing content

**All the explanations live in [`src/content.jsx`](src/content.jsx).** Each clickable part of the mockup has an entry there, matched by its `id`:

```jsx
pretraining: {
  kicker: 'Training stage 1 of 3',   // optional, small line above the title
  title: 'Pre-training',
  body: (
    <>
      <p>First paragraph…</p>
      <p>Second paragraph…</p>
    </>
  ),
  takeaway: 'One-line summary.',      // optional, highlighted at the bottom
},
```

`body` is JSX, so it can hold paragraphs, lists, images, or small custom components. It's shown on the detail page that opens when you click that part.

| id | Part of the mockup |
|---|---|
| `product` | Model name at the top (cycles ChatGPT, Claude, Gemini, …) |
| `pretraining` / `midtraining` / `posttraining` | Sidebar chat items |
| `safety` | The user's message (sample refusal prompt) |
| `refusal` | The assistant's "I can't help you with this." |
| `thinking` | "Thinking · 2k tokens" |
| `context` | The input box |
| `send` | The send button |

### Adding a new clickable part

1. In [`src/components/ChatMockup.jsx`](src/components/ChatMockup.jsx), wrap the element in a `Hotspot`:
   ```jsx
   <Hotspot id="my-thing" className="my-thing" label="About my thing">
     …
   </Hotspot>
   ```
2. Add a `my-thing` entry to [`src/content.jsx`](src/content.jsx).
3. Style it in [`src/styles.css`](src/styles.css) if needed.

### Other things you might want to change

| What | Where |
|---|---|
| Page title, subheader, intro paragraph | [`src/App.jsx`](src/App.jsx) |
| Model names that rotate, and how fast | `MODEL_NAMES`, `SWITCH_EVERY_MS` in `ChatMockup.jsx` |
| Prompts typed into the input box, typing speed | `PROMPTS`, `TYPE_MS`, `HOLD_MS`, … in `ChatMockup.jsx` |
| Sample conversation text | The `messages` section of `ChatMockup.jsx` |
| Colors, sizes, fonts, dimming strength | [`src/styles.css`](src/styles.css) |
| Fonts loaded from Google Fonts | [`index.html`](index.html) |
| Sources & additional resources page | `SOURCES` and `RESOURCES` lists in [`src/pages/Sources.jsx`](src/pages/Sources.jsx) (served at `/sources.html`) |

## How it works

```
src/
├── main.jsx                 entry point for index.html
├── sources.jsx              entry point for sources.html
├── pages/Sources.jsx        sources & additional resources page
├── App.jsx                  page layout; frozen/engaged state; which detail view is open
├── content.jsx              all the explanatory text
├── styles.css               all styles
└── components/
    ├── ChatMockup.jsx       the fake chat app (sidebar, messages, input, animations)
    ├── Hotspot.jsx          wrapper that makes any element hoverable/clickable
    └── FullView.jsx         detail page opened on click (fills the mockup)
```

**Interaction states**

1. **Frozen.** The mockup is blurred with a "Click to explore" button, and all animations are paused.
2. **Engaged.** Clicking the mockup dims the page and starts the animations. Hotspots become active.
3. **Hover.** The part you hover over is highlighted, and the rest of the mockup dims.
4. **Click.** A detail page fills the mockup, with an enlarged copy of the clicked element and its full content. The page around it stays dark.

To go back: Esc steps back one level (closes the detail page, then freezes the mockup). The "Back to chat" and "Close ×" buttons and clicking the dark background also work.

**Fonts:** the page uses Newsreader (serif). The mockup uses Inter (sans-serif) so it looks like a real app.

## Tech

[React 18](https://react.dev/) + [Vite 5](https://vitejs.dev/). It has no other dependencies and no backend.
