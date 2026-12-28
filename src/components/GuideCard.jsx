import { photo, services } from '../content.js'
import { guideUrl } from '../routes.js'
import Icon from './Icon.jsx'
import { url } from '../base.js'

export default function GuideCard({ guide: g, i = 0 }) {
  return (
    <a className="guide" href={url(guideUrl(g))} data-in style={{ '--i': i }}>
      <span className="guide-photo"><img src={photo(g.image, 760, 600)} alt="" loading="lazy" /></span>
      <span className="guide-meta">{services.find((s) => s.id === g.service).name}</span>
      <b>{g.title}</b>
      <span className="guide-read">Read the guide<Icon name="arrow" /></span>
    </a>
  )
}
