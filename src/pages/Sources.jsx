/**
 * Sources & additional resources page (served at /sources.html).
 * Add entries to the lists below.
 */

// { title, url, note? }
const SOURCES = [
  { title: 'Source title', url: '#', note: 'Add sources here.' },
]

const RESOURCES = [
  { title: 'Resource title', url: '#', note: 'Add additional resources here.' },
]

function LinkList({ items }) {
  return (
    <ul className="link-list">
      {items.map((item, i) => (
        <li key={i}>
          <a href={item.url} target="_blank" rel="noreferrer">{item.title}</a>
          {item.note && <p>{item.note}</p>}
        </li>
      ))}
    </ul>
  )
}

export default function Sources() {
  return (
    <main className="page sources-page">
      <a className="back-link" href="./">← Back</a>

      <header className="page-header">
        <h1>Sources &amp; additional resources</h1>
      </header>

      <section>
        <h2>Sources</h2>
        <LinkList items={SOURCES} />
      </section>

      <section>
        <h2>Additional resources</h2>
        <LinkList items={RESOURCES} />
      </section>
    </main>
  )
}
