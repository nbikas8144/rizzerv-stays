const fullDayRates = (threeHours, sixHours, fullDay) => [
	{ id: "three-hours", label: "3-Hour Stay", amount: threeHours },
	{ id: "six-hours", label: "6-Hour Stay", amount: sixHours },
	{ id: "full-day", label: "Full-Day Stay", amount: fullDay },
];

export const rooms = [
	{
		id: "classic-non-ac",
		photos: [
			{
				path: "images/card/classic-non-ac-bed-window.webp",
				description: "Bed beside a window under a ceiling fan",
			},
			{
				path: "images/card/guest-room-bed-linens.webp",
				description: "Bed with white linens and an upholstered headboard",
			},
			{
				path: "images/card/guest-bathroom-patterned-tiles.webp",
				description: "Bathroom with patterned wall tiles",
			},
		],
		name: "Classic Non-AC Room",
		category: "Thoughtfully simple",
		description:
			"A comfortable retreat with crisp cotton linens, a work desk and an attached bathroom.",
		adults: 2,
		maxAdults: 3,
		children: 1,
		roomCount: 3,
		area: 150,
		bed: "Queen bed",
		features: ["Ceiling fan", "Smart LED TV", "Free Wi-Fi", "Housekeeping"],
		rates: fullDayRates(600, 800, 1200),
		coupon: 200,
	},
	{
		id: "deluxe-non-ac",
		photos: [
			{
				path: "images/card/guest-room-bed-linens.webp",
				description: "Bed with white linens and an upholstered headboard",
			},
			{
				path: "images/rooms/deluxe-non-ac.jpeg",
				description: "View across the room toward the wall-mounted television and desk",
				zoom: 1,
				focus: "55% 52%",
			},
			{
				path: "images/card/guest-bathroom-patterned-tiles.webp",
				description: "Bathroom with patterned wall tiles",
			},
		],
		name: "Deluxe Non-AC Room",
		category: "Thoughtfully simple",
		description:
			"More room to unwind, with plush bedding, a padded headboard and a private bathroom.",
		adults: 2,
		maxAdults: 3,
		children: 1,
		roomCount: 5,
		area: 180,
		bed: "King / double bed",
		features: [
			"Ceiling fan",
			"Blackout curtains",
			"Room service",
			"Housekeeping",
		],
		rates: fullDayRates(1000, 1200, 1800),
		coupon: 200,
	},
	{
		id: "deluxe-ac",
		photos: [
			{
				path: "images/rooms/deluxe-ac.jpeg",
				description: "Bed, TV and split air conditioning",
			},
			{
				path: "images/rooms/deluxe-non-ac.jpeg",
				description: "View across the room toward the wall-mounted television and desk",
				zoom: 1,
				focus: "55% 52%",
			},
			{
				path: "images/card/guest-bathroom-patterned-tiles.webp",
				description: "Bathroom with patterned wall tiles",
			},
		],
		name: "Deluxe AC Room",
		category: "Air-conditioned comfort",
		description:
			"An elegant stay for couples and business travellers, with warm lighting and cooling comfort.",
		adults: 2,
		maxAdults: 3,
		children: 1,
		roomCount: 4,
		area: 180,
		bed: "King / double bed",
		features: ["Split AC & fan", "Blackout curtains", "Room service"],
		rates: fullDayRates(800, 1000, 1500),
		coupon: 200,
	},
	{
		id: "family-twin",
		photos: [
			{
				path: "images/rooms/family-twin.jpeg",
				description: "Two double beds and split air conditioning",
			},
			{
				path: "images/rooms/family-twin.jpeg",
				description:
					"Close-up of the two double beds and their headboards",
				zoom: 1.55,
				focus: "25% 79%",
			},
			{
				path: "images/card/guest-bathroom-patterned-tiles.webp",
				description: "Bathroom with patterned wall tiles",
			},
		],
		name: "Family Twin Bed Room AC",
		category: "Together, comfortably",
		description:
			"Space for everyone, with two double beds, timber ceiling accents and air conditioning.",
		adults: 4,
		maxAdults: 6,
		children: 2,
		roomCount: 1,
		area: 250,
		bed: "Twin double beds",
		features: ["Split AC", "Power backup", "Blackout curtains"],
		rates: fullDayRates(1500, 2000, 3000),
		coupon: 500,
	},
];

const currency = new Intl.NumberFormat("en-IN", {
	style: "currency",
	currency: "INR",
	maximumFractionDigits: 0,
});
export const formatTariff = (amount) => currency.format(amount);
export const extraGuestCharge = 500;

export function extraGuestNotice(room) {
	const charge = formatTariff(extraGuestCharge);
	return room.id === "family-twin"
		? `${charge} extra when more than 4 adults share this room.`
		: `${charge} extra when 3 adults share this room.`;
}
