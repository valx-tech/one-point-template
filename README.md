# One Point design template

Static front end in HTML, CSS and JavaScript modules. No framework, no install step. All content is sample data.

## Open it

- **Quick look:** double-click `index.html`. Browsers block modules on `file://`, so the page loads the prebuilt `assets/js/app.bundle.js` instead.
- **While editing:** run a local server in this folder and open the address it prints. The page then loads the module files directly.
  - `npx serve` or `python3 -m http.server`

You need internet access for the photos (Unsplash, Pexels) and fonts (Google Fonts).

## Demo accounts

Sign in with one of these emails. The email decides which dashboard opens. The password is not checked, but it needs 8 characters with one number, such as `demo1234`.

| Role | Email |
|---|---|
| Buyer | `buyer@example.com` |
| Supplier | `supplier@example.com` |
| Admin | `admin@example.com` |

Opening a dashboard page directly also signs you in as that role. The three roles share one set of data: pay for an order as the buyer, confirm it as admin, ship it as the supplier. If you turn on two-step sign-in under Security, the code is `123456`. **Reset demo data** is in the account menu.

## Folders

| Path | What it holds |
|---|---|
| `index.html`, `style-guide.html` | Home page and style guide |
| `pages/` | Public and sign-in pages |
| `dashboard/buyer`, `supplier`, `admin` | Dashboard pages |
| `assets/css/tokens.css` | Colours, fonts, radii, shadows, light and dark |
| `assets/css/main.css` | Base styles and shared components |
| `assets/css/public.css`, `dashboard.css` | Page-specific styles |
| `assets/js/core/` | Language, storage, shared behaviour, simulated backend |
| `assets/js/pages/` | One module per group of pages |
| `components/` | Cards, header, tables, charts, gallery, icons |
| `data/data.js` | All sample data |
| `data/photos.js` | All photo links |
| `data/i18n/` | Arabic text |
| `tools/pages.mjs` | Writes the HTML files from a list of pages |

Each HTML file is a thin shell with its title, description and `data-page` name. JavaScript draws the content.

## Change things

- **Colours, fonts, radii:** edit `assets/css/tokens.css`. Fonts also need the Google Fonts link, which is in `tools/pages.mjs`.
- **Text:** English is written in the code as `t('Place bid')`. Arabic is in `data/i18n/` with the English text as the key. If you change the English, change the key too.
- **Photos:** edit `data/photos.js`. For your own file use `src: 'assets/images/name.webp'` in place of `u` or `p`.
- **New page:** add it to `tools/pages.mjs`, run `node tools/pages.mjs`, then add its module.
- **After any JavaScript change,** rebuild the double-click version:
  `npx esbuild assets/js/app.js --bundle --format=iife --minify --outfile=assets/js/app.bundle.js`

## Arabic and English

Arabic is the default. The switch sets `lang` and `dir` on `<html>` and redraws the page. CSS uses logical properties, so layouts mirror by themselves. Icons with the `flip` class turn around in Arabic. Numbers, prices and part numbers sit in `<bdi class="num">` and stay left to right. Supplier text is wrapped in `<bdi>`.

## What is simulated

`assets/js/core/api.js` stands in for the backend: cart, orders, receipts, bids and rival bidders. Data stays in the browser's localStorage. Nothing here takes money, sends email or SMS, checks a password or calls an AI service. Replace these functions with real requests, and run every check again on the server.

Bank details, phone, address and company numbers are placeholders in square brackets, and the IBAN is all zeros.

## Before launch

- Host the photos yourself, and check that each one suits its listing.
- Replace the sample company names and prices.
- Have a native speaker review the Arabic text.
