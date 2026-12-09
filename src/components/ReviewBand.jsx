import { ArrowUpRight } from 'lucide-react'
import { feedbackLink } from '../services/bookingService'

export function ReviewBand() {
  return <section className="review-band">
    <div className="container-wide">
      <span className="eyebrow">Your experience matters</span>
      <h2>A stay worth sharing.</h2>
      <p>Stayed with us? We would love to hear about your experience.</p>
      <a className="button button-small button-outline button-outline-full" href={feedbackLink} target="_blank" rel="noopener noreferrer">Share your experience <ArrowUpRight /></a>
    </div>
  </section>
}
