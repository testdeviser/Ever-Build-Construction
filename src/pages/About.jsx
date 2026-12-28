import Button from '../components/Button.jsx'
import Cta from '../components/Cta.jsx'
import PageHead from '../components/PageHead.jsx'
import Process from '../components/Process.jsx'
import { photo, principles } from '../content.js'
import { url } from '../base.js'

export default function About() {
  return (
    <>
      <PageHead
        trail={[[null, 'About']]}
        lines={['One team for', 'the whole house']}
        text="Building, kitchens, roofs, gardens, windows and repairs, planned together and looked after by the same people."
        image={photo('1505798577917-a65157d3320a', 1100, 1000)}
        alt="Tradesperson cutting timber on a mitre saw inside a bright, half-finished room"
      >
        <Button href="#process">See how we work</Button>
      </PageHead>

      <section className="story wrap">
        <div className="story-photos" data-in>
          <img src={photo('1738817628138-b794ed944ed5', 760, 900)} alt="Hands measuring and marking a length of timber" loading="lazy" />
          <img src={photo('1638890928612-affad50d878a', 640, 720)} alt="House extension with new roof joists and folding doors in place" loading="lazy" />
        </div>
        <div data-in>
          <h2>A house is one thing. We treat it that way.</h2>
          <p className="lead">A new kitchen often needs a wall moved. A loft room needs a sound roof. A patio has to meet the back door at the right height.</p>
          <p>When separate firms handle each part, you end up passing messages between them. We offer all six services as one team, so the plan, the order of work and the answers come from one place.</p>
          <p>You do not need a big project to call us. A single leak is as welcome as a full renovation.</p>
          <Button href={url('/services')}>See all six services</Button>
        </div>
      </section>

      <section className="principles">
        <div className="head" data-in><h2>How we like <span className="mark">to work</span></h2><p className="lead">Four habits that keep a job calm, whatever its size.</p></div>
        <ul>
          {principles.map(([t, p], i) => <li key={t} data-in style={{ '--i': i }}><h3>{t}</h3><p>{p}</p></li>)}
        </ul>
      </section>

      <Process />
      <Cta />
    </>
  )
}
