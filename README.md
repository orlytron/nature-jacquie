# jacquie-israel

Marketing site for Jacquie Israel — therapeutic horticulture workshops, Los Angeles.

Static site. No build step, no dependencies. Vercel serves the files as-is.

## Files

- `index.html` — home
- `workshops.html` — catalogue, filterable by season
- `about.html` — bio and credentials
- `book.html` — enquiry form
- `styles.css` — shared styles and colour tokens
- `workshops.js` — the workshop list and tile renderer

## Editing

Workshop titles and seasons live in the `WORKSHOPS` array in `workshops.js`.
Colours live in the `:root` block at the top of `styles.css`.

## Outstanding

- Workshop tile images (export page 1 of each Canva deck into `/images`)
- Bio, training line and facility list on `about.html`
- Contact email and travel radius on `book.html`
- Enquiry form is not wired to an endpoint
