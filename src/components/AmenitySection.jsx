import { amenities } from '../data/amenitiesData'
import { AmenityCard } from './AmenityCard'

export function AmenitySection() {
  return <section className="section">
    <div className="container-wide">
      <div className="section-heading">
        <div><span className="eyebrow">The little things, taken care of</span><h2>Comfort comes naturally.</h2></div>
        <p className="section-intro">Park at the hotel, enquire about meals from our in-house kitchen, or arrange a paid cab or tour package in Bhubaneswar.</p>
      </div>
      <div className="amenity-grid">{amenities.map(([name, Icon]) => <AmenityCard key={name} name={name} icon={Icon} />)}</div>
    </div>
  </section>
}
