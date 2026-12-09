import { PageHeader } from '../components/PageHeader'
import { hotel } from '../data/websiteData'
import { whatsappLink } from '../services/bookingService'

const policies = {
  privacy: {
    eyebrow: 'Your information',
    title: 'Privacy policy',
    description: 'Information about the personal details you share when enquiring about a stay.',
    sections: [
      ['Booking enquiries', 'The form prepares your name, contact details, room selection, dates, guest count and requests for sending to the hotel through WhatsApp. This website does not save booking enquiry details to an online database. Our hotel team receives the details when you send your message.'],
      ['Sound preferences', 'Your browser stores your welcome-sound preference locally. A session preference prevents the welcome repeating during navigation. Browser speech is optional and does not block access to the site.'],
      ['Third-party services', 'WhatsApp handles the booking conversation under its own privacy terms. Embedded Google Maps and fonts loaded from Google may make requests to Google. You can contact the hotel directly by phone or email instead.'],
      ['Contact', <>For privacy enquiries about information shared with our team, email <a href={'mailto:' + hotel.email}>{hotel.email}</a>.</>],
    ],
  },
  terms: {
    eyebrow: 'Before your stay',
    title: 'Terms & conditions',
    description: 'Please confirm the details of your stay with our hotel team before making travel or payment arrangements.',
    sections: [
      ['Booking confirmation', 'Submitting the booking form or sending a WhatsApp message is an enquiry, not a confirmed reservation. Hotel staff must confirm room availability, dates and the final booking terms.'],
      ['Tariffs & stay duration', 'Published rates apply to the selected room and duration. Nightly rates are shown per night. Please ask the hotel team to confirm the total for multiple nights, any taxes or extra charges, check-in and check-out times, payment arrangements and guest requirements.'],
      ['Food coupons', 'Classic rooms include a ₹200 food coupon, Deluxe rooms ₹300 and the Family suite ₹500. Coupons are for same-day use and subject to hotel terms; ask our team about redemption before booking.'],
      ['Special requests', 'Special requests are subject to hotel confirmation. Room photographs show the actual property; individual room layouts and features can vary.'],
    ],
  },
  cancellation: {
    eyebrow: 'When plans change',
    title: 'Cancellation & changes',
    description: 'Get in touch with the hotel team if you need to change or cancel your stay.',
    sections: [
      ['Confirm your reservation terms', 'Cancellation deadlines, any applicable charges and refund eligibility must be confirmed with the hotel team when your reservation is made. No fixed refund policy is published here because the hotel has not supplied those terms.'],
      ['Request a change or cancellation', 'Send your guest name, booking details and requested change to the hotel on WhatsApp. The hotel team will confirm the outcome; sending a request does not automatically cancel a confirmed reservation.'],
    ],
  },
}

export function Policy({ type }) {
  const { sections, ...header } = policies[type]
  return <>
    <PageHeader {...header} />
    <section className="section">
      <div className="container-wide policy">
        {sections.map(([heading, content]) => <section key={heading}>
          <h2>{heading}</h2>
          <p>{content}</p>
        </section>)}
        {type === 'cancellation' && <a className="button button-small button-gold mt-6"
          href={whatsappLink('Hello Rizzerv Stays, I would like help changing or cancelling my reservation.')}
          target="_blank" rel="noopener noreferrer">Contact our team</a>}
      </div>
    </section>
  </>
}
