import { rooms } from './roomsData.js'
import { footerLinks, hotel, navigation } from './websiteData.js'

export const siteUrl = hotel.websiteUrl

const hotelPhoto = '/images/hero/property-preview.webp'
const receptionPhoto = '/images/gallery/reception.webp'
const defaultShareImage = {
  url: siteUrl + hotelPhoto,
  alt: 'Guest room at ' + hotel.name + ' in Nuagaon, Bhubaneswar',
  width: 1280,
  height: 720,
}

const pages = {
  '/': [
    'Hotel Near SUM Hospital Road, Bhubaneswar',
    `${hotel.name} is a budget hotel in Nuagaon, Bhubaneswar, near SUM Hospital Road. Explore affordable AC, non-AC and family rooms for short or full-day stays.`,
  ],
  '/rooms': [
    'Affordable AC & Family Rooms in Bhubaneswar',
    `Compare AC, non-AC and family hotel rooms at ${hotel.name} in Bhubaneswar. See 3-hour, 6-hour and full-day rates and enquire on WhatsApp.`,
  ],
  '/about': [
    'Business Hotel & Corporate Stays in Bhubaneswar',
    `Plan corporate accommodation at ${hotel.name} in Nuagaon, Bhubaneswar, with free Wi-Fi and monthly stay packages for 5, 10 or 15 bookings.`,
  ],
  '/services': [
    'Hotel with Parking & Free Wi-Fi in Bhubaneswar',
    `See the facilities at ${hotel.name} in Bhubaneswar, including car and two-wheeler parking, free Wi-Fi, room service and an in-house kitchen.`,
  ],
  '/gallery': [
    'Hotel Room & Reception Photos in Bhubaneswar',
    `View photos of the guest rooms, reception and lounge at ${hotel.name} in Nuagaon, Bhubaneswar, near SUM Hospital Road.`,
  ],
  '/contact': [
    'Hotel Room Booking Enquiries in Bhubaneswar',
    `Contact ${hotel.name} for room availability and booking enquiries near SUM Hospital Road. Find our Nuagaon address, directions, phone and WhatsApp.`,
  ],
  '/privacy': [
    'Privacy Policy',
    `Learn how ${hotel.name} handles booking enquiry details, preferences and third-party services.`,
  ],
  '/terms': [
    'Booking Terms & Conditions',
    `Read the room tariffs, food coupon conditions and booking confirmation terms at ${hotel.name}.`,
  ],
  '/cancellation': [
    'Cancellation & Booking Changes',
    `Find out how to contact ${hotel.name} about cancelling or changing a hotel booking.`,
  ],
}

const normalisePath = (pathname) => pathname.replace(/\/+$/, '') || '/'
const canonicalUrl = (path) => siteUrl + (path === '/' ? '/' : path + '/')

export function getPageSeo(pathname) {
  const path = normalisePath(pathname)
  const page = Object.hasOwn(pages, path) ? pages[path] : null

  return {
    title: (page?.[0] ?? 'Page unavailable') + ' | ' + hotel.name,
    description: page?.[1] ?? `Explore rooms and hotel information at ${hotel.name} in Bhubaneswar.`,
    canonical: page ? canonicalUrl(path) : null,
    robots: page ? 'index,follow,max-image-preview:large' : 'noindex,follow',
    image: defaultShareImage,
  }
}

export function getSeoMetaTags({ title, description, canonical, robots, image }) {
  return [
    ['name', 'description', description],
    ['name', 'robots', robots],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:url', canonical],
    ['property', 'og:type', 'website'],
    ['property', 'og:site_name', hotel.name],
    ['property', 'og:locale', 'en_IN'],
    ['property', 'og:image', image.url],
    ['property', 'og:image:alt', image.alt],
    ['property', 'og:image:width', String(image.width)],
    ['property', 'og:image:height', String(image.height)],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', description],
    ['name', 'twitter:image', image.url],
    ['name', 'twitter:image:alt', image.alt],
  ]
}

const hotelId = siteUrl + '/#hotel'
const amenities = [
  'Free Wi-Fi', 'Car parking', 'Two-wheeler parking', 'Air-conditioned rooms', 'Family rooms',
  'Room service', 'Daily housekeeping', 'In-house kitchen', 'Smart LED TV', 'Power backup',
]

const hotelSchema = {
  '@type': 'Hotel',
  '@id': hotelId,
  name: hotel.name,
  slogan: hotel.tagline,
  description: pages['/'][1],
  url: canonicalUrl('/'),
  image: [defaultShareImage.url, siteUrl + receptionPhoto],
  telephone: hotel.phoneHref.slice('tel:'.length),
  address: {
    '@type': 'PostalAddress',
    streetAddress: hotel.streetAddress,
    addressLocality: hotel.locality,
    addressRegion: hotel.region,
    addressCountry: hotel.countryCode,
  },
  amenityFeature: amenities.map((name) => ({
    '@type': 'LocationFeatureSpecification', name, value: true,
  })),
  containsPlace: rooms.map((room) => ({
    '@type': 'HotelRoom',
    name: room.name,
    description: room.description,
    floorSize: { '@type': 'QuantitativeValue', value: room.area, unitCode: 'FTK', unitText: 'square feet' },
    image: siteUrl + '/' + room.photos[0].path,
    additionalProperty: {
      '@type': 'PropertyValue',
      name: 'Stay durations',
      value: room.rates.map(({ label }) => label).join(', '),
    },
  })),
  potentialAction: {
    '@type': 'CommunicateAction',
    name: 'Enquire about room availability',
    target: canonicalUrl('/contact'),
  },
}

const websiteSchema = {
  '@type': 'WebSite',
  '@id': siteUrl + '/#website',
  name: hotel.name,
  url: canonicalUrl('/'),
  inLanguage: 'en-IN',
  publisher: { '@id': hotelId },
}

const labels = new Map([...footerLinks, ...navigation].map(([label, pathname]) => [pathname, label]))

export function getPageStructuredData(pathname) {
  const path = normalisePath(pathname)
  if (!Object.hasOwn(pages, path)) return null

  const graph = path === '/' ? [websiteSchema, hotelSchema] : [{
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: canonicalUrl('/') },
      { '@type': 'ListItem', position: 2, name: labels.get(path), item: canonicalUrl(path) },
    ],
  }]
  if (path === '/rooms' || path === '/contact') graph.push(hotelSchema)

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
}
