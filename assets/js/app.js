/* Entry point: picks the page module from <body data-page>, draws the frame and wires shared actions. */
import { prefs, savePrefs, t, L, loadDict, isAr } from './core/i18n.js';
import { db, save, find, signIn, signOut, reset } from './core/store.js';
import { $, $$, afterRender, behaviours, toast, dialog, confirmBox, go, url, esc, busy } from './core/ui.js';
import { addToCart, cartCount, toggleSaved, toggleCompare, refreshAuctions, wait } from './core/api.js';
import { header, slimHeader, footer, dash, openNav, openSide, mine, MENU } from '../../components/shell.js';
import { ic } from '../../components/icons.js';
import { carName } from '../../components/cards.js';
import { photo } from '../../components/media.js';

const page = document.body.dataset.page, [role, sub] = page.includes('/') ? page.split('/') : [null, page];
const mods = {
  home: () => import('./pages/home.js'), parts: () => import('./pages/parts.js'), cars: () => import('./pages/cars.js'), auctions: () => import('./pages/auctions.js'), checkout: () => import('./pages/checkout.js'), info: () => import('./pages/info.js'), auth: () => import('./pages/auth.js'), guide: () => import('./pages/style-guide.js'),
  shared: () => import('./pages/dash-shared.js'), buyer: () => import('./pages/dash-buyer.js'), supplier: () => import('./pages/dash-supplier.js'), admin: () => import('./pages/dash-admin.js'),
};
const where = { home: 'home', parts: 'parts', part: 'parts', cars: 'cars', car: 'cars', compare: 'cars', auctions: 'auctions', auction: 'auctions', cart: 'checkout', checkout: 'checkout', 'order-placed': 'checkout', about: 'info', contact: 'info', faq: 'info', 404: 'info', 'style-guide': 'guide' };
let ctx, def;
/** Page context: listeners and timers that are cleaned up when the page redraws. */
function makeCtx(main) {
  const ac = new AbortController(), timers = [];
  return { main, role, $: s => $(s, main), $$: s => $$(s, main),
    on: (type, sel, fn, opt) => main.addEventListener(type, e => { const el = e.target.closest?.(sel); if (el && main.contains(el)) fn(el, e); }, { signal: ac.signal, ...opt }),
    win: (type, fn, opt) => addEventListener(type, fn, { signal: ac.signal, ...opt }),
    every: (ms, fn) => { fn(); timers.push(setInterval(fn, ms)); }, later: (ms, fn) => timers.push(setTimeout(fn, ms)),
    redraw: () => draw(), after: afterRender, stop: () => { ac.abort(); timers.forEach(clearInterval); } };
}
function draw() {
  const y = scrollY, app = $('#app'); ctx?.stop();
  if (role) app.innerHTML = dash(role, sub); else app.innerHTML = (def.bare ? slimHeader() : header(sub, def.over)) + '<main id="main" tabindex="-1"></main>' + (def.bare ? '' : footer());
  ctx = makeCtx($('#main')); ctx.main.className += ' pg-' + sub; ctx.main.innerHTML = def.render(ctx); def.mount?.(ctx); afterRender(app); head(); compareBar();
  document.title = `${def.title(ctx)} | One Point`; scrollTo(0, y);
}
const head = () => $('[data-hdr]')?.classList.toggle('solid', scrollY > 24);
function compareBar() {
  $('.cmpbar')?.remove(); document.body.classList.toggle('has-cmp', sub === 'cars' && !!db.compare.length); if (sub !== 'cars' || !db.compare.length) return;
  $('#app').insertAdjacentHTML('beforeend', `<div class="cmpbar ink" role="region" aria-label="${t('Compare cars')}"><div class="wrap row nowrap between"><div class="row nowrap thumbs">${db.compare.map(id => { const c = find('cars', id); return `<div class="cmp-i">${photo(c.photos[0], { sizes: '80px' })}<button type="button" data-act="cmp-rm" data-id="${id}" aria-label="${esc(t('Remove {x}', { x: carName(c) }))}">${ic('x')}</button></div>`; }).join('')}<span class="small muted">${t('{n} of 3 cars', { n: db.compare.length })}</span></div><a class="btn sm" href="${url('pages/compare.html')}">${ic('git-compare-arrows')}${t('Compare')}</a></div></div>`); afterRender($('.cmpbar'));
}
export const roleDialog = () => dialog({ title: t('Choose a demo account'), body: `<p class="muted small">${t('This is a template. No password is checked and nothing is sent.')}</p><div class="stack" style="--gap:10px;margin-block-start:16px">${[['buyer', 'shopping-cart', t('Buyer'), t('Orders, bids, saved items and questions')], ['supplier', 'store', t('Supplier'), t('Listings, orders to ship and sales')], ['admin', 'shield-check', t('One Point team'), t('Approvals, transfers, auctions and reports')]].map(([r, i, a, b]) => `<button type="button" class="choice" data-act="demo" data-id="${r}" style="text-align:start"><span class="avatar">${ic(i)}</span><span><strong>${a}</strong><br><span class="small muted">${b}</span></span></button>`).join('')}</div>` });
function command() {
  const pages = MENU[role].map(([p, i, l]) => [t(l), i, `dashboard/${role}/${p}.html`]), ords = db.orders.filter(o => role === 'admin' || (role === 'buyer' ? o.buyer === 'u-buyer' : o.sup === 'sup1')).map(o => [o.id, 'package', `dashboard/${role}/order.html?id=${o.id}`]);
  const list = db.parts.filter(p => p.status === 'live').map(p => [L(p.name), 'wrench', 'pages/part.html?id=' + p.id]).concat(db.cars.filter(c => c.status === 'live').map(c => [`${carName(c)} ${c.year}`, 'car-front', 'pages/car.html?id=' + c.id])), all = [...pages, ...ords, ...list];
  dialog({ title: t('Search'), width: 560, body: `<div class="search">${ic('search')}<input class="input" type="search" autofocus aria-label="${t('Search')}" placeholder="${t('Page, order number or listing')}"></div><div class="cmd-list" style="margin-block-start:10px"></div>`, onMount: el => { const i = $('input', el), o = $('.cmd-list', el), f = () => { const q = i.value.trim().toLowerCase(), r = (q ? all.filter(x => x[0].toLowerCase().includes(q)) : pages).slice(0, 8); o.innerHTML = r.map(x => `<a class="mi" href="${url(x[2])}">${ic(x[1])}<bdi>${x[0]}</bdi></a>`).join('') || `<p class="muted" style="padding:16px">${t('Nothing matches. Try another word.')}</p>`; }; f(); i.oninput = f; i.onkeydown = e => { if (e.key === 'Enter') $('a', o)?.click(); if (e.key === 'ArrowDown') { e.preventDefault(); $('a', o)?.focus(); } }; o.onkeydown = e => { const d = { ArrowDown: 'nextElementSibling', ArrowUp: 'previousElementSibling' }[e.key]; if (d) { e.preventDefault(); (e.target[d] || i).focus(); } }; } });
}
const syncCart = () => { const c = $('[data-cart]'); if (!c) return; $('.dot', c)?.remove(); if (cartCount()) c.insertAdjacentHTML('beforeend', `<span class="dot">${cartCount()}</span>`); };
addEventListener('op:cart', syncCart);

