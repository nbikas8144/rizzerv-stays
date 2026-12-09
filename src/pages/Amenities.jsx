import { AmenitySection } from '../components/AmenitySection'
import { CouponBand } from '../components/CouponBand'
import { OfferSlider } from '../components/OfferSlider'
import { PageHeader } from '../components/PageHeader'

export function Amenities() {
  return <>
    <PageHeader eyebrow="Thoughtful essentials" title="Everything for an easy stay."
      description="Enjoy free Wi-Fi, room service and daily housekeeping at our hotel in Bhubaneswar. Compare room types for air conditioning and other amenities." />
    <AmenitySection />
    <CouponBand />
    <OfferSlider />
  </>
}
