import { coupons } from '../data/websiteData'
import { formatTariff } from '../data/roomsData'

export function CouponBand() {
  return <section className="coupon-band">
    <div className="container-wide coupon-inner">
      <div>
        <span className="eyebrow text-gold">A little extra, on us</span>
        <h2>Enjoy more<br />with every stay.</h2>
        <p className="coupon-terms">Food coupons valid for same-day use.<br />Subject to hotel terms.</p>
      </div>
      {coupons.map(([amount, name]) => <div className="coupon-value" key={name}>
        <strong>{formatTariff(amount)}</strong>
        <p>{name}</p>
        <span className="coupon-terms">Food coupon</span>
      </div>)}
    </div>
  </section>
}
