import { useState } from 'react'
import { me, contact, photos } from '../data.js'

function Stamp() {
  return (
    <svg className="stamp" viewBox="0 0 270 200" aria-hidden="true">
      <defs>
        <clipPath id="stamp-window"><path d="M130 24H246V148H130Z" /></clipPath>
        <path id="postmark" d="M72 146A44 44 0 1 1 72.1 146" />
      </defs>
      {/* the dots along the edge are the perforations */}
      <path d="M116 10H260V190H116Z" fill="#f7b32b" className="perforation" strokeWidth="11" strokeDasharray="0 18" strokeLinecap="round" />
      <path d="M130 24H246V148H130Z" fill="#ec8f98" />
      <image href={photos.portrait.src} x="112" y="26" width="156" height="156" clipPath="url(#stamp-window)" />
      <path d="M130 24H246V148H130Z" fill="none" stroke="#1d0d14" strokeWidth="4" />
      <text x="188" y="174" textAnchor="middle" className="stamp-name">{me.firstName}</text>
      <g transform="rotate(-10 72 100)"><g className="postmark">
        <circle cx="72" cy="100" r="60" />
        <circle cx="72" cy="100" r="36" />
        <path d="M134 78q14-9 28 0t28 0t28 0M136 98q14-9 28 0t28 0t28 0M134 118q14-9 28 0t28 0t28 0" />
        <text><textPath href="#postmark" startOffset="50%" textAnchor="middle">Kathmandu, Nepal</textPath></text>
        <path className="mark" d="M72 76Q75 97 96 100Q75 103 72 124Q69 103 48 100Q69 97 72 76Z" />
      </g></g>
    </svg>
  )
}

export default function Contact() {
  const [copied, setCopied] = useState('')

  async function copy() {
    try {
      await navigator.clipboard.writeText(me.email)
      setCopied('Email copied')
    } catch {
      setCopied('Select the email to copy it')
    }
    setTimeout(() => setCopied(''), 2500)
  }

  return (
    <footer className="contact" id="contact">
      <div className="wrap">
        <div className="postcard" data-in="">
          <div className="message">
            <h2>{contact.title}</h2>
            <p>{contact.text}</p>
            <div className="actions">
              <a className="button" href={`mailto:${me.email}`}>Email me</a>
              <button className="button light" type="button" onClick={copy}><span aria-live="polite">{copied || 'Copy my email'}</span></button>
            </div>
          </div>
          <div className="address">
            <Stamp />
            <dl>
              <div><dt>Email</dt><dd><a href={`mailto:${me.email}`}>{me.email}</a></dd></div>
              <div><dt>GitHub</dt><dd><a href={`https://${me.github}`}>{me.github.split('/').pop()}</a></dd></div>
              <div><dt>LinkedIn</dt><dd><a href={`https://${me.linkedin}`}>{me.linkedin.split('/').pop()}</a></dd></div>
            </dl>
          </div>
        </div>
      </div>
    </footer>
  )
}
