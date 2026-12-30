/* Writes the thin HTML shells. Run "node tools/pages.mjs" after adding a page to this list. No dependencies. */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
const pub = {
  'index': ['home', 'Spare parts, cars and auctions from China', 'Search spare parts by car, buy new and used cars, and bid in live auctions from suppliers in China. For buyers in Saudi Arabia.'],
  'style-guide': ['style-guide', 'Style guide', 'Colours, type, components and motion used across One Point.'],
  'pages/parts': ['parts', 'Spare parts', 'Find spare parts by make, model and year, part name, part number or photo.'],
  'pages/part': ['part', 'Spare part', 'Photos, price, stock, specifications and the cars this part fits.'],
  'pages/cars': ['cars', 'Cars', 'New and used cars with filters and side-by-side compare.'],
  'pages/car': ['car', 'Car', 'Photos, price, features and specifications.'],
  'pages/compare': ['compare', 'Compare cars', 'Compare up to three cars side by side.'],
  'pages/auctions': ['auctions', 'Auction hall', 'Live, upcoming and ended car auctions.'],
  'pages/auction': ['auction', 'Auction room', 'Live bidding with a shared countdown.'],
  'pages/cart': ['cart', 'Cart', 'Your cart, grouped by supplier.', 1], 'pages/checkout': ['checkout', 'Checkout', 'Delivery address and order review.', 1], 'pages/order-placed': ['order-placed', 'Order placed', 'Bank details and receipt upload.', 1],
  'pages/about': ['about', 'About', 'What One Point does and how every order is checked.'], 'pages/contact': ['contact', 'Contact', 'Send a message to the One Point team.'], 'pages/faq': ['faq', 'Questions and answers', 'Answers about parts, payment, auctions and selling.'], 'pages/404': ['404', 'Page not found', 'This page does not exist.', 1],
  'pages/sign-in': ['sign-in', 'Sign in', 'Sign in to One Point.', 1], 'pages/create-account': ['create-account', 'Create account', 'Create a buyer or supplier account.'], 'pages/register-buyer': ['register-buyer', 'Create a buyer account', 'Buyer registration.'], 'pages/register-supplier': ['register-supplier', 'Apply to sell', 'Supplier registration for companies in China.'],
  'pages/forgot-password': ['forgot-password', 'Forgot password', 'Ask for a reset link.', 1], 'pages/reset-password': ['reset-password', 'Reset password', 'Set a new password.', 1], 'pages/verify-email': ['verify-email', 'Verify your email', 'Enter the email code.', 1], 'pages/two-step': ['two-step', 'Two-step sign-in', 'Enter your sign-in code.', 1],
};
const dash = {
  buyer: 'index:Overview orders:My orders order:Order bids:My bids saved:Saved items messages:Questions notifications:Notifications profile:Profile security:Security',
  supplier: 'index:Overview parts:My parts part-form:Edit part cars:My cars car-form:Edit car orders:Orders order:Order auctions:Cars in auction messages:Questions analytics:Analytics notifications:Notifications settings:Company settings',
  admin: 'index:Overview users:Users user:User listings:Listings review listing:Review listing orders:Orders and payments order:Order refunds:Refunds disputes:Disputes dispute:Dispute auctions:Auctions auction-form:Create auction auction:Auction reports:Reports announcements:Announcements messages:Messages ai-settings:AI settings payment-settings:Payment settings activity:Activity log notifications:Notifications account:My account',
};
const html = (path, page, title, desc, noindex, css) => {
  const up = '../'.repeat(path.split('/').length - 1);
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | One Point</title>
<meta name="description" content="${desc}">
${noindex ? '<meta name="robots" content="noindex">\n' : ''}<meta property="og:title" content="${title} | One Point">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0b1626">
<link rel="icon" href="${up}assets/icons/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Manrope:wght@400..800&family=Sora:wght@400..800&display=swap">
<link rel="stylesheet" href="${up}assets/css/tokens.css">
<link rel="stylesheet" href="${up}assets/css/main.css">
<link rel="stylesheet" href="${up}assets/css/${css}.css">
<script src="${up}assets/js/boot.js"></script>
</head>
<body data-page="${page}">
<div id="app"></div>
<noscript><p style="padding:2rem;font-family:sans-serif">One Point needs JavaScript. فعّل جافاسكربت لعرض الصفحة.</p></noscript>
</body>
</html>
`;
};
const root = new URL('..', import.meta.url).pathname, put = (p, s) => { mkdirSync(dirname(root + p), { recursive: true }); writeFileSync(root + p + '.html', s); };
let c = 0;
for (const [p, [page, title, desc, ni]] of Object.entries(pub)) { put(p, html(p, page, title, desc, ni, 'public')); c++; }
for (const [role, list] of Object.entries(dash)) for (const m of list.matchAll(/([\w-]+):([^:]+?)(?= [\w-]+:|$)/g)) { put(`dashboard/${role}/${m[1]}`, html(`dashboard/${role}/${m[1]}`, `${role}/${m[1]}`, m[2], `${m[2]}, ${role} dashboard.`, 1, 'dashboard')); c++; }
console.log(c + ' pages written');
