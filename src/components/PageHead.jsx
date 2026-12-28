import { url } from '../base.js'

// The top of every inner page: breadcrumb, two-line title and, when given, a photo in our house shape.
export default function PageHead({ trail = [], lines: [a, b], text, image, alt = '', aside, children }) {
  return (
    <section className={`page-top${image ? ' with-photo' : aside ? '' : ' plain'}`} id="top">
      <div className="page-copy">
        <nav className="trail" aria-label="Breadcrumb">
          <a href={url('/')}>Home</a>
          {trail.map(([href, name]) => (href ? <a key={name} href={url(href)}>{name}</a> : <span key={name} aria-current="page">{name}</span>))}
        </nav>
        <h1><span>{a}</span> <span className="mark">{b}</span></h1>
        {text && <p className="lead">{text}</p>}
        {children}
      </div>
      {image && (
        <div className="page-house">
          <svg width="0" height="0" aria-hidden="true">
            <clipPath id="house" clipPathUnits="objectBoundingBox">
              <path d="M.455 .014Q.5 -.012 .545 .014L.955 .245Q1 .272 1 .32V1H0V.32Q0 .272 .045 .245Z" />
            </clipPath>
          </svg>
          <img src={image} alt={alt} />
        </div>
      )}
      {aside}
    </section>
  )
}
