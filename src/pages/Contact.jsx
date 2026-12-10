import { useState } from 'react'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { hotel } from '../data/websiteData'
import { whatsappLink } from '../services/bookingService'
import { contactEndpoint, sendContact } from '../services/contactService'
import { validateContact } from '../utils/validation'

const emptyMessage = { name: '', email: '', message: '' }

function ContactForm() {
  const [details, setDetails] = useState(emptyMessage)
  const [feedback, setFeedback] = useState(null)
  const [sending, setSending] = useState(false)

  function update(event) {
    const { name, value } = event.target
    setDetails((current) => ({ ...current, [name]: value }))
    setFeedback(null)
  }

  async function submit(event) {
    event.preventDefault()
    if (sending) return
    const error = validateContact(details)
    if (error) {
      setFeedback({ error })
      return
    }
    setSending(true)
    setFeedback(null)
    try {
      await sendContact(details)
      setDetails(emptyMessage)
      setFeedback({ success: 'Your message was sent to the hotel.' })
    } catch {
      setFeedback({ error: 'Your message could not be sent. Please try again or use the contact details above.' })
    } finally {
      setSending(false)
    }
  }

  return <section className="section contact-form-section">
    <div className="container-wide">
      <h2>Send us a message</h2>
      <form className="form-grid contact-form" onSubmit={submit} noValidate>
        <label className="form-field">Full name<input name="name" autoComplete="name" maxLength={100} value={details.name} onChange={update} required /></label>
        <label className="form-field">Email address<input type="email" name="email" autoComplete="email" maxLength={254} value={details.email} onChange={update} required /></label>
        <label className="form-field form-span">Message<textarea name="message" maxLength={3000} value={details.message} onChange={update} required /></label>
        {feedback?.error && <p className="error-text form-span" role="alert">{feedback.error}</p>}
        {feedback?.success && <p className="form-span" role="status">{feedback.success}</p>}
        <button className="button button-gold" disabled={sending} type="submit">{sending ? 'Sending…' : 'Send message'} <ArrowUpRight /></button>
      </form>
    </div>
  </section>
}

export function Contact() {
  const address = encodeURIComponent(hotel.address)
  const details = [
    [MapPin, 'Our address', hotel.address],
    [Phone, 'Call or WhatsApp', <a href={hotel.phoneHref}>{hotel.phone}</a>],
    [Mail, 'Email our concierge', <a href={'mailto:' + hotel.email}>{hotel.email}</a>],
  ]
  return <>
    <PageHeader eyebrow="We’re here for you" title="Let’s plan your stay."
      description="Planning a stay near SUM Hospital Road in Bhubaneswar? Call or message our team on WhatsApp for room booking enquiries, special requests and directions." />
    <section className="section">
      <div className="container-wide contact-grid">
        <div>
          <span className="eyebrow">Find your way to us</span>
          <h2>Your stay in Bhubaneswar.</h2>
          <p className="section-intro">A comfortable hotel near SUM Hospital Road, in Nuagaon. Contact our team for room availability and local directions.</p>
          {details.map(([Icon, title, value]) => <div className="contact-detail" key={title}>
            <Icon size={18} /><div><strong>{title}</strong>{value}</div>
          </div>)}
          <div className="flex flex-wrap gap-3">
            <a className="button button-gold button-small" href={'https://www.google.com/maps/search/?api=1&query=' + address} target="_blank" rel="noopener noreferrer">
              Get directions <ArrowUpRight />
            </a>
            <a className="button button-small button-outline button-outline-full" href={whatsappLink('Hello, I would like to enquire about room availability at ' + hotel.name + '.')}
              target="_blank" rel="noopener noreferrer">WhatsApp us</a>
          </div>
        </div>
        <iframe className="contact-map" title={hotel.name + ' location in Bhubaneswar'} loading="lazy"
          src={'https://maps.google.com/maps?q=' + address + '&output=embed'} referrerPolicy="strict-origin-when-cross-origin" />
      </div>
    </section>
    {contactEndpoint && <ContactForm />}
  </>
}
