import Icon from '../components/Icon.jsx'
import PageHead from '../components/PageHead.jsx'
import Questions from '../components/Questions.jsx'
import Quote from '../components/Quote.jsx'
import { contact } from '../content.js'

export default function Contact({ picked, setPicked, pick }) {
  const ways = (
    <ul className="ways">
      <li><a href={contact.phoneHref}><Icon name="phone" /><span>Call us<b>{contact.phone}</b></span></a></li>
      <li><a href={`mailto:${contact.email}`}><Icon name="mail" /><span>Email us<b>{contact.email}</b></span></a></li>
    </ul>
  )
  return (
    <>
      <PageHead
        trail={[[null, 'Contact us']]}
        lines={['Let’s talk about', 'your home']}
        text="Fill in the form for a free quote, or get in touch in the way that suits you."
        aside={ways}
      />
      <Quote picked={picked} setPicked={setPicked} />
      <Questions pick={pick} />
    </>
  )
}
