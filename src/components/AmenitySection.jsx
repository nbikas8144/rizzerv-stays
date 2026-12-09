import { amenities } from '../data/amenitiesData'
import { AmenityCard } from './AmenityCard'

export function AmenitySection() {
  return <section className="section">
    <div className="container-wide">
      <div className="section-heading">
        <div><span className="eyebrow">The little things, taken care of</span><h2>Comfort comes naturally.</h2></div>
        <p className="section-intro">From free Wi-Fi to room service, enjoy thoughtful essentials for a relaxed stay in Bhubaneswar.</p>
      </div>
      <div className="amenity-grid">{amenities.map(([name, Icon]) => <AmenityCard key={name} name={name} icon={Icon} />)}</div>
    </div>
  </section>
}
