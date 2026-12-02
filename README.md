# nature-jacquie

Marketing site for Jacquie Israel — therapeutic horticulture workshops, Los Angeles.

Static site. No build step, no dependencies, no JavaScript. Vercel serves the files as-is.

## Files

- `index.html` — home
- `workshops.html` — all twenty workshops, grouped by season
- `about.html` — who Jacquie is
- `what-is-it.html` — what the work is, the research, how a program runs
- `book.html` — inquiry form
- `styles.css` — shared styles and color tokens
- `images/` — photography

## Editing

Workshop titles and descriptions are plain markup in `workshops.html`, grouped under
season headings. Colours live in the `:root` block at the top of `styles.css`.

## Outstanding

- Workshop images (export page 1 of each Canva deck into `images/`)
- Bio paragraph and the exact UCLA Extension program name on `about.html`
- Facility list on `about.html`
- Contact email and travel radius on `book.html`
- Enquiry form is not wired to an endpoint
