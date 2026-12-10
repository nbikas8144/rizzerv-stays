import { AmenitySection } from '../components/AmenitySection'
import { CouponBand } from '../components/CouponBand'
import { MonthlyOffers } from '../components/MonthlyOffers'
import { PageHeader } from '../components/PageHeader'

export function Amenities() {
  return <>
    <PageHeader eyebrow="Thoughtful essentials" title="Everything for an easy stay."
      description="Explore parking, our in-house kitchen, paid cab service, tour packages and free Wi-Fi at our hotel in Bhubaneswar." />
    <AmenitySection />
    <CouponBand />
    <MonthlyOffers />
  </>
}
