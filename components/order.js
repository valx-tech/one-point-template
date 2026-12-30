/* Order pieces shared by checkout and all three dashboards. */
import { ic } from './icons.js';
import { photo, partMedia } from './media.js';
import { t, L, money, n, dateTime } from '../assets/js/core/i18n.js';
import { url, esc, dropzone, busy, validate, toast, dialog, $ } from '../assets/js/core/ui.js';
import { db, find } from '../assets/js/core/store.js';
import { setOrder, wait } from '../assets/js/core/api.js';
import { carName } from './cards.js';
export const item = id => { const p = find('parts', id); if (p) return { name: L(p.name), sub: `<bdi class="num">${p.pn}</bdi>`, media: partMedia(p, { sizes: '100px' }), href: 'pages/part.html?id=' + id }; const c = find('cars', id); return { name: `${carName(c)} ${c.year}`, sub: `<bdi>${c.trim}</bdi>`, media: photo(c.photos[0], { sizes: '100px' }), href: 'pages/car.html?id=' + id }; };
export const items = o => `<ul class="o-items">${o.items.map(x => { const i = item(x.id); return `<li><span class="mini">${i.media}</span><div class="grow"><a class="strong" href="${url(i.href)}">${i.name}</a><p class="small muted">${i.sub}</p></div><div class="e"><b>${money(x.price * x.qty)}</b><p class="small muted">${t('Quantity')}: ${n(x.qty)}</p></div></li>`; }).join('')}</ul>`;
export const sums = o => `<dl class="kv"><div><dt>${t('Items')}</dt><dd>${money(o.items.reduce((a, x) => a + x.price * x.qty, 0))}</dd></div>${o.fee ? `<div><dt>${t('Auction fee')}</dt><dd>${money(o.fee)}</dd></div>` : ''}<div><dt>${t('Shipping')}</dt><dd>${o.ship ? money(o.ship) : t('Agreed with the seller')}</dd></div><div><dt>${t('Total')}</dt><dd class="price">${money(o.total)}</dd></div></dl>`;
export const address = a => `<address style="font-style:normal"><strong>${bdiName(a.name)}</strong><br>${L(a.street)}<br>${L(a.city)}<br><bdi class="num">${esc(a.phone)}</bdi></address>`;
const bdiName = v => `<bdi>${esc(L(v))}</bdi>`;
export const bank = o => { const p = db.payment, r = (l, v, cp) => `<div><dt>${l}</dt><dd class="row" style="justify-content:flex-end;gap:4px 10px"><bdi ${cp ? 'class="num"' : ''} style="white-space:normal">${esc(v)}</bdi>${cp ? `<button type="button" class="btn ghost sm" data-copy="${esc(v)}">${ic('copy')}${t('Copy')}</button>` : ''}</dd></div>`; return `<dl class="kv bank">${r(t('Bank'), L(p.bank))}${r(t('Account name'), L(p.holder))}${r('IBAN', p.iban, 1)}${r(t('Transfer note'), o.id, 1)}<div><dt>${t('Amount')}</dt><dd class="price">${money(o.total)}</dd></div></dl>`; };
const FLOW = [['placed', 'shopping-cart', 'Order placed'], ['receipt', 'landmark', 'Transfer sent'], ['paid', 'badge-check', 'Payment received'], ['shipped', 'truck', 'Shipped'], ['delivered', 'package-check', 'Delivered']];
export const timeline = o => {
  const off = { cancelled: ['circle-x', 'Cancelled'], disputed: ['scale', 'Problem reported'], refunded: ['undo-2', 'Refunded'] }[o.status]; let rows = FLOW.map(([k, i, l]) => ({ i, l, at: o.log[k] }));
  if (o.status === 'awaiting_payment') rows[1].at = null; if (off) rows = rows.filter(r => r.at).concat({ i: off[0], l: off[1], at: o.log[o.status] }); const next = rows.findIndex(r => !r.at);
  return `<ol class="tl">${rows.map((r, i) => `<li class="${r.at ? 'done' : i === next ? 'now' : 'todo'}"><span class="bul">${ic(r.at ? 'check' : r.i)}</span><div><strong>${t(r.l)}</strong>${r.at ? `<span>${dateTime(r.at)}</span>` : i === next ? `<span>${t('Next step')}</span>` : ''}</div></li>`).join('')}</ol>`;
};
export const receiptForm = o => `<form class="stack" data-receipt="${o.id}" novalidate>${dropzone({ label: t('Transfer receipt'), hint: t('Photo or PDF, up to 10 MB'), accept: 'image/*,.pdf' })}<button class="btn" type="submit">${ic('upload')}${t('Send receipt')}</button></form>`;
export function mountReceipt(ctx, after) {
  ctx.$$('[data-receipt] [name="files"]').forEach(i => { i.dataset.req = t('Add your receipt first.'); });
  ctx.on('submit', '[data-receipt]', async (f, e) => { e.preventDefault(); if (!validate(f)) return; await busy($('.btn', f), () => wait(800)); setOrder(f.dataset.receipt, 'payment_review', { receipt: { name: f.files.value } }); toast(t('Receipt sent. Our team checks it next.'), { icon: 'landmark' }); after(); });
}
/** Drawn stand-in for a bank receipt; clearly marked as a sample. */
export const receiptView = o => `<div class="receipt" role="img" aria-label="${t('Sample receipt')}"><div class="row between"><strong>${t('Transfer receipt')}</strong><span class="pill">${t('Sample')}</span></div><dl class="kv"><div><dt>${t('File')}</dt><dd><bdi>${esc(o.receipt?.name || '-')}</bdi></dd></div><div><dt>${t('Amount')}</dt><dd>${money(o.total)}</dd></div><div><dt>${t('Transfer note')}</dt><dd><bdi class="num">${o.id}</bdi></dd></div><div><dt>${t('Sent')}</dt><dd>${dateTime(o.log.receipt || o.at)}</dd></div></dl></div>`;
export const invoice = o => dialog({ title: `${t('Invoice')} <bdi class="num">${o.id}</bdi>`, width: 640, body: `<div class="stack"><div class="row between" style="align-items:start"><div><strong>One Point</strong><p class="small muted">[${t('Company address')}]<br>[${t('VAT number')}]</p></div><div class="small">${dateTime(o.at)}</div></div>${address(o.address)}${items(o)}${sums(o)}<p class="xs muted">${t('Sample invoice for the template. It is not a tax document.')}</p></div>`, foot: `<button type="button" class="btn" data-print>${ic('printer')}${t('Print')}</button>`, onMount: el => { $('[data-print]', el).onclick = () => print(); } });
