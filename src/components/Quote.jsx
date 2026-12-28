import { useEffect, useRef, useState } from 'react'
import { contact, services } from '../content.js'
import Button from './Button.jsx'
import Icon from './Icon.jsx'

const empty = { name: '', phone: '', email: '', postcode: '', details: '' }

export default function Quote({ picked, setPicked, started }) {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('')
  const name = useRef(null)

  // Carry on from the banner form: keep its answers and go to the first empty field.
  useEffect(() => {
    if (!started) return
    setForm((f) => ({ ...f, ...started }))
    const small = window.matchMedia('(max-width: 900px)').matches
    if (small) name.current.scrollIntoView({ block: 'center' })
    else name.current.closest('section').scrollIntoView()
    name.current.focus({ preventScroll: true })
  }, [started])

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const toggle = (id) =>
    setPicked(picked.includes(id) ? picked.filter((p) => p !== id) : [...picked, id])
  const chosen = services.filter((s) => picked.includes(s.id))

  // No backend yet: this drafts an email. Swap for a POST once an endpoint exists.
  const submit = (e) => {
    e.preventDefault()
    if (!chosen.length) {
      setStatus('Choose at least one service so we know who should reply.')
      return
    }
    const body = [
      `Services: ${chosen.map((s) => s.name).join(', ')}`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `Postcode: ${form.postcode}`,
      '',
      form.details,
    ].join('\n')
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent('Quote request')}&body=${encodeURIComponent(body)}`
    setStatus('Your email app should now be open with these details filled in. Press send there to reach us.')
  }

  return (
    <section className="quote" id="quote">
      <div className="quote-grid">
        <div className="quote-side">
          <h2>Tell us about the job. We will take it from there.</h2>
          <div className="ticket" aria-live="polite">
            <b>Your project so far</b>
            {chosen.length ? (
              <ul>{chosen.map((s) => <li key={s.id}><Icon name={s.id} />{s.name}</li>)}</ul>
            ) : (
              <p>Pick a service and it will appear here.</p>
            )}
            <div>
              <span>Name<em>{form.name || 'Not added yet'}</em></span>
              <span>Postcode<em>{form.postcode.toUpperCase() || 'Not added yet'}</em></span>
            </div>
          </div>
          <a className="call-link" href={contact.phoneHref}><Icon name="phone" /><span>Rather talk it through?<b>{contact.phone}</b></span></a>
        </div>
        <form onSubmit={submit}>
          <fieldset>
            <legend>What do you need?</legend>
            <div className="picks">
              {services.map((s) => (
                <label key={s.id}>
                  <input type="checkbox" checked={picked.includes(s.id)} onChange={() => toggle(s.id)} />
                  <span><Icon name={s.id} />{s.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="fields">
            <label>Full name<input ref={name} name="name" autoComplete="name" required value={form.name} onChange={set} /></label>
            <label>Phone<input name="phone" type="tel" autoComplete="tel" required value={form.phone} onChange={set} /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required value={form.email} onChange={set} /></label>
            <label>Postcode<input name="postcode" autoComplete="postal-code" required value={form.postcode} onChange={set} /></label>
            <label className="full">About the work<textarea name="details" rows="3" value={form.details} onChange={set} /></label>
          </div>
          <div className="send">
            <Button>Email my request</Button>
            <p role="status">{status}</p>
          </div>
        </form>
      </div>
    </section>
  )
}
