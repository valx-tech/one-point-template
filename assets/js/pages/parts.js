import { t, L, money, n, isAr } from '../core/i18n.js';
import { url, param, crumbs, select, check, pager, empty, stepper, esc, bdi, busy, toast, go, $, $$, afterRender, accordion, dialog, validate, field } from '../core/ui.js';
import { db, find, save, uid, notify } from '../core/store.js';
import { addToCart, wait } from '../core/api.js';
import { ic } from '../../../components/icons.js';
import { photo, plabel, partMedia } from '../../../components/media.js';
import { partCard, stockPill, seller, make, modelName } from '../../../components/cards.js';
import { vehicle, linkVehicle, fits, photoSearch } from '../../../components/finder.js';
import { gallery, mountGallery } from '../../../components/gallery.js';
import { categories } from '../../../data/data.js';

export const catBanner = (key, h1, p, extra = '') => `<section class="cat-hero ink"><div class="kb">${photo(key, { sizes: '100vw', eager: true })}</div><div class="wrap"><h1>${h1}</h1><p>${p}</p>${extra}</div></section>`;
/** "Ask the supplier" dialog, shared with cars. */
export function ask(item, sup, name) {
  dialog({ title: t('Ask the supplier'), body: `<form id="askf" class="stack" novalidate><p class="muted">${t('About')}: <strong>${name}</strong></p>${field({ label: t('Your question'), name: 'q', area: true, req: t('Write your question first.'), ph: t('For example: does it fit a 2021 model?') })}</form>`, foot: `<button class="btn" type="submit" form="askf">${ic('send')}${t('Send question')}</button>`,
    onMount: (el, d) => { $('form', el).onsubmit = async e => { e.preventDefault(); if (!validate(e.target)) return; const text = e.target.q.value.trim(); await busy($('footer .btn', el), () => wait(500)); let th = db.threads.find(x => x.buyer === 'u-buyer' && x.sup === sup && x.about === item); if (!th) db.threads.unshift(th = { id: uid('t'), buyer: 'u-buyer', sup, about: item, msgs: [], unread: {} }); th.msgs.push({ from: 'buyer', text, at: Date.now() }); th.unread.supplier = (th.unread.supplier || 0) + 1; notify(find('suppliers', sup).owner, 'message-circle', 'New question from a buyer', 'سؤال جديد من مشترٍ', 'dashboard/supplier/messages.html?id=' + th.id); save(); d.close(); toast(t('Question sent. Replies appear in your dashboard.'), { icon: 'send', link: ['dashboard/buyer/messages.html?id=' + th.id, t('Open the conversation')] }); }; } });
}
const PRICES = [['0-100', t => t('Under {n}', { n: 100 })], ['100-500', () => '100 – 500'], ['500-1000', () => '500 – 1,000'], ['1000-99999', t => t('Over {n}', { n: '1,000' })]];
const st = {};
const words = p => `${p.name.en} ${p.name.ar} ${p.pn} ${L(categories.find(c => c.id === p.cat).name)} ${Object.values(categories.find(c => c.id === p.cat).subs[p.sub] || {}).join(' ')}`.toLowerCase();
/* Light stemming so "Brake pads" also finds "brake pads, ceramic" and Arabic "ال" is ignored. */
const norm = s => s.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/(^|\s)ال/g, '$1').trim();
const results = () => db.parts.filter(p => p.status === 'live' && fits(p, st.make, st.model, +st.year || 0) && (!st.cat || p.cat === st.cat) && (st.sub === '' || p.sub === +st.sub) && (!st.q || norm(st.q).split(/\s+/).every(w => norm(words(p)).includes(w))) && (!st.min || p.price >= +st.min) && (!st.max || p.price <= +st.max) && (!st.stock || p.stock > 0)).sort({ new: () => 0, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, pop: (a, b) => b.views - a.views }[st.sort]);
const filters = () => `<form class="filters" novalidate><fieldset class="stack" style="--gap:10px"><legend class="fl">${ic('car-front')}${t('Your vehicle')}</legend>${vehicle(st, true)}</fieldset><fieldset><legend class="fl">${t('Category')}</legend>${check({ type: 'radio', name: 'cat', value: '', label: t('All categories'), on: !st.cat })}${categories.map(c => check({ type: 'radio', name: 'cat', value: c.id, label: L(c.name), on: st.cat === c.id })).join('')}</fieldset><fieldset><legend class="fl">${t('Price')} <small class="muted">(${t('SAR')})</small></legend><div class="chips">${PRICES.map(([v, l]) => `<button type="button" class="chip" data-range="${v}" aria-pressed="${st.min + '-' + st.max === v}"><bdi>${l(t)}</bdi></button>`).join('')}</div><div class="minmax"><input class="input" inputmode="numeric" name="min" dir="ltr" value="${st.min}" placeholder="${t('Min')}" aria-label="${t('Lowest price')}"><input class="input" inputmode="numeric" name="max" dir="ltr" value="${st.max}" placeholder="${t('Max')}" aria-label="${t('Highest price')}"></div></fieldset>${check({ name: 'stock', cls: 'switch', label: t('In stock only'), on: st.stock })}</form>`;
export const partsPage = { title: () => t('Spare parts'), over: true,
  render() {
    Object.assign(st, { make: param('make') || '', model: param('model') || '', year: param('year') || '', cat: param('cat') || '', sub: param('sub') ?? '', q: param('q') || '', min: '', max: '', stock: false, sort: 'new', pg: 1 });
    return `${catBanner('susp', t('Spare parts'), t('Choose your car to see only the parts that fit it.'), `<form class="hero-search" data-search novalidate><div class="search with-btn">${ic('search')}<input class="input" type="search" name="q" value="${esc(st.q)}" aria-label="${t('Part name or number')}" placeholder="${t('Part name or number')}"><button type="button" class="icon-btn" data-photo aria-label="${t('Search by photo')}">${ic('camera')}</button></div><button class="btn" type="submit">${t('Search')}</button></form>`)}
<div class="wrap"><div class="cat-row" role="group" aria-label="${t('Category')}">${categories.map(c => `<button type="button" data-cat="${c.id}" aria-pressed="${st.cat === c.id}">${ic(c.icon)}<span>${L(c.name)}</span></button>`).join('')}</div>
<div class="shop"><aside class="shop-side" aria-label="${t('Filters')}">${filters()}</aside><div><div class="res-bar"><p aria-live="polite" data-count></p><div class="row nowrap"><button type="button" class="btn outline sm f-btn" data-fopen>${ic('sliders-horizontal')}${t('Filters')}</button>${select({ name: 'sort', bare: true, label: t('Sort by'), value: 'new', options: [['new', t('Newest')], ['low', t('Lowest price')], ['high', t('Highest price')], ['pop', t('Most viewed')]] })}</div></div><div class="active-f" data-active></div><h2 class="sr">${t('Spare parts')}</h2><div data-grid></div></div></div></div>`; },
  mount(ctx) {
    const grid = ctx.$('[data-grid]'), size = 9; let drawer;
    const label = () => [[st.q, `“${esc(st.q)}”`, ['q']], [st.make, [L(make(st.make)?.name), modelName(st.make, st.model), st.year].filter(Boolean).join(' '), ['make', 'model', 'year']], [st.cat, L(categories.find(c => c.id === st.cat)?.name) + (st.sub !== '' ? ` / ${L(categories.find(c => c.id === st.cat)?.subs[st.sub])}` : ''), ['cat', 'sub']], [st.min || st.max, `<bdi class="num">${st.min || 0} – ${st.max || '∞'}</bdi> ${t('SAR')}`, ['min', 'max']], [st.stock, t('In stock only'), ['stock']]].filter(x => x[0]);
    const draw = () => {
      const r = results(), pages = Math.ceil(r.length / size); st.pg = Math.min(st.pg, pages || 1);
      ctx.$('[data-count]').innerHTML = `${t('Parts found')}: <strong>${n(r.length)}</strong>`;
      ctx.$('[data-active]').innerHTML = label().map(x => `<button type="button" class="chip" data-clear="${x[2]}">${x[1]}${ic('x')}</button>`).join('');
      grid.innerHTML = r.length ? `<div class="cards swap" style="--min:220px">${r.slice((st.pg - 1) * size, st.pg * size).map(partCard).join('')}</div><div style="margin-block-start:32px">${pager(st.pg, pages)}</div>` : empty('search-x', t('No parts match these filters'), t('Remove a filter, or send us the part number and we will ask our suppliers.'), `<div class="row" style="justify-content:center"><button type="button" class="btn" data-clear="q,make,model,year,cat,sub,min,max,stock">${t('Clear all filters')}</button><a class="btn outline" href="${url('pages/contact.html')}">${t('Ask us to find it')}</a></div>`);
      ctx.$$('[data-cat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cat === st.cat)); if (drawer) $('footer .btn', drawer.el).textContent = t('Show {n} parts', { n: r.length }); afterRender(ctx.main);
    };
    const sync = () => { ctx.$('.shop-side').innerHTML = filters(); if (drawer) $('.body', drawer.el).innerHTML = filters(); };
    const wire = root => {
      root.addEventListener('change', e => { const { name, value, checked } = e.target; if (!(name in st)) return; if (name === 'stock') st.stock = checked; else st[name] = value; if (name === 'make') st.model = ''; if (name === 'cat') st.sub = ''; st.pg = 1; draw(); });
      root.addEventListener('input', e => { if (['min', 'max'].includes(e.target.name)) { st[e.target.name] = e.target.value = e.target.value.replace(/\D/g, ''); st.pg = 1; $$('[data-range]', root).forEach(b => b.setAttribute('aria-pressed', false)); draw(); } });
      root.addEventListener('click', e => { const b = e.target.closest('[data-range]'); if (!b) return; const on = b.getAttribute('aria-pressed') === 'true';[st.min, st.max] = on ? ['', ''] : b.dataset.range.split('-'); st.pg = 1; sync(); draw(); }); linkVehicle(ctx, root);
    };
    wire(ctx.$('.shop-side'));
    ctx.on('change', '.res-bar', (_, e) => { st.sort = e.target.value; draw(); });
    ctx.on('click', '[data-cat]', b => { st.cat = st.cat === b.dataset.cat ? '' : b.dataset.cat; st.sub = ''; st.pg = 1; sync(); draw(); });
    ctx.on('click', '[data-clear]', b => { b.dataset.clear.split(',').forEach(k => { st[k] = k === 'stock' ? false : ''; }); st.pg = 1; ctx.$('[data-search]').q.value = st.q; sync(); draw(); });
    ctx.on('click', '[data-pg]', b => { st.pg = +b.dataset.pg; draw(); ctx.$('.res-bar').scrollIntoView({ block: 'start' }); });
    ctx.on('submit', '[data-search]', (f, e) => { e.preventDefault(); st.q = f.q.value.trim(); st.pg = 1; draw(); ctx.$('.res-bar').scrollIntoView(); }); ctx.on('click', '[data-photo]', photoSearch);
    ctx.on('click', '[data-fopen]', () => { drawer = dialog({ drawer: true, title: t('Filters'), body: filters(), foot: `<button class="btn block" data-close>${t('Show {n} parts', { n: results().length })}</button>`, onMount: el => wire($('.body', el)), onClose: () => { drawer = null; sync(); } }); });
    grid.innerHTML = `<div class="cards" style="--min:220px">${'<div class="pcard"><div class="media sk"></div><div class="info" style="gap:10px"><span class="sk"></span><span class="sk" style="width:60%"></span><span class="sk" style="width:40%;height:22px"></span></div></div>'.repeat(6)}</div>`; ctx.later(260, draw);
  } };

const fitsAll = p => `<div class="tscroll" tabindex="0" role="region" aria-label="${t('Compatible vehicles')}"><table class="tbl"><thead><tr><th scope="col">${t('Make')}</th><th scope="col">${t('Model')}</th><th scope="col">${t('Years')}</th></tr></thead><tbody>${p.fits.map(f => `<tr><td>${L(make(f[0])?.name)}</td><td>${modelName(f[0], f[1])}</td><td><bdi class="num">${f[2]} – ${f[3]}</bdi></td></tr>`).join('')}</tbody></table></div>`;
export const partPage = { title: () => L((find('parts', param('id')) || db.parts[0]).name),
  render() {
    const p = find('parts', param('id')) || db.parts[0], c = categories.find(x => x.id === p.cat), sup = find('suppliers', p.sup), more = db.parts.filter(x => x.status === 'live' && x.id !== p.id && (x.cat === p.cat || x.fits.some(f => p.fits.some(g => g[1] === f[1])))).slice(0, 4);
    const slides = p.photo ? [partMedia(p, { sizes: '(max-width: 900px) 92vw, 680px', eager: true }), plabel(p)] : [plabel(p), photo(c.photo, { sizes: '(max-width: 900px) 92vw, 680px' })];
    return `<div class="wrap detail">${crumbs([[t('Home'), 'index.html'], [t('Spare parts'), 'pages/parts.html'], [L(c.name), 'pages/parts.html?cat=' + c.id], [L(p.name)]])}
<div class="d-grid"><div class="d-media">${gallery(slides, L(p.name))}</div><div class="d-buy stack" style="--gap:18px"><div class="stack" style="--gap:10px"><h1>${L(p.name)}</h1><div class="row"><span class="pn-tag"><span class="muted small">${t('Part number')}</span> <bdi class="num strong">${p.pn}</bdi></span><button type="button" class="btn ghost sm" data-copy="${p.pn}">${ic('copy')}${t('Copy')}</button></div></div>
<div class="row between"><span class="price xl">${money(p.price)}</span>${stockPill(p)}</div><p class="small muted">${t('Shipping from this supplier')}: ${money(sup.ship)}</p>
<div class="buy-row" data-buy><div>${stepper(1, Math.max(1, p.stock))}</div><button type="button" class="btn grow" data-add ${p.stock ? '' : 'disabled'}>${ic('shopping-cart')}${t('Add to cart')}</button><button type="button" class="btn secondary grow" data-now ${p.stock ? '' : 'disabled'}>${t('Buy now')}</button></div>
${p.stock ? '' : `<div class="notice warn">${ic('clock')}<span>${t('This part is out of stock. Ask the supplier when it is back.')}</span></div>`}
<div class="row" style="gap:4px"><button type="button" class="btn ghost sm" data-ask>${ic('message-circle')}${t('Ask the supplier')}</button><button type="button" class="btn ghost sm heart" data-act="save" data-id="${p.id}" aria-pressed="${db.saved.includes(p.id)}">${ic('heart')}${t('Save')}</button></div>
<form class="fit-box" data-fit novalidate><h2>${ic('car-front')}${t('Will it fit your car?')}</h2><div class="fit-f">${vehicle({ make: p.fits[0][0] }, true)}</div><button class="btn outline sm" type="submit">${t('Check fit')}</button><div data-res aria-live="polite"></div></form>
<div class="panel pad" style="padding:16px">${seller(sup)}<p class="small muted" style="margin-block-start:10px">${L(sup.about)}</p></div></div></div>
<div class="d-more"><section><h2>${t('Details')}</h2><p class="lead" style="font-size:1rem">${bdi(p.desc)}</p><h2 style="margin-block-start:36px">${t('Specifications')}</h2><dl class="kv">${p.specs.map(([k, v]) => `<div><dt>${L(k)}</dt><dd><bdi>${L(v)}</bdi></dd></div>`).join('')}</dl></section><section><h2>${t('Compatible vehicles')}</h2><div class="panel">${fitsAll(p)}</div><div class="notice" style="margin-block-start:16px">${ic('info')}<span>${t('Match the number on your old part if you can. It is the safest check.')}</span></div></section></div>
<section class="section" style="padding-block-end:0"><div class="section-head"><h2>${t('Related parts')}</h2></div><div class="swipe">${more.map(partCard).join('')}</div></section></div>
<div class="stickybar"><span class="price">${money(p.price)}</span><button type="button" class="btn grow" data-add ${p.stock ? '' : 'disabled'}>${t('Add to cart')}</button></div>`; },
  mount(ctx) {
    const p = find('parts', param('id')) || db.parts[0], qty = () => +ctx.$('.stepper input').value; mountGallery(ctx); linkVehicle(ctx, ctx.$('[data-fit]'));
    const add = () => { const ok = addToCart(p.id, qty()); dispatchEvent(new Event('op:cart')); return ok; };
    ctx.on('click', '[data-add]', async b => { await busy(b, () => wait(420), t('Added')); add() ? toast(t('Added to cart: {x}', { x: L(p.name) }), { link: ['pages/cart.html', t('View cart')] }) : toast(t('That is all the stock we have.'), { kind: 'bad' }); });
    ctx.on('click', '[data-now]', async b => { await busy(b, () => wait(350)); add(); go('pages/checkout.html'); });
    ctx.on('click', '[data-ask]', () => ask(p.id, p.sup, L(p.name)));
    ctx.on('submit', '[data-fit]', (f, e) => { e.preventDefault(); const o = ctx.$('[data-res]'), v = Object.fromEntries(new FormData(f)); if (!v.make || !v.model || !v.year) { o.innerHTML = `<p class="err">${ic('circle-alert')}<span>${t('Choose make, model and year.')}</span></p>`; return; } const nm = `${L(make(v.make).name)} ${modelName(v.make, v.model)} <bdi class="num">${v.year}</bdi>`; o.innerHTML = fits(p, v.make, v.model, +v.year) ? `<div class="notice ok swap">${ic('circle-check')}<span>${t('Yes, it fits {x}.', { x: nm })}</span></div>` : `<div class="notice bad swap">${ic('circle-x')}<span>${t('No, it does not fit {x}.', { x: nm })} <a class="link" href="${url(`pages/parts.html?make=${v.make}&model=${v.model}&year=${v.year}&cat=${p.cat}`)}">${t('See parts that do')}</a></span></div>`; });
  } };
export const pages = { parts: partsPage, part: partPage };
