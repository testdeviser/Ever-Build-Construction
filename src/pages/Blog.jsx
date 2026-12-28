import Button from '../components/Button.jsx'
import Cta from '../components/Cta.jsx'
import GuideCard from '../components/GuideCard.jsx'
import PageHead from '../components/PageHead.jsx'
import { guides, photo, services } from '../content.js'
import { guideUrl } from '../routes.js'
import { url } from '../base.js'

export default function Blog() {
  const [first, ...rest] = guides
  return (
    <>
      <PageHead
        trail={[[null, 'Blog']]}
        lines={['Read up before', 'you build']}
        text="Short, plain guides to the questions that come up before most jobs."
      />
      <section className="posts wrap" aria-label="Guides">
        <article className="lead-post" data-in>
          <img src={photo(first.image, 1200, 900)} alt={first.alt} />
          <div>
            <span>{services.find((s) => s.id === first.service).name}</span>
            <h2><a href={url(guideUrl(first))}>{first.title}</a></h2>
            <p>{first.intro}</p>
            <Button tone="lime" href={url(guideUrl(first))}>Read the guide</Button>
          </div>
        </article>
        <div className="three">{rest.map((g, i) => <GuideCard key={g.slug} guide={g} i={i} />)}</div>
      </section>
      <Cta />
    </>
  )
}
