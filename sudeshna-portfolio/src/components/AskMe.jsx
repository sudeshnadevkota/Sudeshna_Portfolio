import { useState } from 'react'
import { photos, questions } from '../data.js'

// Visitors tap a question and the portrait answers in a speech bubble.
export default function AskMe() {
  const [open, setOpen] = useState(0)
  return (
    <section className="ask" id="ask">
      <div className="wrap">
        <h2>Ask me</h2>
        <div className="talk">
          <div className="speaker" data-in="">
            <img src={photos.portrait.src} alt="" width="1000" height="1000" loading="lazy" />
          </div>
          {/* all answers share one grid cell, so the bubble never changes size */}
          <div className="bubble" key={open} aria-live="polite">
            {questions.map((q, i) => (
              <div key={q.ask} className={i === open ? 'answer' : 'answer off'} aria-hidden={i !== open}>
                <p>{q.answer}</p>
                {q.link && <a href={q.link} tabIndex={i === open ? 0 : -1}>{q.linkText}</a>}
              </div>
            ))}
          </div>
          <div className="questions" role="group" aria-label="Questions">
            {questions.map((q, i) => (
              <button key={q.ask} type="button" aria-pressed={i === open} onClick={() => setOpen(i)}>{q.ask}</button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
