# Rizzerv Stays — Luxury & Comfort

React and Vite recreation of the authorized Rizzerv Stays preview. The project includes the six property photographs from the reference, self-hosted Cormorant Garamond and Manrope fonts, and the original room categories and published tariffs.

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

- The room search validates dates against the hotel’s local calendar in Asia/Kolkata. It filters room types by adult capacity and passes the selected dates and guests to the enquiry dialog. Stay choices are remembered in the browser session.
- The booking dialog displays the published tariff for the selected duration and opens a WhatsApp draft addressed to the hotel. The guest sends the draft from WhatsApp. Hotel staff confirm availability, total charges and any reservation. A live inventory API, reservations database and payment integration were unavailable.
- The reference Contact page uses phone, email, WhatsApp and Google Maps. Those channels are included. An optional validated contact form appears when `VITE_CONTACT_ENDPOINT` is configured. No contact endpoint was supplied.
- Welcome sound uses browser speech after a user interaction. Replay and mute use the browser’s available voices. The reference exposes browser speech rather than an audio file. The hero uses the original photograph.

### Optional contact endpoint

Copy `.env.example` to `.env.local` and set `VITE_CONTACT_ENDPOINT` to the URL of an authorized HTTPS service or a same-origin path. Restart Vite or rebuild after changing the value. The frontend sends a JSON `POST` with `name`, `email` and `message`. Return an HTTP 2xx status and a JSON body of `{"success":true}` after the service accepts the message. Configure CORS for the site origin when the service is cross-origin. Validate submissions server-side and keep email credentials on the server. Vite exposes all `VITE_` values to visitors.
