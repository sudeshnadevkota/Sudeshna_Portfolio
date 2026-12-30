import { quotes } from '../data.js'

// Quotes pegged to a line. Empty quotes show as cards waiting to be filled in.
export default function Quotes() {
  if (quotes.length === 0) return null
  return (
    <section className="quotes" id="quotes">
      <h2 className="wrap">What people say</h2>
      <div className="line">
        {quotes.map((q, i) => (
          <figure key={i} className={q.quote ? undefined : 'empty'}>
            <svg className="string" viewBox="0 0 400 90" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 6Q200 100 400 6" vectorEffect="non-scaling-stroke" />
            </svg>
            <i className="flag f1" /><i className="flag f2" /><i className="flag f3" /><i className="flag f4" />
            <div className="note" data-in="">
              <i className="peg" />
              <blockquote>{q.quote || 'A quote from someone I worked with goes here.'}</blockquote>
              <figcaption>
                {q.photo ? <img src={q.photo} alt="" /> : <b aria-hidden="true">{q.name ? q.name[0] : '?'}</b>}
                <span>
                  {q.link ? <a href={q.link}>{q.name}</a> : <strong>{q.name || 'Their name'}</strong>}
                  <br />{q.role || 'Their job'}
                </span>
              </figcaption>
            </div>
          </figure>
        ))}
      </div>
    </section>
  )
}
