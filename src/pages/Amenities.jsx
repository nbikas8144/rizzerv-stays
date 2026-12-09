import { AmenitySection } from '../components/AmenitySection'
import { CouponBand } from '../components/CouponBand'
import { OfferSlider } from '../components/OfferSlider'
import { PageHeader } from '../components/PageHeader'

export function Amenities() {
  return <>
    <PageHeader eyebrow="Thoughtful essentials" title="Everything for an easy stay."
      description="Comfortable rooms, friendly hospitality and everyday conveniences. Amenities vary by room category; choose the room that’s right for you." />
    <AmenitySection />
    <CouponBand />
    <OfferSlider />
  </>
}
