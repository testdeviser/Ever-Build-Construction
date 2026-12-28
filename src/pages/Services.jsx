import Button from '../components/Button.jsx'
import Cta from '../components/Cta.jsx'
import Icon from '../components/Icon.jsx'
import PageHead from '../components/PageHead.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import { combos, photo, services } from '../content.js'
import { url } from '../base.js'

const byId = (id) => services.find((s) => s.id === id)

export default function Services({ pick }) {
  return (
    <>
      <PageHead
        trail={[[null, 'Services']]}
        lines={['Six services,', 'one team']}
        text="Start with one, or bring several together. Whatever you choose, you deal with the same people from start to finish."
        image={photo('1710883727434-01c65fc14c76', 1100, 1000)}
        alt="Detached brick house with a tiled roof, gables and a double garage"
      >
        <Button href={url('/contact')}>Get a free quote</Button>
      </PageHead>

      <section className="service-list wrap" aria-label="All services">
        {services.map((s, i) => <ServiceCard key={s.id} service={s} i={i % 3} />)}
      </section>

      <section className="combos">
        <div className="head" data-in>
          <h2>Bigger job? <span className="mark">Bring them together</span></h2>
          <p className="lead">Three projects that usually need more than one of our services.</p>
        </div>
        <ul>
          {combos.map((c, i) => (
            <li key={c.title} data-in style={{ '--i': i }}>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <ul>{c.services.map((id) => <li key={id}><Icon name={id} />{byId(id).name}</li>)}</ul>
              <Button href={url('/contact')} onClick={() => pick(c.services)}>Quote for all {c.services.length === 4 ? 'four' : 'three'}</Button>
            </li>
          ))}
        </ul>
      </section>
      <Cta />
    </>
  )
}
