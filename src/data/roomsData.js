const fullDayRates = (fullDay, threeHours, sixHours) => [
  { label: 'Full Day', caption: 'for full day', amount: fullDay },
  { label: '3 Hours', caption: 'for 3 hours', amount: threeHours },
  { label: '6 Hours', caption: 'for 6 hours', amount: sixHours },
]

export const rooms = [
  {
    id: 'classic-non-ac',
    image: 'images/rooms/classic-non-ac.jpeg',
    name: 'Classic Non-AC Room',
    category: 'Thoughtfully simple',
    description: 'A comfortable retreat with crisp cotton linens, a work desk and an attached bathroom.',
    adults: 2, children: 1, area: 100, bed: 'Queen bed',
    features: ['Ceiling fan', 'Smart LED TV', 'Free Wi-Fi', 'Housekeeping'],
    rates: fullDayRates(1600, 1000, 1300),
    coupon: 200,
  },
  {
    id: 'classic-small-ac',
    image: 'images/rooms/classic-small-ac.jpeg',
    name: 'Classic Small Room (AC)',
    category: 'Air-conditioned comfort',
    description: 'Thoughtfully designed for restful nights, with a dedicated workspace and wood-panelled ceilings.',
    adults: 2, children: 1, area: 100, bed: 'Queen bed',
    features: ['Split AC', 'Work desk', 'Free Wi-Fi', '3 rooms'],
    rates: [{ label: 'Per night', caption: 'per night', amount: 2000 }],
    coupon: 200,
  },
  {
    id: 'deluxe-non-ac',
    image: 'images/rooms/deluxe-non-ac.jpeg',
    name: 'Deluxe Non-AC Room',
    category: 'Thoughtfully simple',
    description: 'More room to unwind, with plush bedding, a padded headboard and a private bathroom.',
    adults: 2, children: 1, area: 180, bed: 'King / double bed',
    features: ['Ceiling fan', 'Blackout curtains', 'Room service', 'Housekeeping'],
    rates: fullDayRates(2000, 1300, 1600),
    coupon: 200,
  },
  {
    id: 'deluxe-ac',
    image: 'images/rooms/deluxe-ac.jpeg',
    name: 'Deluxe AC Room',
    category: 'Air-conditioned comfort',
    description: 'An elegant stay for couples and business travellers, with warm lighting and cooling comfort.',
    adults: 2, children: 1, area: 180, bed: 'King / double bed',
    features: ['Split AC & fan', 'Blackout curtains', 'Room service', '8 rooms'],
    rates: fullDayRates(2600, 1500, 1800),
    coupon: 200,
  },
  {
    id: 'family-twin',
    image: 'images/rooms/family-twin.jpeg',
    name: 'Family Twin Bed Room',
    category: 'Together, comfortably',
    description: 'Space for everyone, with two double beds, timber ceiling accents and air conditioning.',
    adults: 4, children: 2, area: 250, bed: 'Twin double beds',
    features: ['Split AC', 'Power backup', 'Blackout curtains', '1 suite'],
    rates: fullDayRates(4000, 2500, 3000),
    coupon: 500,
  },
]

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0,
})
export const formatTariff = (amount) => currency.format(amount)
