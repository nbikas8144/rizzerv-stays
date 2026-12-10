export const navigation = [
	["Home", "/"],
	["Rooms & Suites", "/rooms"],
	["Our Story", "/about"],
	["Amenities", "/services"],
	["Gallery", "/gallery"],
	["Contact", "/contact"],
];

export const footerLinks = [
  ['Contact us', '/contact'],
  ['Privacy policy', '/privacy'],
  ['Terms & conditions', '/terms'],
  ['Cancellation policy', '/cancellation'],
]

const streetAddress =
	"Plot No. 718/1051, Terracotta Village, Club Field, Nuagaon, near SUM Hospital Road";
const locality = "Bhubaneswar";
const region = "Odisha";

export const hotel = {
	name: "RiZzerv Stay",
	tagline: "Uplift Your Stay.",
	websiteUrl: "https://rizzervstays.com",
	streetAddress,
	locality,
	region,
	countryCode: "IN",
	address: streetAddress + ", " + locality + ", " + region,
	location: "Nuagaon · Near SUM Hospital Road",
	phone: "+91 9861909054",
	phoneHref: "tel:+919861909054",
	whatsappNumber: "+919861909054",
	email: "concierge@rizzervstays.in",
};

export const brandLine = hotel.name + ' – ' + hotel.tagline

export const monthlyOffers = [
	{
		count: 5,
		discount: 10,
		foodCoupon: 1000,
		description:
			"For repeat work trips and hospital visits in Bhubaneswar.",
	},
	{
		count: 10,
		discount: 15,
		foodCoupon: 2000,
		description:
			"For frequent stays and families making several trips each month.",
	},
	{
		count: 15,
		discount: 20,
		foodCoupon: 3000,
		description:
			"For teams and travellers who need rooms regularly throughout the month.",
	},
];

export const coupons = [
	[200, "Classic Rooms"],
	[200, "Deluxe Rooms"],
	[500, "Family Suite"],
];
