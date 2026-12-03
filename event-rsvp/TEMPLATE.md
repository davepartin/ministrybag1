# Event page template

This folder is a reusable design for one-off ministry event pages: a photo hero, a "gameday" facts strip, a venue card, a details blurb, and either a live RSVP form or a simple contact box — all in one self-contained HTML file with no build step. It ships at a clean, shareable link (e.g. `ministrybag.com/event-rsvp/`), and it has worked well, so reuse it instead of redesigning from scratch for the next event.

## Files

- **`TEMPLATE.html`** — the full reusable page, with the live RSVP form wired up (Yes/In · No, name, phone, email, carpool picker, submit, confirmation screen, calendar link). Start new events from this file.
- **`apps-script.gs`** — the Google Apps Script behind the RSVP endpoint: writes rows to a Google Sheet, sends a confirmation email, and answers the `checkRsvp` verification ping the page makes after submitting.
- **`index.html`** — the page actually live at the link for the *current* event. It may be the full RSVP form (copied from `TEMPLATE.html`) or the closed "contact to attend" variant described below, depending on where that event is in its lifecycle.

## Starting a new event from the template

1. Make a new folder (e.g. `event-rsvp-2/`) and copy in `TEMPLATE.html` (as `index.html`), `apps-script.gs`, and the hero/logo images.
2. In the `<head>`: update `<title>`, the description `<meta>`, and the `og:title` / `og:description` / `og:url` / `og:image` tags.
3. In the body: swap the hero image + caption, the `.gameday` tiles (date, carpool/arrival time, kickoff/start time), the `.venue` card, and the `.details` blurb + deadline line.
4. At the bottom of the `<script>`: update the `EVENT` object (`id`, `title`, `date`, `startTime`, `endTime`, `place`, `address`) and `ENDPOINT` — point it at a new Apps Script deployment, or reuse one and give the event a unique `EVENT.id` so rows land distinctly in the sheet.
5. Update `CONTACT_NAME` and the `PHONE` array near the top of the `<script>` if someone other than Matt Marrs is fielding questions for that event — see "Protecting the contact number" below for why it's set there instead of just edited in the HTML.
6. Deploy `apps-script.gs` as a web app (or confirm the existing deployment's sheet has the columns it expects) before sharing the link.

## Protecting the contact number

The page has a `<meta name="robots" content="noindex, nofollow">` tag so search engines won't index it or surface the phone number in search results — fine for a link that's shared directly rather than meant to be publicly discoverable. On top of that, the phone number is never written into the HTML as one plain, readable string: it's split into parts (`PHONE = ["816", "810", "1420"].join("")`) and assembled by JavaScript at load time, then dropped into the footer and contact button. A real visitor gets the exact same tap-to-text link as always; a bot that just scrapes the static page text for phone numbers (the common way personal numbers end up on spam/robocall lists) finds nothing contiguous to grab. Keep this pattern when copying the template forward — change `CONTACT_NAME` and `PHONE`, never hardcode a plain number back into the markup.

## Closing a page once sign-ups are done

When an event fills up or RSVPs are being handled another way, but the link might still get shared or revisited, don't take the page down — convert it to a quiet "contact so-and-so if interested" page instead of saying it's full or not full. That's what `index.html` in this folder currently is, as a live example: the hero/head/gameday/venue/details sections are untouched, but the RSVP block (`<div class="body">...choice/name/phone/email/carpool/submit...</div>` through the confirmation screen) is replaced by one short contact box, and the matching CSS (`.choice`, the input styles, `#carpoolBox`, `.carpool-*`, `.submit`, `.err`, `.done`, `.verify`, `.cal`) and RSVP-handling JS (`sendRsvp`, `askServer`, `verifyRsvp`, `calUrl`, `showDone`, the submit handler) are dropped along with it. The `.deadline` line in `.details` also comes out, since an RSVP-by date no longer applies.

Keep `TEMPLATE.html` as the untouched source of truth for the live-RSVP version — don't edit it when closing a specific event's `index.html`.
