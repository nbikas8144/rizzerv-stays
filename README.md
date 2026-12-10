# RiZzerv Stay – Uplift Your Stay.

React and Vite website for RiZzerv Stay with property media, self-hosted Cormorant Garamond and Manrope fonts, room tariffs and WhatsApp enquiries.

## Run locally

Use Node.js 20.19 or later and npm. From this directory run:

```sh
npm install
npm run dev
```

Open the local address printed by Vite. Create and serve the production build with:

```sh
npm run build
npm run preview
```

Deploy the contents of `dist/` to a static HTTPS host. Configure a fallback to `index.html` for paths that do not match files so direct links such as `/rooms` and `/gallery` work.

## GitHub Pages

Set the repository's Pages source to **GitHub Actions**. The deployment workflow builds and publishes `dist/` on pushes to `master` at [rizzervstays.com](https://rizzervstays.com/).

To test the GitHub Pages build locally, run `npm run build:pages`, then `npm run preview` and open the address Vite prints. The build includes the HTML and metadata for each page and generates `sitemap.xml` and `robots.txt`. After publishing, submit [the sitemap](https://rizzervstays.com/sitemap.xml) in Google Search Console.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/rooms` | Rooms & Suites and the booking enquiry dialog |
| `/about` | Our Story |
| `/services` | Amenities |
| `/gallery` | Gallery |
| `/contact` | Contact |
| `/privacy` | Privacy policy |
| `/terms` | Terms & conditions |
| `/cancellation` | Cancellation & changes |

## Booking and contact

- The room search defaults to today and tomorrow in Asia/Kolkata. It passes the selected dates, adults, children and room count to the enquiry dialog. Stay choices are remembered in the browser session.
- The booking dialog displays the published tariff for the selected duration and opens a WhatsApp draft addressed to the hotel. The guest sends the draft from WhatsApp. Hotel staff confirm availability, total charges and any reservation. A live inventory API, reservations database and payment integration were unavailable.
- The reference Contact page uses phone, email, WhatsApp and Google Maps. Those channels are included. An optional validated contact form appears when `VITE_CONTACT_ENDPOINT` is configured. No contact endpoint was supplied.
- Welcome sound uses browser speech after a user interaction. Replay and mute use the browser’s available voices. The homepage video uses property photographs and shows a still image when visitors prefer reduced motion.

### Optional contact endpoint

Copy `.env.example` to `.env.local` and set `VITE_CONTACT_ENDPOINT` to the URL of an authorized HTTPS service or a same-origin path. Restart Vite or rebuild after changing the value. The frontend sends a JSON `POST` with `name`, `email` and `message`. Return an HTTP 2xx status and a JSON body of `{"success":true}` after the service accepts the message. Configure CORS for the site origin when the service is cross-origin. Validate submissions server-side and keep email credentials on the server. Vite exposes all `VITE_` values to visitors.
