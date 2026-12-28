import { useState } from 'react'
import About from '../components/About.jsx'
import Cta from '../components/Cta.jsx'
import Hero from '../components/Hero.jsx'
import Insights from '../components/Insights.jsx'
import Process from '../components/Process.jsx'
import Projects from '../components/Projects.jsx'
import Questions from '../components/Questions.jsx'
import Quote from '../components/Quote.jsx'
import Reviews from '../components/Reviews.jsx'
import Services from '../components/Services.jsx'

export default function Home({ picked, setPicked, pick }) {
  const [started, setStarted] = useState(null) // answers from the banner form
  const send = (service, answers) => { pick([service]); setStarted({ ...answers }) }

  return (
    <>
      <Hero send={send} />
      <About />
      <Services picked={picked} setPicked={setPicked} />
      <Projects pick={pick} />
      <Cta to="#quote" />
      <Process />
      <Reviews />
      <Questions pick={pick} />
      <Quote picked={picked} setPicked={setPicked} started={started} />
      <Insights />
    </>
  )
}
