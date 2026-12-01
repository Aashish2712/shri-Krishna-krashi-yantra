# Client materials: supplied vs still required

Nothing here has been approved for publication yet. Do not substitute generated or stock images, and do not invent specifications, claims or contact details.

## Supplied (received, pending client approval before public use)

These were received in the project conversation. They have **not** yet been added to this repository.

- **Product catalogue PDF**, containing:
  - Company description: About Us text, vision, and dealer-partnership text
  - Product information for **Duckfoot** and **7 Tynes Cultivator (2-in-1: Cultivator & Duck Foot)**, including specification and feature text
  - Product photographs, but only as images embedded in the PDF
  - Business contact details (phone / WhatsApp, email, Instagram, location) and registration details
- **Company profile screenshots**: mission, vision, contact and registration details (duplicates of information in the catalogue)
- **Logo and wordmark images**: the SK emblem and wordmark artwork, supplied as raster images (see "Still required" for original files)

### Now in the repository (Milestone 1)
- `public/logo/sk-logo.jpeg`: the supplied original SK logo, byte-for-byte unchanged (SHA-256 `8cc6917d...b6e2`)
- `public/images/`: resized and compressed WebP copies of four photographs extracted from the catalogue PDF: `hero-cultivator-closeup.webp`, `product-cultivator-7-tynes.webp`, `product-duck-foot.webp`, `manufacturing-chassis-detail.webp`. Product crops are framing only; no retouching.
- The wordmark images are not used on the site; they are visual reference only.

## Still required

### Brand files
- Original logo and wordmark source files (SVG preferred, otherwise highest-resolution PNG with transparent background), to be placed in `public/logo/` and used unchanged
- Confirmation of which wordmark version is official (with or without "TIRLA")
- Favicon / app icon source, if the client has one

### Product photographs
- Original, full-resolution photograph files for each product, to be placed in `public/images/` (the catalogue PDF only contains embedded, compressed copies)
- Several angles per product, with the product name for each file
- Photographs for **Seed Drill** and any other approved implements (none were in the catalogue)

### Product information
- Seed Drill and other approved implements: names, descriptions, specifications, applications
- Model names or codes, and any missing specification fields (for example working width, number of tynes on the Duckfoot, hitch details)
- Confirmation of whether the 7 Tynes 2-in-1 and the Duckfoot are separate products
- Approval of all specification wording, including any third-party brand names (for example the pipe brand mentioned in the catalogue)

### Company content
- Manufacturing & Quality: process, facility, materials and quality-check information, with real photographs
- Confirmation of dealer-support claims before they are published
- Which tagline is primary, and the preferred spelling of the business name wherever it varies

### Contact details
- Full postal address and PIN code, map location, business hours
- Decision on which registration and contact details may be shown publicly

### Hindi content
- A Hindi version is now in the website (see `docs/I18N.md`). It still needs review and approval by the client, including product descriptions and the Hindi spelling of the business name.

## Milestone 3 content gaps (About, Manufacturing, Dealers, Quote, Contact)

Pages were written only from the supplied profile and catalogue. These items were deliberately left out or kept neutral and need client input:

- **About:** establishment year, history beyond the welding workshop origin, and any achievements. None were supplied, so none are stated.
- **Manufacturing & Quality:** no process steps, machinery, inspection or quality procedures, materials, certifications or capacity were supplied. The page states only the company's four-step approach and construction facts already in the product data, and invites enquiries. The catalogue also names a chassis pipe brand; it is not published until the client approves naming it.
- **Manufacturing photographs:** only product photographs are available. Photographs of the workshop, fabrication, welding, painting or finishing would let that page show the process.
- **Dealers:** the catalogue's dealer page also lists "marketing support" and "product information & support". These are not repeated, because the page must not imply guaranteed support. Confirm what, if anything, the company is happy to promise dealers. Also confirm who should receive dealer enquiries.
- **Contact:** street address and PIN code, business hours, and a map location. None are shown. Confirm whether the Gmail address should remain public.
- **Forms:** where submissions will go (email, WhatsApp, admin only), and who responds. Needed for the backend phase.
