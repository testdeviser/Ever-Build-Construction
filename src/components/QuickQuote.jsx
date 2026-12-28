import { useState } from 'react'
import { services } from '../content.js'
import Button from './Button.jsx'
import Icon from './Icon.jsx'

// The short form in the banner. Its answers carry on into the full quote form further down.
export default function QuickQuote({ at, choose, hold, send }) {
  const [form, setForm] = useState({ postcode: '', phone: '' })
  const set = (e) => { hold(); setForm({ ...form, [e.target.name]: e.target.value }) }
  const submit = (e) => {
    e.preventDefault()
    send(services[at].id, form)
  }

  return (
    <form className="quick" aria-label="Get a free quote" onSubmit={submit} onFocus={hold}>
      <b>Get a free quote</b>
      <div>
        <label>What do you need?
          <span className="quick-pick">
            <Icon name={services[at].id} />
            <select value={at} onChange={(e) => choose(Number(e.target.value))}>
              {services.map((s, i) => <option key={s.id} value={i}>{s.short}</option>)}
            </select>
          </span>
        </label>
        <label>Postcode<input name="postcode" autoComplete="postal-code" placeholder="e.g. M1 2AB" required value={form.postcode} onChange={set} /></label>
        <label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="Your number" required value={form.phone} onChange={set} /></label>
        <Button tone="lime">Get quote</Button>
      </div>
    </form>
  )
}
