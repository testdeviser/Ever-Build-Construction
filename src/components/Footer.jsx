import { contact, services, socials } from '../content.js'
import { serviceUrl } from '../routes.js'
import Icon from './Icon.jsx'
import Logo from './Logo.jsx'
import { url } from '../base.js'

// A terrace of houses along the top edge: [width, wall height, roof height, lit windows]
const row = [[150, 70, 46, 1], [120, 92, 40, 0], [180, 58, 60, 2], [130, 80, 44, 1], [160, 66, 52, 3], [120, 96, 36, 0], [170, 62, 58, 1], [140, 84, 42, 2], [150, 70, 50, 0], [180, 56, 62, 3], [120, 90, 40, 1], [160, 72, 48, 2]]

function Terrace() {
  let x = 0
  return (
    <svg className="terrace" viewBox="0 0 1780 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {row.map(([w, h, r, lit], i) => {
        const left = x
        x += w
        const top = 150 - h
        return (
          <g key={i} transform={`translate(${left} 0)`}>
            <path className="wall" d={`M0 151V${top}L${w / 2} ${top - r}L${w + 0.5} ${top}V151Z`} />
            <path className="wall" d={`M${w * 0.72} ${top - r * 0.3}V${top - r - 6}H${w * 0.72 + 14}V${top}Z`} />
            {[0, 1].map((n) => (
              <rect key={n} className={lit === 3 || lit === n + 1 ? 'lit' : 'dark'} x={w * (n ? 0.6 : 0.22)} y={top + 14} width={w * 0.18} height="24" rx="2" style={{ '--i': i + n * 3 }} />
            ))}
          </g>
        )
      })}
    </svg>
  )
}

export default function Footer({ nav }) {
  return (
    <footer>
      <Terrace />
      <div className="foot">
        <div className="wrap foot-grid">
          <div><Logo /><p>Building and home improvement across the UK.</p>
            <ul className="socials">
              {socials.map((s) => <li key={s.name}><a href={s.href} target="_blank" rel="noreferrer" aria-label={`${s.name} (opens in a new tab)`} title={s.name}><Icon name={s.icon} /></a></li>)}
            </ul>
          </div>
          <nav aria-label="Footer services">
            <b>Services</b>
            {services.map((s) => <a key={s.id} href={url(serviceUrl(s))}>{s.name}</a>)}
          </nav>
          <nav aria-label="Quick links">
            <b>Quick links</b>
            {nav.map(([href, text]) => <a key={href} href={url(href)}>{text}</a>)}
          </nav>
          <div className="foot-contact">
            <b>Get in touch</b>
            <a className="big" href={contact.phoneHref}>{contact.phone}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </div>
        <div className="wordmark" aria-hidden="true">Ever Build Construction</div>
        <div className="wrap foot-end"><small>© {new Date().getFullYear()} Ever Build Construction</small><a href="#top">Back to the top</a></div>
      </div>
    </footer>
  )
}
