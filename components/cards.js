/* Part, car and auction cards, status pills and countdowns. */
import { ic } from './icons.js';
import { photo, partMedia } from './media.js';
import { t, L, money, n, date } from '../assets/js/core/i18n.js';
import { esc, url } from '../assets/js/core/ui.js';
import { db, find } from '../assets/js/core/store.js';
import { price, bidders, phase } from '../assets/js/core/api.js';
import { makes, bodies, fuels, gears } from '../data/data.js';
export const make = id => makes.find(m => m.id === id);
export const modelName = (mk, md) => L(make(mk)?.models.find(m => m[0] === md)?.[1]);
export const carName = c => `${L(make(c.make)?.name)} ${modelName(c.make, c.model)}`;
export const carTitle = c => `${carName(c)} <span class="num">${c.year}</span>`;
export const km = c => c.km ? `${n(c.km)} ${t('km')}` : t('New');
export const heart = (id, name) => `<button type="button" class="icon-btn heart" data-act="save" data-id="${id}" aria-pressed="${db.saved.includes(id)}" aria-label="${esc(t('Save {x}', { x: name }))}">${ic('heart')}</button>`;
export const stockPill = p => p.stock === 0 ? `<span class="pill bad">${ic('circle-x')}${t('Out of stock')}</span>` : p.stock < 10 ? `<span class="pill warn">${ic('clock')}${t('Only {n} left', { n: p.stock })}</span>` : `<span class="pill ok">${ic('check')}${t('In stock')}</span>`;
export const partCard = (p, i = 0) => `<article class="pcard lift rv" style="--i:${i % 8}"><div class="media">${partMedia(p, { sizes: '(max-width: 640px) 80vw, 300px' })}</div>${heart(p.id, L(p.name))}<div class="info"><h3><a href="${url('pages/part.html?id=' + p.id)}">${L(p.name)}</a></h3><bdi class="num small muted">${p.pn}</bdi><div>${stockPill(p)}</div><div class="foot"><span class="price">${money(p.price)}</span><button type="button" class="icon-btn" data-act="cart-add" data-id="${p.id}" ${p.stock ? '' : 'disabled'} aria-label="${esc(t('Add {x} to cart', { x: L(p.name) }))}">${ic('shopping-cart')}</button></div></div></article>`;
export const liveAuction = c => db.auctions.find(a => a.car === c.id && phase(a) === 'live');
export const carCard = (c, i = 0, cmp = true, sizes) => { const a = liveAuction(c); return `<article class="ccard zoom rv" style="--i:${i % 8}">${photo(c.photos[0], { sizes: sizes || '(max-width: 640px) 92vw, 400px', alt: carName(c) })}<div class="badges"><span class="pill solid">${c.km ? t('Used') : t('New')}</span>${a ? `<span class="pill live">${t('In auction')}</span>` : ''}</div>${heart(c.id, carName(c))}<div class="info"><h3><a href="${url('pages/car.html?id=' + c.id)}">${carTitle(c)}</a></h3><p class="facts"><bdi>${c.trim}</bdi><span>${km(c)}</span><span>${L(fuels[c.fuel])}</span></p><div class="foot"><span class="price">${money(c.price)}</span>${cmp ? `<label class="check"><input type="checkbox" data-cmp="${c.id}" ${db.compare.includes(c.id) ? 'checked' : ''}><span>${t('Compare')}</span></label>` : ''}</div></div></article>`; };
export const countdown = (to, cls = '') => `<span class="count ${cls}" data-to="${to}" role="timer"></span>`;
/** Ticks every [data-to] inside root. Calls done(el) once when one reaches zero. */
export function tick(root, done) {
  for (const el of root.querySelectorAll('[data-to]')) {
    const s = Math.max(0, Math.floor((+el.dataset.to - Date.now()) / 1000)), d = Math.floor(s / 86400), p = x => String(x).padStart(2, '0');
    const txt = d ? `${d}${t('d')} ${p(Math.floor(s / 3600) % 24)}<i>:</i>${p(Math.floor(s / 60) % 60)}<i>:</i>${p(s % 60)}` : `${p(Math.floor(s / 3600))}<i>:</i>${p(Math.floor(s / 60) % 60)}<i>:</i>${p(s % 60)}`;
    if (el._t !== txt) { el._t = txt; el.innerHTML = txt; el.classList.toggle('urgent', s < 60 && !el.dataset.calm); }
    if (!s && !el._z) { el._z = 1; done?.(el); }
  }
}
export const auctionCard = (a, i = 0) => { const c = find('cars', a.car), ph = phase(a); return `<article class="acard lift rv" data-auction="${a.id}" style="--i:${i}">${photo(c.photos[0], { alt: carName(c) })}<div class="badges">${ph === 'live' ? `<span class="pill live">${t('Live')}</span>` : ph === 'upcoming' ? `<span class="pill solid">${ic('calendar')}${t('Upcoming')}</span>` : `<span class="pill solid">${t('Ended')}</span>`}</div><div class="info"><div><h3><a href="${url('pages/auction.html?id=' + a.id)}">${carTitle(c)}</a></h3><p class="small muted"><bdi>${c.trim}</bdi></p></div><div class="cols"><div><span>${ph === 'upcoming' ? t('Start price') : ph === 'live' ? t('Current bid') : t('Final bid')}</span><b class="price" data-price>${money(price(a))}</b></div><div><span>${ph === 'live' ? t('Ends in') : ph === 'upcoming' ? t('Starts in') : t('Ended on')}</span>${ph === 'ended' ? `<b>${date(a.to, { day: 'numeric', month: 'short' })}</b>` : countdown(ph === 'live' ? a.to : a.from)}</div></div><p class="small muted">${t('Bidders')}: ${n(bidders(a))}</p></div></article>`; };
const ST = {
  awaiting_payment: ['warn', 'clock', 'Awaiting payment'], payment_review: ['info', 'landmark', 'Payment review'], to_ship: ['info', 'package', 'To ship'], shipped: ['info', 'truck', 'Shipped'], delivered: ['ok', 'package-check', 'Delivered'], cancelled: ['', 'circle-x', 'Cancelled'], disputed: ['bad', 'scale', 'Disputed'], refunded: ['', 'undo-2', 'Refunded'],
  draft: ['', 'pencil', 'Draft'], review: ['warn', 'clock', 'In review'], live: ['ok', 'check', 'Live'], hidden: ['', 'eye-off', 'Hidden'], returned: ['bad', 'undo-2', 'Sent back'], active: ['ok', 'check', 'Active'], suspended: ['bad', 'ban', 'Suspended'], banned: ['bad', 'ban', 'Banned'],
  open: ['warn', 'scale', 'Open'], closed: ['', 'check', 'Closed'], new: ['info', 'mail', 'New'], answered: ['ok', 'check', 'Answered'], sent: ['ok', 'send', 'Sent'], scheduled: ['info', 'calendar', 'Scheduled'], verified: ['ok', 'badge-check', 'Verified'], unverified: ['warn', 'clock', 'Not verified'], upcoming: ['info', 'calendar', 'Upcoming'], ended: ['', 'flag', 'Ended'], liveA: ['live', '', 'Live'],
};
export const status = s => { const [c, i, l] = ST[s]; return `<span class="pill ${c}">${i ? ic(i) : ''}${t(l)}</span>`; };
export const statusLabel = s => t(ST[s][2]);
export const statusKeys = ST;
export const seller = (s, act = '') => `<div class="row nowrap seller"><span class="avatar sq" style="--sz:52px">${ic('store')}</span><div class="grow"><strong>${L(s.name)}</strong><div class="row small muted" style="gap:4px 12px"><span class="row" style="gap:5px">${ic('map-pin')}${L(s.city)}</span>${s.verified ? `<span class="pill ok">${ic('badge-check')}${t('Verified supplier')}</span>` : status('unverified')}</div></div>${act}</div>`;
export { bodies, fuels, gears };
