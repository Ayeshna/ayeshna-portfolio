import { useState } from 'react'
import { LINKS } from './parts'

const FORMSPREE = 'https://formspree.io/f/xredobbg'
const EMPTY = { name: '', email: '', phone: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('idle')
  const set = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  async function submit(e) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(FORMSPREE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error(res.status)
      setStatus('sent')
      setForm(EMPTY)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="contact" id="contact" tabIndex={-1}>
      <div className="contact__say">
        <h2>Let’s talk</h2>
        <p>Tell me about the role or the project. I’m in Manchester and open to relocation.</p>
        <ul>
          <li><a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></li>
          <li><a href="tel:+447741336021">+44 7741 336021</a></li>
          <li><a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={LINKS.cv} target="_blank" rel="noreferrer">CV (PDF)</a></li>
        </ul>
      </div>
      <form className="contact__form" onSubmit={submit}>
        <label>Name<input name="name" autoComplete="name" required value={form.name} onChange={set} /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required value={form.email} onChange={set} /></label>
        <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={set} /></label>
        <label>Message<textarea name="message" rows="5" required value={form.message} onChange={set} /></label>
        <button className="btn" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending' : 'Send message'}
        </button>
        <p role="status" className="contact__status">
          {status === 'sent' && 'Message sent. I’ll reply by email.'}
          {status === 'error' && `The message did not send. Please email ${LINKS.email} instead.`}
        </p>
      </form>
    </section>
  )
}
