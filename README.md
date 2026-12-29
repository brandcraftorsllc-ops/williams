# William J. Ferland Investigations

React (Vite) rebuild of https://williamsdemo.base44.app/ with plain CSS, React Router and a small Node email endpoint. Every page is prerendered to static HTML at build time.

## Run it

Needs Node 20 or newer.

```bash
npm install
cp .env.example .env     # fill in to enable the contact form
npm run dev              # site on http://localhost:5173, API on port 3001
```

Production build, served by the included Node server:

```bash
npm run build
npm start                # http://localhost:3001
```

## Environment variables

| Name | Purpose |
| --- | --- |
| `SITE_URL` | Public address, e.g. `https://example.com`. Read at build time for canonical, Open Graph, JSON-LD and the sitemap. On Vercel it falls back to the production domain; without either, those tags are left out |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Mail server login. Port 465 uses TLS from the start; others upgrade with STARTTLS |
| `MAIL_FROM` | Sender address, allowed by the mail server |
| `MAIL_TO` | Where inquiries arrive |
| `PORT` | Port of the Node server (default 3001) |

Until SMTP is set, the form shows its error message ("Something went wrong sending this. Please call instead.") and logs the reason on the server. It never reports success unless the mail server accepted the message.

## Deploy to Vercel

1. Import the repository. `vercel.json` already sets the build command, output folder, clean URLs and caching.
2. Add the variables above under Settings → Environment Variables.
3. Deploy, then send one real test inquiry.

`api/contact.js` becomes the serverless function. Its rate limit (5 per 10 minutes per visitor) is kept in memory per instance, so it slows abuse but is not a hard cap.

## Where things are

| Path | Contents |
| --- | --- |
| `src/pages`, `src/sections`, `src/components` | Pages, page sections, shared pieces |
| `src/data` | All repeated text, contact details, navigation and SEO |
| `src/styles` | CSS; colours and fonts are variables in `base.css` |
| `server/contact.js` | Validation, spam protection and sending, shared by Vercel and the Node server |
| `reference/` | Captures of the original site: screenshots, HTML, measured styles, text, assets, notes |

## Pages

| Page | Source |
| --- | --- |
| `/`, `/investigations`, 404 | Copies of the original |
| `/about` | Original hero, followed by sections from the homepage and Investigations page |
| `/who-we-serve`, `/process`, `/faq` | New. On the original these are homepage sections; the pages reuse its wording and photos |

The matching header links open these pages. The homepage sections and their anchors (`/#faq` and so on) still exist.

## Checks

```bash
npm run build && npm run qa:functional               # links, navigation, widgets, form; uses a fake mail server
npm run qa:capture -- http://localhost:3001 qa       # screenshots and measurements into qa/
npm run qa:compare -- reference qa                   # compare with the original
```

The two Newsreader files in `public/fonts` are trimmed to Latin characters and the weights in use; the full versions are in `reference/assets/fonts`.

`npm run images` rebuilds `public/images` from `reference/assets`.

## Known gaps, carried over from the original

- The investigator photo is a placeholder labelled "Client photo coming", and the About text says a full biography is on its way.
- "Privacy Policy" in the footer links to the top of the homepage; there is no policy page.
- The sample retainer agreement is a "coming soon" dialog; there is no PDF.
- File numbers differ between pages: Criminal Defense is 01-D on the homepage and 01-A on Investigations.
