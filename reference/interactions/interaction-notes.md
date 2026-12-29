# Interactions on the reference site

Recorded from https://williamsdemo.base44.app/ (rendered pages and shipped component code). State screenshots are in `screenshots/`.

| Element | Behaviour |
| --- | --- |
| Header | Fixed. After 24px of scroll: solid ink at 90%, 24px blur, hairline border (0.5s); height 104 to 86px, or 84 to 70px below 768px (0.3s) |
| Nav links | Red underline grows from the left on hover (0.3s). On the original, Who We Serve, About, Process and FAQ point to homepage sections |
| Mobile menu | Below 1024px. Toggles between menu and close icon; closes when a link is chosen |
| Call / inquiry bar | Fixed to the bottom below 768px |
| Scroll reveal | Once, at 20% visible: 24px rise and fade, 0.7s ease-out, staggered delays |
| Headings | A bar in the section colour slides off to the right, 0.7s ease-out, at 35% visible |
| Process line | Draws left to right over 1.4s at 30% visible, 1024px and up |
| Investigation cards | On hover: photo scales to 1.04 (0.7s), border turns manila (0.5s), file tag turns red (0.3s) |
| Sample agreement | Opens a dialog: fade and zoom 0.2s; closes by Escape, backdrop, X or Close |
| FAQ | First item open; one open at a time; the open item can be closed; 0.3s |
| Contact form | Native required and email validation, "Sending…" state, inline success panel, inline error "Something went wrong sending this. Please call instead." |
| Reduced motion | Heading bars hidden, transitions off |

## Not verified on the live site

The contact form was never submitted, because that would send an inquiry to a real person. Its success and error text come from the shipped code. The original posts to a private Base44 server function, so what happens after submission (email, database record) is not visible.

The original publishes no canonical, Open Graph, Twitter, JSON-LD, robots.txt or sitemap.
