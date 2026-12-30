/* Simulated backend. Each function is where a real request would go.
   Nothing here moves money, sends email, signs anyone in for real or calls an AI service. */
import { db, find, save, uid, notify, log, me } from './store.js';
import { t } from './i18n.js';
export const wait = ms => new Promise(r => setTimeout(r, ms));

/* Cart */
export const cartCount = () => db.cart.reduce((a, c) => a + c.qty, 0);
export function addToCart(id, qty = 1) {
  const p = find('parts', id), row = db.cart.find(c => c.id === id), have = row?.qty || 0, next = Math.min(p.stock, have + qty);
  if (next === have) return false;
  if (row) row.qty = next; else db.cart.push({ id, qty: next });
  save(); return true;
}
export function cartGroups() {
  const g = {};
  for (const c of db.cart) { const p = find('parts', c.id); if (!p) continue; (g[p.sup] ??= { sup: find('suppliers', p.sup), items: [], sub: 0 }).items.push({ ...c, p }); g[p.sup].sub += p.price * c.qty; }
  return Object.values(g);
}
export const totals = () => { const g = cartGroups(), goods = g.reduce((a, x) => a + x.sub, 0), ship = g.reduce((a, x) => a + x.sup.ship, 0); return { goods, ship, all: goods + ship }; };

/* Saved items and compare */
export function toggleSaved(id) { const i = db.saved.indexOf(id); i < 0 ? db.saved.push(id) : db.saved.splice(i, 1); save(); return i < 0; }
export function toggleCompare(id) { const i = db.compare.indexOf(id); if (i >= 0) db.compare.splice(i, 1); else if (db.compare.length >= 3) return 'full'; else db.compare.push(id); save(); return i < 0; }

/* Orders */
export function placeOrders(address, note) {
  const made = cartGroups().map((g, i) => {
    const o = { id: 'OP-' + (db.nextOrder++), buyer: me()?.id || 'u-buyer', sup: g.sup.id, items: g.items.map(x => ({ id: x.id, qty: x.qty, price: x.p.price })), ship: g.sup.ship, total: g.sub + g.sup.ship, status: 'awaiting_payment', address, note, at: Date.now() + i, due: Date.now() + db.payment.hours * 36e5, log: { placed: Date.now() } };
    db.orders.unshift(o); g.items.forEach(x => { x.p.stock = Math.max(0, x.p.stock - x.qty); });
    notify(o.sup, 'package', `New order ${o.id}. Wait for payment before shipping.`, `طلب جديد ${o.id}. انتظر تأكيد الدفع قبل الشحن.`, 'dashboard/supplier/order.html?id=' + o.id);
    return o;
  });
  db.cart = []; db.lastOrders = made.map(o => o.id); save(); return made;
}
const STEP = { payment_review: 'receipt', to_ship: 'paid', shipped: 'shipped', delivered: 'delivered', cancelled: 'cancelled', disputed: 'disputed', refunded: 'refunded', awaiting_payment: 'returned' };
export function setOrder(id, status, extra = {}) {
  const o = find('orders', id); o.status = status; o.log[STEP[status]] = Date.now(); Object.assign(o, extra);
  const b = 'dashboard/buyer/order.html?id=' + id, s = 'dashboard/supplier/order.html?id=' + id, a = 'dashboard/admin/order.html?id=' + id;
  const m = {
    payment_review: () => notify('admin', 'landmark', `Receipt uploaded for ${id}`, `تم رفع إيصال للطلب ${id}`, a),
    to_ship: () => { notify(o.buyer, 'badge-check', `Payment received for ${id}. The supplier is preparing it.`, `تم استلام دفعة الطلب ${id}. المورّد يجهّزه الآن.`, b); notify(o.sup, 'truck', `${id} is paid and ready to ship`, `الطلب ${id} مدفوع وجاهز للشحن`, s); },
    shipped: () => notify(o.buyer, 'truck', `${id} is on its way`, `الطلب ${id} في الطريق إليك`, b),
    delivered: () => notify(o.sup, 'package-check', `${id} was delivered`, `تم تسليم الطلب ${id}`, s),
    disputed: () => { notify('admin', 'scale', `Problem reported on ${id}`, `بلاغ عن مشكلة في الطلب ${id}`, 'dashboard/admin/disputes.html'); notify(o.sup, 'scale', `The buyer reported a problem on ${id}`, `أبلغ المشتري عن مشكلة في الطلب ${id}`, s); },
    awaiting_payment: () => notify(o.buyer, 'circle-alert', `We could not match your transfer for ${id}. Please check the note.`, `لم نتمكن من مطابقة تحويلك للطلب ${id}. راجع الملاحظة.`, b),
    refunded: () => notify(o.buyer, 'undo-2', `Refund sent for ${id}`, `تم إرسال المبلغ المسترد للطلب ${id}`, b),
  }[status]; m?.(); log({ en: 'Order updated', ar: 'تحديث طلب' }, id); save(); return o;
}

/* Auctions: bids are simulated in this browser only */
export const minBid = a => a.bids.length ? a.bids[0].amt + a.step : a.start;
export const price = a => a.bids[0]?.amt ?? a.start;
export const bidders = a => new Set(a.bids.map(b => b.who)).size;
export const leading = a => a.bids[0]?.who === 'me';
export const phase = a => a.cancelled ? 'cancelled' : Date.now() < a.from ? 'upcoming' : Date.now() < a.to ? 'live' : 'ended';
export function bid(id, amt, who = 'me') {
  const a = find('auctions', id);
  if (phase(a) !== 'live') return { err: t('This auction has ended.') };
  if (amt < minBid(a)) return { err: 'min' };
  const was = a.bids[0]?.who; a.bids.unshift({ who, amt, at: Date.now() });
  let extended = false; if (a.to - Date.now() < a.extra * 1000) { a.to = Date.now() + a.extra * 1000; extended = true; }
  if (who === 'me' && !db.myBids.includes(id)) db.myBids.push(id);
  save(); return { ok: true, extended, outbid: was === 'me' && who !== 'me' };
}
export const bidderName = who => who === 'me' ? t('You') : t('Bidder {n}', { n: who });
/* Keep the demo alive: sample auctions that ran out start again, unless the visitor took part. */
export function refreshAuctions() {
  let ch = false;
  for (const a of db.auctions) if (a.loop && a.to < Date.now() && !db.myBids.includes(a.id) && !a.cancelled) { a.from = Date.now() - 36e5; a.to = Date.now() + a.loop; a.bids = a.bids.slice(-4).map((b, i, l) => ({ ...b, at: Date.now() - (i + 1) * 4e5 })); ch = true; }
  if (ch) save();
}
