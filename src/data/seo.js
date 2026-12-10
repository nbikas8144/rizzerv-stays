import { hotel } from "./websiteData.js";

export const siteUrl = "https://rizzervstays.com";
export const socialImage = siteUrl + "/images/hero/property-preview.webp";

const pages = {
	"/": [
		"Budget Friendly Hotel near Sum Hospital, Nuagaon",
		hotel.name +
			" is a hotel in Nuagaon, Bhubaneswar, near SUM Hospital Road. Find AC, non-AC and family rooms for short or full-day stays.",
	],
	"/": [
		"Hotel Near SUM Hospital Road, Bhubaneswar",
		hotel.name +
			" is a hotel in Nuagaon, Bhubaneswar, near SUM Hospital Road. Find AC, non-AC and family rooms for short or full-day stays.",
	],
	"/rooms": [
		"Hourly & Family Hotel Rooms in Bhubaneswar",
		"Compare 3-hour, 6-hour and full-day room rates at " +
			hotel.name +
			" in Bhubaneswar. See AC, non-AC and family twin-bed options.",
	],
	"/about": [
		"Hotel for Business Travellers in Bhubaneswar",
		"Plan business and corporate stays at " +
			hotel.name +
			" in Nuagaon, Bhubaneswar, with free Wi-Fi and packages for 5, 10 or 15 monthly bookings.",
	],
	"/services": [
		"Hotel with Parking in Bhubaneswar",
		"Find car and two-wheeler parking, free Wi-Fi, room service and an in-house kitchen at " +
			hotel.name +
			" in Bhubaneswar.",
	],
	"/gallery": [
		"Hotel Photos | Rooms & Reception in Bhubaneswar",
		"See photos of the rooms, lounge and reception at " +
			hotel.name +
			" in Nuagaon, Bhubaneswar.",
	],
	"/contact": [
		"Hotel Booking Enquiries & Directions in Nuagaon, Bhubaneswar",
		"Find " +
			hotel.name +
			" near SUM Hospital Road in Nuagaon, Bhubaneswar. Get directions, call the hotel or enquire about rooms on WhatsApp.",
	],
	"/privacy": [
		"Privacy Policy",
		"How " +
			hotel.name +
			" handles your room booking enquiry details, sound preferences and third-party WhatsApp and Maps services.",
	],
	"/terms": [
		"Booking Terms & Conditions",
		"Read booking enquiry terms, room tariffs, food coupon conditions and the confirmation process at " +
			hotel.name +
			".",
	],
	"/cancellation": [
		"Cancellation & Booking Changes",
		"Contact " +
			hotel.name +
			" for cancellations, date changes and refund terms for your hotel reservation.",
	],
};

export function getPageSeo(pathname) {
	const path = pathname.replace(/\/+$/, "") || "/";
	const page = pages[path];
	if (!page) {
		return {
			title: "Page unavailable | " + hotel.name,
			description:
				"Find rooms, hotel information and contact details at " +
				hotel.name +
				" in Bhubaneswar.",
			canonical: null,
		};
	}

	return {
		title: page[0] + " | " + hotel.name,
		description: page[1],
		canonical: siteUrl + (path === "/" ? "/" : path + "/"),
	};
}

export const hotelSchema = {
	"@context": "https://schema.org",
	"@type": "Hotel",
	"@id": siteUrl + "/#hotel",
	name: hotel.name,
	slogan: hotel.tagline,
	url: siteUrl + "/",
	image: [socialImage, siteUrl + "/images/gallery/reception.webp"],
	telephone: hotel.phoneHref.slice("tel:".length),
	address: {
		"@type": "PostalAddress",
		streetAddress: hotel.streetAddress,
		addressLocality: "Bhubaneswar",
		addressRegion: "Odisha",
		addressCountry: "IN",
	},
};

export const websiteSchema = {
	"@context": "https://schema.org",
	"@type": "WebSite",
	name: hotel.name,
	url: siteUrl + "/",
};
