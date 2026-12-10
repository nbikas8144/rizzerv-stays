import { hotel } from "./websiteData.js";

export const siteUrl = "https://rizzervstays.com";

export const socialImage = siteUrl + "/images/hero/property-preview.webp";

const pages = {
	"/": [
		"Budget Hotel Near SUM Hospital, Bhubaneswar",
		`Book affordable AC, non-AC and family rooms at ${hotel.name}
    in Nuagaon, near SUM Hospital, Bhubaneswar.
    Enjoy flexible stays, free Wi-Fi and parking.`,
	],

	"/rooms": [
		"Affordable AC, Non-AC & Family Rooms in Bhubaneswar",
		`Explore affordable hotel rooms near SUM Hospital at
    ${hotel.name}. Choose from AC, non-AC and family rooms
    with 3-hour, 6-hour and full-day stay options.`,
	],

	"/about": [
		"Business Hotel & Corporate Stay in Bhubaneswar",
		`Discover ${hotel.name}, a comfortable hotel in Nuagaon,
    Bhubaneswar, offering business accommodation,
    corporate stays and monthly booking packages.`,
	],

	"/services": [
		"Hotel with Free Wi-Fi, Parking & Room Service",
		`Enjoy free Wi-Fi, car and two-wheeler parking,
    room service and an in-house kitchen at ${hotel.name},
    near SUM Hospital, Bhubaneswar.`,
	],

	"/gallery": [
		"Hotel Room Photos in Bhubaneswar",
		`Explore real photographs of AC rooms, non-AC rooms,
    family rooms, bathrooms, reception and hotel interiors
    at ${hotel.name} in Nuagaon, Bhubaneswar.`,
	],

	"/contact": [
		"Hotel Room Booking Near SUM Hospital, Bhubaneswar",
		`Contact ${hotel.name} for affordable hotel room
    booking enquiries near SUM Hospital in Bhubaneswar.
    Get directions or enquire through phone and WhatsApp.`,
	],

	"/privacy": [
		"Privacy Policy",
		`Learn how ${hotel.name} handles your booking enquiry
    information, preferences and third-party services.`,
	],

	"/terms": [
		"Booking Terms & Conditions",
		`Read room tariffs, booking conditions, food coupon
    eligibility and reservation confirmation terms
    at ${hotel.name}.`,
	],

	"/cancellation": [
		"Cancellation & Booking Changes",
		`Find information about hotel booking cancellations,
    date changes and applicable refund terms
    at ${hotel.name}.`,
	],
};

// Remove unnecessary whitespace from descriptions

function cleanText(text) {
	return text.replace(/\s+/g, " ").trim();
}

// Generate individual page SEO

export function getPageSeo(pathname) {
	const path = pathname.replace(/\/+$/, "") || "/";

	const page = Object.hasOwn(pages, path) ? pages[path] : null;

	if (!page) {
		return {
			title: "Page unavailable | " + hotel.name,
			description:
				"Explore rooms and hotel information at " +
				hotel.name +
				" in Bhubaneswar.",
			canonical: null,
			robots: "noindex, follow",
			image: socialImage,
		};
	}

	return {
		title: page[0] + " | " + hotel.name,

		description: cleanText(page[1]),

		canonical: siteUrl + (path === "/" ? "/" : path + "/"),

		robots: "index, follow, max-image-preview:large",

		image: socialImage,

		ogType: "website",

		locale: "en_IN",

		siteName: hotel.name,

		twitterCard: "summary_large_image",
	};
}

// Hotel amenities

const amenities = [
	"Free Wi-Fi",
	"Car Parking",
	"Two-Wheeler Parking",
	"Air-Conditioned Rooms Available",
	"Family Rooms",
	"Room Service",
	"Housekeeping",
	"In-House Kitchen",
	"Smart LED TV Available",
];

// Hotel structured data

export const hotelSchema = {
	"@context": "https://schema.org",

	"@type": "Hotel",

	"@id": siteUrl + "/#hotel",

	name: hotel.name,

	slogan: hotel.tagline,

	description: `Affordable hotel accommodation near SUM Hospital
    in Nuagaon, Bhubaneswar, offering AC, non-AC,
    family rooms and flexible stay options.`
		.replace(/\s+/g, " ")
		.trim(),

	url: siteUrl + "/",

	image: [socialImage, siteUrl + "/images/gallery/reception.webp"],

	telephone: hotel.phoneHref.replace(/^tel:/i, ""),

	currenciesAccepted: "INR",

	address: {
		"@type": "PostalAddress",
		streetAddress: hotel.streetAddress,
		addressLocality: "Bhubaneswar",
		addressRegion: "Odisha",
		addressCountry: "IN",
	},

	amenityFeature: amenities.map((name) => ({
		"@type": "LocationFeatureSpecification",
		name,
		value: true,
	})),
};

// Website structured data

export const websiteSchema = {
	"@context": "https://schema.org",

	"@type": "WebSite",

	"@id": siteUrl + "/#website",

	name: hotel.name,

	url: siteUrl + "/",

	inLanguage: "en-IN",

	publisher: {
		"@id": siteUrl + "/#hotel",
	},
};
