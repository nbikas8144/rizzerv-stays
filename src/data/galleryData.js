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
		src: imageDir + "gallery/hotel-room-transitions.webp",
		alt: "Room tour showing beds, work desks and guest room interiors at " + hotel.name,
		caption: "A peaceful place to rest",
		category: "Rooms",
	},
	{
		src: imageDir + "gallery/bedroom-front.webp",
		alt: "Double bed with white linens and split air conditioning at " + hotel.name,
		caption: "Thoughtful comforts",
		category: "Rooms",
	},
	{
		src: imageDir + "gallery/bedroom-detail.webp",
		alt: "Guest room with a timber ceiling and upholstered headboard at " + hotel.name,
		caption: "Room to unwind",
		category: "Rooms",
	},
	{
		src: imageDir + "gallery/reception.webp",
		alt: "Reception desk and tiled entrance hall at " + hotel.name,
		caption: "A warm welcome",
		category: "Interior",
	},
	{
		src: imageDir + "gallery/lounge.webp",
		alt: "Guest lounge with blue sofas at " + hotel.name + " in Bhubaneswar",
		caption: "Make yourself at home",
		category: "Interior",
	},
];
