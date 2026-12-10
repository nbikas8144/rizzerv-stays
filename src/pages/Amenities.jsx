import { AmenitySection } from '../components/AmenitySection'
import { CouponBand } from '../components/CouponBand'
import { MonthlyOffers } from '../components/MonthlyOffers'
import { PageHeader } from '../components/PageHeader'

export function Amenities() {
  return <>
    <PageHeader eyebrow="Hotel amenities" title="Hotel with parking in Bhubaneswar"
      description="Park a car or two-wheeler at RiZzerv Stay in Nuagaon. Guests can use free Wi-Fi, order room service and ask our team about the in-house kitchen, paid cabs and tour packages." />
    <AmenitySection />
    <CouponBand />
    <MonthlyOffers />
  </>
}
