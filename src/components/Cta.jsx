import { contact, photo } from '../content.js'
import Button from './Button.jsx'
import Icon from './Icon.jsx'
import { url } from '../base.js'

const promises = ['Free quote', 'Small jobs welcome', 'Six services, one team']

// A short street: two finished homes and an empty plot that leads to the quote form (`to`).
export default function Cta({ to = '/contact' }) {
  return (
    <section className="cta">
      <div className="cta-text" data-in>
        <h2>The next house on the street <span className="mark">could be yours</span></h2>
        <p className="lead">One room, a new roof or the whole house. Tell us what you want to change and we will take it from there.</p>
        <div className="cta-go">
          <Button tone="lime" href={url(to)}>Get a free quote</Button>
          <a className="call-link" href={contact.phoneHref}><span className="ring"><Icon name="phone" /></span><span>Talk to us<b>{contact.phone}</b></span></a>
        </div>
        <ul>{promises.map((p) => <li key={p}><Icon name="tick" />{p}</li>)}</ul>
      </div>
      <div className="street">
        <div className="plot" data-in style={{ '--i': 1 }}><img src={photo('1732721176814-c0bc82db3971', 640, 960)} alt="Red brick Georgian house front" loading="lazy" /></div>
        <a className="plot yours" href={url(to)} data-in style={{ '--i': 2 }}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M50 3.600 94.500 19.600V101M50 3.600 5.500 19.600V101" /></svg>
          <i /><b>Your project here</b>
        </a>
        <div className="plot" data-in style={{ '--i': 3 }}><img src={photo('1732983989209-ae2fa3d1a9fc', 640, 960)} alt="Brick houses along a street" loading="lazy" /></div>
      </div>
    </section>
  )
}
