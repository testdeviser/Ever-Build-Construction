import { contact, photo, services } from '../content.js'
import Button from './Button.jsx'
import Icon from './Icon.jsx'

const promises = ['Costs set out in writing', 'Updates while the work moves along', 'A walk-round together before we finish']

export default function About() {
  return (
    <section className="about wrap" id="about">
      <div className="tile about-photo" data-in>
        <img src={photo('1635424709870-cdc6e64f0e20', 900, 1300)} alt="Two roofers in hi-vis tops measuring along a roof together" loading="lazy" />
        <p>Different trades, working to one plan.</p>
      </div>
      <div className="about-head" data-in>
        <h2>Your roof, kitchen and garden belong to the same house. So should the people working on them.</h2>
        <Button href="#process">See how we work</Button>
      </div>
      <div className="tile about-six" data-in>
        <strong>6</strong>
        <p>services under one roof</p>
        <div>{services.map((s) => <a key={s.id} href={`#${s.id}`} aria-label={s.name} title={s.name}><Icon name={s.id} /></a>)}</div>
      </div>
      <a className="tile about-one" href={contact.phoneHref} data-in>
        <strong>1</strong>
        <p>team to call, for all of it</p>
        <b>{contact.phone}</b>
      </a>
      <div className="tile about-list" data-in>
        <h3>What you can expect</h3>
        <ul>{promises.map((p) => <li key={p}><span><Icon name="tick" /></span>{p}</li>)}</ul>
      </div>
    </section>
  )
}
