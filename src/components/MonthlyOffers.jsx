import { ArrowUpRight, Ticket } from 'lucide-react'
import { formatTariff } from '../data/roomsData'
import { monthlyOffers } from '../data/websiteData'
import { offerEnquiry } from '../services/bookingService'

export function MonthlyOffers() {
  return <section className="offer-band" id="monthly-booking">
    <div className="container-wide">
      <div className="offer-head">
        <h2>Monthly Booking Packages</h2>
        <span className="offer-badge">Up to 20% off + ₹3,000 food coupon</span>
      </div>
      <div className="monthly-offer-grid">
        {monthlyOffers.map((offer) => <article className="offer-card" key={offer.count}>
          <h3>{offer.count} Bookings</h3>
          <div className="offer-benefits">
            <strong>{offer.discount}% OFF</strong>
            <span><Ticket size={16} aria-hidden="true" />+ {formatTariff(offer.foodCoupon)} Food Coupon</span>
          </div>
          <p>{offer.description}</p>
          <a className="button button-gold offer-book" href={offerEnquiry(offer)} target="_blank" rel="noopener noreferrer"
            aria-label={'Enquire about the ' + offer.count + '-booking package'}>Enquire on WhatsApp <ArrowUpRight /></a>
        </article>)}
      </div>
    </div>
  </section>
}
