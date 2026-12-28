import Icon from './Icon.jsx'

export default function Button({ tone = '', children, ...props }) {
  const Tag = props.href ? 'a' : 'button'
  return (
    <Tag className={`btn ${tone}`} {...props}>
      <span>{children}</span>
      <i><Icon name="arrow" /><Icon name="arrow" /></i>
    </Tag>
  )
}
