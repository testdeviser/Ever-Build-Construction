// A gable-ended house with an E laid inside it like three courses of brick.
export default function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 2 46 18v28H2V18z" fill="currentColor" />
        <path className="logo-e" d="M13 20h22v5H13zM13 29h16v5H13zM13 38h22v5H13z" />
      </svg>
      <span className="logo-words">
        <b>Ever Build</b>
        <span>Construction</span>
      </span>
    </span>
  )
}
