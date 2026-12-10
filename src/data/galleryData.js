import { hotel } from './websiteData'

const imageDir = import.meta.env.BASE_URL + "images/";

export const propertyPhotos = [
  {
    path: 'images/gallery/reception.webp',
    alt: 'Reception desk and entrance hall at ' + hotel.name,
    caption: 'Reception',
  },
  {
    path: 'images/rooms/deluxe-ac.jpeg',
    alt: 'Deluxe AC Room with a double bed and air conditioning at ' + hotel.name,
    caption: 'Deluxe AC Room',
  },
  {
    path: 'images/rooms/family-twin.jpeg',
    alt: 'Family Twin Bed Room AC with two double beds at ' + hotel.name,
    caption: 'Family Twin Bed Room AC',
  },
]

export const gallery = [
	{
		src: imageDir + "hero/hotel-room-transitions.gif",
		alt: hotel.name + " bedroom with white linens and a padded headboard",
		caption: "A peaceful place to rest",
		category: "Rooms",
	},
	{
		src: imageDir + "gallery/bedroom-front.webp",
		alt: "Hotel bedroom with double bed and split air conditioning",
		caption: "Thoughtful comforts",
		category: "Rooms",
	},
	{
		src: imageDir + "gallery/bedroom-detail.webp",
		alt: "Hotel bedroom with timber ceiling accents and work desk",
		caption: "Room to unwind",
		category: "Rooms",
	},
	{
		src: imageDir + "gallery/reception.webp",
		alt: "Hotel reception and spacious entrance hall",
		caption: "A warm welcome",
		category: "Interior",
	},
	{
		src: imageDir + "gallery/lounge.webp",
		alt: "Hotel lounge with blue sofas and warm ceiling lighting",
		caption: "Make yourself at home",
		category: "Interior",
	},
];
