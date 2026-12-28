import Button from '../components/Button.jsx'
import Cta from '../components/Cta.jsx'
import Icon from '../components/Icon.jsx'
import PageHead from '../components/PageHead.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import { contact, details, photo, services } from '../content.js'
import { url } from '../base.js'

export default function Service({ item: s, pick }) {
  const d = details[s.id]
  const [a, b] = s.name.split('& ')

  return (
    <>
      <PageHead
        trail={[['/services', 'Services'], [null, s.name]]}
        lines={[`${a}&`, b]}
        text={s.text}
        image={photo(s.image, 1100, 1000)}
        alt={s.alt}
      >
        <div className="actions">
          <Button href={url('/contact')} onClick={() => pick([s.id])}>Get a free quote</Button>
          <a className="call-link" href={contact.phoneHref}><span className="ring"><Icon name="phone" /></span><span>Talk to us<b>{contact.phone}</b></span></a>
        </div>
      </PageHead>

      <section className="covers wrap">
        <img src={photo(d.image, 1000, 1000)} alt={d.alt} loading="lazy" data-in />
        <div data-in>
          <h2>What it covers</h2>
          <ul>
            {d.covers.map(([t, p]) => <li key={t}><span><Icon name="tick" /></span><div><h3>{t}</h3><p>{p}</p></div></li>)}
          </ul>
        </div>
      </section>

      <section className="know">
        <div className="know-ready" data-in>
          <h2>Have this to hand</h2>
          <p>It helps us give you a useful answer the first time we talk.</p>
          <ul>{d.ready.map((t) => <li key={t}><Icon name="tick" />{t}</li>)}</ul>
          <Button href={url('/contact')} onClick={() => pick([s.id])}>Tell us about it</Button>
        </div>
        <div data-in>
          <h2>Good to know first</h2>
          <dl>{d.know.map(([t, p]) => <div key={t}><dt>{t}</dt><dd>{p}</dd></div>)}</dl>
        </div>
      </section>

      <section className="related wrap">
        <div className="head" data-in>
          <h2>Our other <span className="mark">services</span></h2>
          <a className="more" href={url('/services')}>See all services<Icon name="arrow" /></a>
        </div>
        <div className="five">
          {services.filter((x) => x !== s).map((x, i) => <ServiceCard key={x.id} service={x} i={i} />)}
        </div>
      </section>
      <Cta />
    </>
  )
}
