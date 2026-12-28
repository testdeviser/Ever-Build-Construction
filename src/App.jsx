import { useEffect, useState } from 'react'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import { useReveals } from './motion.js'
import About from './pages/About.jsx'
import Blog from './pages/Blog.jsx'
import Contact from './pages/Contact.jsx'
import Guide from './pages/Guide.jsx'
import Home from './pages/Home.jsx'
import Missing from './pages/Missing.jsx'
import Projects from './pages/Projects.jsx'
import Service from './pages/Service.jsx'
import Services from './pages/Services.jsx'
import { usePath } from './router.js'
import { find, nav } from './routes.js'

const views = { home: Home, about: About, services: Services, service: Service, projects: Projects, blog: Blog, guide: Guide, contact: Contact, missing: Missing }

export default function App() {
  const path = usePath()
  const now = find(path)
  const View = views[now.page]
  const [picked, setPicked] = useState([]) // services ticked for the quote, kept from page to page
  const pick = (ids) => setPicked((had) => [...new Set([...had, ...ids])])
  useReveals(path)

  useEffect(() => {
    document.title = now.title
    document.querySelector('meta[name=description]').content = now.text
  }, [now])

  return (
    <>
      <Header now={now} path={path} />
      <main key={path} tabIndex={-1}>
        <View item={now.item} picked={picked} setPicked={setPicked} pick={pick} />
      </main>
      <Footer nav={nav} />
    </>
  )
}
