import Button from '../components/Button.jsx'
import PageHead from '../components/PageHead.jsx'
import { url } from '../base.js'

export default function Missing() {
  return (
    <PageHead lines={['Nothing built', 'at this address']} text="This page does not exist, or it has moved.">
      <Button href={url('/')}>Back to the homepage</Button>
    </PageHead>
  )
}
