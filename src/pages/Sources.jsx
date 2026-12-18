/**
 * Sources & Additional Resources page (served at /sources.html).
 * Add entries to the lists below.
 */

// { title, url, note? }
const SOURCES = [
]

const RESOURCES = [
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
        <h1>Sources &amp; Additional Resources</h1>
      </header>

      <section>
        <LinkList items={SOURCES} />
      </section>

      <section>
        <LinkList items={RESOURCES} />
      </section>    </main>
  )
}
