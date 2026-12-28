import { photo } from '../content.js'
import { serviceUrl } from '../routes.js'
import Icon from './Icon.jsx'
import { url } from '../base.js'

export default function ServiceCard({ service: s, i = 0 }) {
  return (
    <a className="service-card" href={url(serviceUrl(s))} data-in style={{ '--i': i }}>
      <span className="service-photo"><img src={photo(s.image, 900, 620)} alt="" loading="lazy" /><i><Icon name="arrow" /></i></span>
      <b>{s.name}</b>
      <span>{s.text}</span>
    </a>
  )
}
