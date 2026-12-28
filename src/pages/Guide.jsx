import Button from '../components/Button.jsx'
import GuideCard from '../components/GuideCard.jsx'
import Icon from '../components/Icon.jsx'
import { guides, photo, services } from '../content.js'
import { serviceUrl } from '../routes.js'
import { url } from '../base.js'

export default function Guide({ item: g, pick }) {
  const s = services.find((x) => x.id === g.service)
  return (
    <>
      <article className="post" id="top">
        <header className="post-top">
          <div>
            <nav className="trail" aria-label="Breadcrumb"><a href={url('/')}>Home</a><a href={url('/blog')}>Blog</a><span aria-current="page">{s.name}</span></nav>
            <h1>{g.title}</h1>
            <p className="lead">{g.intro}</p>
          </div>
          <img src={photo(g.image, 1200, 900)} alt={g.alt} />
        </header>
        <div className="post-body wrap">
          <nav aria-label="In this guide">
            <b>In this guide</b>
            <ol>{g.parts.map(([t], i) => <li key={t}><a href={`#part-${i + 1}`}>{t}</a></li>)}</ol>
          </nav>
          <div className="post-parts">
            {g.parts.map(([t, p], i) => <section key={t} id={`part-${i + 1}`}><h2>{t}</h2><p>{p}</p></section>)}
            {g.rules && <p className="post-note">Planning rules differ across the UK, so check with your council before work starts.</p>}
          </div>
          <aside>
            <Icon name={s.id} />
            <b>Planning something like this?</b>
            <p>Tell us what you have in mind and we will talk it through.</p>
            <Button href={url('/contact')} onClick={() => pick([s.id])}>Ask us about it</Button>
            <a className="more" href={url(serviceUrl(s))}>{s.name}<Icon name="arrow" /></a>
          </aside>
        </div>
      </article>
      <section className="related wrap">
        <div className="head" data-in><h2>Read <span className="mark">next</span></h2><a className="more" href={url('/blog')}>All guides<Icon name="arrow" /></a></div>
        <div className="three">{guides.filter((x) => x !== g).map((x, i) => <GuideCard key={x.slug} guide={x} i={i} />)}</div>
      </section>
    </>
  )
}
