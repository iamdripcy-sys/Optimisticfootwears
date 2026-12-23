# Optimistic Footwear — Storefront

A responsive, zero-dependency HTML/CSS/JS storefront for **Optimistic Footwear** featuring handcrafted sandals, slides, and mules priced in Nigerian Naira (`₦` / NGN).

## Structure

- `index.html` — Semantic storefront layout (hero, value strip, filterable collection grid, editorial banner, workshop story, reviews, leather care FAQ, newsletter, footer, quick view, size guide, shopping bag drawer, checkout modal).
- `styles.css` — Artisanal warm-linen & saddle-leather design system using Vanilla CSS custom properties, Google Fonts (`Cormorant Garamond` & `DM Sans`), subtle paper grain, and responsive breakpoints.
- `app.js` — Product catalog (`PRODUCTS`), live category filtering & sorting, colorway swatches, quick view modal with EU 37–45 selector, `localStorage`-backed shopping bag drawer, free Lagos delivery progress bar (`₦120,000`), delivery zone checkout calculator, and WhatsApp order summary copy.
- `assets/` — 13 optimized leather sandal and workshop photographs (6 custom editorial product photos and 7 curated free stock photos from Pexels, warm-graded to match the site palette) ready to be swapped with your own studio shots.

## Swapping in Your Own Product Photos Later

To replace any photo with your own shot, overwrite the file in `assets/` using the exact same filename (or update `image` / `gallery` paths in `app.js` inside `PRODUCTS`):

| File | Where It Appears | Recommended Ratio |
| --- | --- | --- |
| `assets/hero-sandal-still-life.jpg` | Hero campaign + Eko Cross Slide | 3:4 portrait |
| `assets/prod-double-buckle-slide.jpg` | The Ikoyi Double-Buckle | 3:4 portrait |
| `assets/prod-ibadan-buckle-black.jpg` | The Ibadan Buckle Flat (Obsidian) | 3:4 portrait |
| `assets/prod-ibadan-trio.jpg` | The Ibadan Buckle Flat (Tan / Sand) | 3:4 portrait |
| `assets/prod-olive-split-slide.jpg` | The Yaba Split Slide | 3:4 portrait |
| `assets/prod-ivory-toe-loop.jpg` | The Lekki Toe-Loop | 3:4 portrait |
| `assets/prod-tarkwa-tie-sandal.jpg` | Editorial banner + Tarkwa Tie Sandal | 3:2 or 3:4 |
| `assets/prod-surulere-mule.jpg` | The Surulere Mule | 3:4 portrait |
| `assets/prod-ruched-cream-slide.jpg` | The Maitama Ruched Flat | 3:4 portrait |
| `assets/prod-ochre-cross-slide.jpg` | The Eko Cross Slide (Warm Ochre) | 3:4 portrait |
| `assets/craft-artisan-hands.jpg` | Workshop section (main tall photo) | 3:4 portrait |
| `assets/craft-leather-tools.jpg` | Workshop section (top right) | 4:3 landscape |
| `assets/craft-workbench.jpg` | Workshop section (bottom right) | 4:5 portrait |

## Customizing Store Details

- **Prices, names, descriptions & colors:** edit `PRODUCTS` in `app.js`.
- **Delivery fees, WhatsApp number & free Lagos threshold:** edit `DELIVERY_ZONES`, `WHATSAPP_NUMBER`, and `FREE_LAGOS_THRESHOLD` at the top of `app.js`.
- **Studio address, email, and social handle:** update the footer section in `index.html`.

## Running Locally

Serve the folder with any static server, for example:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.