const acts = {
  async lang() { prefs.lang = isAr() ? 'en' : 'ar'; savePrefs(); document.documentElement.lang = prefs.lang; document.documentElement.dir = isAr() ? 'rtl' : 'ltr'; await loadDict(role ? 'dash' : 'pub'); draw(); $('[data-act="lang"]')?.focus({ preventScroll: true }); },
  theme(b) { prefs.theme = prefs.theme === 'dark' ? 'light' : 'dark'; savePrefs(); document.documentElement.dataset.theme = prefs.theme; const dk = prefs.theme === 'dark', l = dk ? t('Use light theme') : t('Use dark theme'); $$('[data-act="theme"]').forEach(x => { if (x.classList.contains('icon-btn')) { x.innerHTML = ic(dk ? 'sun' : 'moon'); x.setAttribute('aria-label', l); } else x.innerHTML = ic(dk ? 'sun' : 'moon') + l; }); },
  mnav: () => openNav(), side: () => openSide(role, sub), cmd: () => command(), roles: () => roleDialog(),
  rail() { prefs.rail = !prefs.rail; savePrefs(); $('.dash').classList.toggle('rail', prefs.rail); },
  demo(b) { signIn(b.dataset.id); go(`dashboard/${b.dataset.id}/index.html`); },
  signout() { signOut(); go('index.html'); },
  async 'reset-demo'() { if (await confirmBox({ title: t('Reset demo data?'), text: t('Orders, bids, carts and edits made in this browser go back to the original samples.'), yes: t('Reset demo data'), danger: true })) { reset(); go('index.html'); } },
  async 'cart-add'(b) { const p = find('parts', b.dataset.id); await busy(b, () => wait(350)); addToCart(p.id) ? toast(t('Added to cart: {x}', { x: L(p.name) }), { link: ['pages/cart.html', t('View cart')] }) : toast(t('That is all the stock we have.'), { kind: 'bad' }); syncCart(); },
  save(b) { const on = toggleSaved(b.dataset.id); $$(`.heart[data-id="${b.dataset.id}"], [data-act="save"][data-id="${b.dataset.id}"]`).forEach(x => x.setAttribute('aria-pressed', on)); toast(on ? t('Saved. Find it under Saved items.') : t('Removed from saved items.'), { icon: 'heart' }); },
  'cmp-rm'(b) { toggleCompare(b.dataset.id); const c = $(`[data-cmp="${b.dataset.id}"]`); if (c) c.checked = false; compareBar(); },
  note(b) { const x = db.notifications.find(k => k.id === b.dataset.id); x.read = true; save(); },
  'notes-read'() { mine().forEach(x => { x.read = true; }); save(); $$('.dot.alert').forEach(d => d.remove()); $$('.nitem.unread').forEach(d => d.classList.remove('unread')); $$('[data-act="notes-read"]').forEach(d => d.remove()); toast(t('All notifications marked as read.')); },
};
async function start() {
  behaviours(); refreshAuctions();
  if (role && db.session.role !== role) signIn(role); /* demo: opening a dashboard signs you in as that role */
  const isAuth = !role && !where[sub];
  const [m, shared] = await Promise.all([mods[role || (isAuth ? 'auth' : where[sub])](), role ? mods.shared() : null, loadDict(role ? 'dash' : 'pub')]);
  def = m.pages[sub] || shared?.pages[sub]; draw();
  document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b && acts[b.dataset.act]) acts[b.dataset.act](b, e); });
  document.addEventListener('change', e => { const c = e.target.closest?.('[data-cmp]'); if (!c) return; if (toggleCompare(c.dataset.cmp) === 'full') { c.checked = false; toast(t('You can compare up to 3 cars. Remove one first.'), { kind: 'bad' }); } compareBar(); });
  addEventListener('scroll', head, { passive: true });
  if (location.hash.length > 1) setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView(), 60);
}
start();
