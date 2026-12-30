import { t, L, money, moneyText, n, plain, time, dateTime, sep } from '../core/i18n.js';
import { url, param, crumbs, tabs, empty, esc, toast, busy, go, $, $$, afterRender, confirmBox } from '../core/ui.js';
import { db, find, save, uid, notify, me } from '../core/store.js';
import { phase, price, minBid, bidders, leading, bid, bidderName, wait } from '../core/api.js';
import { ic } from '../../../components/icons.js';
import { photo } from '../../../components/media.js';
import { auctionCard, carName, carTitle, countdown, tick, km, fuels, gears, seller } from '../../../components/cards.js';
import { gallery, mountGallery } from '../../../components/gallery.js';
import { specRows } from './cars.js';
import { catBanner } from './parts.js';
let tab = 'live';
/* Other bidders are simulated: now and then one of them raises, up to a private ceiling. */
export function rival(a) { const cap = a.reserve * 1.04; if (phase(a) !== 'live' || price(a) + a.step > cap) return; const who = 1 + Math.floor(Math.random() * 6); if (a.bids[0]?.who === who) return; return bid(a.id, minBid(a), who); }
const hall = { title: () => t('Auctions'), over: true,
  render() { const by = p => db.auctions.filter(a => phase(a) === p); return `${catBanner('zeekr2', t('Auction hall'), t('One clock and one price for everyone. Bids are in riyals.'))}<div class="wrap" style="padding-block:20px var(--section)">${tabs([['live', t('Live'), by('live').length], ['upcoming', t('Upcoming'), by('upcoming').length], ['ended', t('Ended'), by('ended').length]], tab, { name: 'hall', gold: true })}<h2 class="sr">${t('Auctions')}</h2><div data-list style="margin-block-start:28px"></div></div>`; },
  mount(ctx) {
    const draw = () => { const l = db.auctions.filter(a => phase(a) === tab); ctx.$('[data-list]').innerHTML = l.length ? `<div class="cards swap" style="--min:290px">${l.map(auctionCard).join('')}</div>` : `<div class="panel">${empty('gavel', t('Nothing here right now'), t('Look at the upcoming auctions and come back when one opens.'))}</div>`; afterRender(ctx.main); }; draw();
    ctx.on('tab', '[data-tabs="hall"]', (_, e) => { tab = e.detail; draw(); }); ctx.every(1000, () => tick(ctx.main, () => ctx.later(900, ctx.redraw)));
    ctx.every(7000, () => { const l = db.auctions.filter(a => phase(a) === 'live'), a = l[Math.floor(Math.random() * l.length)]; if (!a || !rival(a)?.ok) return; const p = ctx.$(`[data-auction="${a.id}"] [data-price]`); if (p) { p.innerHTML = money(price(a)); p.classList.remove('pulse'); void p.offsetWidth; p.classList.add('pulse'); } });
  } };
const bidRow = (b, fresh) => `<li class="${b.who === 'me' ? 'mine' : ''} ${fresh ? 'fresh' : ''}"><span class="avatar" style="--sz:34px">${b.who === 'me' ? ic('user') : b.who}</span><span class="grow"><strong>${bidderName(b.who)}</strong><br><time class="xs muted">${time(b.at)}</time></span><b>${money(b.amt)}</b></li>`;
const cur = () => find('auctions', param('id')) || db.auctions[0];
const room = { title: () => `${carName(find('cars', cur().car))}, ${t('Auction')}`,
  render() {
    const a = cur(), c = find('cars', a.car), ph = phase(a);
    return `<div class="wrap detail">${crumbs([[t('Home'), 'index.html'], [t('Auctions'), 'pages/auctions.html'], [`${carName(c)} ${c.year}`]])}<div class="room"><div class="room-m"><div style="--ar:16/10">${gallery(c.photos.map((p, i) => photo(p, { sizes: '(max-width: 1000px) 94vw, 780px', eager: !i })), `${carName(c)} ${c.year}`)}</div><div class="row between room-t"><div><h1>${carTitle(c)}</h1><p class="muted"><bdi>${c.trim}</bdi>${sep()}${km(c)}${sep()}${L(fuels[c.fuel])}${sep()}${L(gears[c.gear])}</p></div><a class="btn outline sm" href="${url('pages/car.html?id=' + c.id)}">${t('Full car details')}</a></div></div>
<div class="room-b"><section class="desk ink" aria-label="${t('Bidding')}"><div class="row between"><span data-badge></span><span class="small muted">${t('Bidders')}: <span data-bidders>${n(bidders(a))}</span></span></div><div class="desk-n"><div><span class="small muted" data-pl></span><div class="cur price" data-cur aria-live="polite">${money(price(a))}</div></div><div data-clock></div></div><div data-status aria-live="polite"></div><div data-box></div></section>
<section class="panel bids"><h2>${t('Bids')}</h2><ol data-bids aria-live="polite" tabindex="0" aria-label="${t('Bids')}">${a.bids.map(b => bidRow(b)).join('') || `<li class="muted" data-nobid>${t('No bids yet')}</li>`}</ol></section></div>
<div class="room-i"><section><h2>${t('Auction rules')}</h2><dl class="kv"><div><dt>${t('Start price')}</dt><dd>${money(a.start)}</dd></div><div><dt>${t('Smallest raise')}</dt><dd>${money(a.step)}</dd></div><div><dt>${t('Late bids')}</dt><dd>${t('A bid in the last {n} seconds resets the clock to {n} seconds', { n: a.extra })}</dd></div><div><dt>${t('If you win')}</dt><dd>${t('Pay by bank transfer within {n} hours', { n: db.payment.hours })}</dd></div></dl></section><section><h2>${t('Specifications')}</h2><dl class="kv">${specRows(c).slice(0, 5).map(([k, v]) => `<div><dt>${k}</dt><dd><bdi>${v}</bdi></dd></div>`).join('')}</dl><div style="margin-block-start:18px">${seller(find('suppliers', c.sup))}</div></section></div></div></div><div class="stickybar" data-stick hidden><div><span class="xs muted">${t('Current bid')}</span><div class="price gold-t" data-cur2>${money(price(a))}</div></div><button type="button" class="btn gold grow" data-tobid>${t('Place bid')}</button></div>`; },
  mount(ctx) {
    const a = cur(), c = find('cars', a.car); let last; mountGallery(ctx);
    const amt = () => +String(ctx.$('[name="amt"]')?.value || '').replace(/\D/g, '');
    const paint = () => {
      const ph = phase(a), box = ctx.$('[data-box]'); ctx.$('[data-stick]').hidden = ph !== 'live';
      ctx.$('[data-badge]').innerHTML = ph === 'live' ? `<span class="pill live">${t('Live')}</span>` : `<span class="pill">${ph === 'upcoming' ? t('Upcoming') : ph === 'cancelled' ? t('Cancelled') : t('Ended')}</span>`;
      ctx.$('[data-pl]').textContent = ph === 'live' ? t('Current bid') : ph === 'upcoming' ? t('Start price') : t('Final bid');
      ctx.$('[data-clock]').innerHTML = ph === 'live' || ph === 'upcoming' ? `<span class="small muted">${ph === 'live' ? t('Ends in') : t('Starts in')}</span>${countdown(ph === 'live' ? a.to : a.from, 'big')}` : `<span class="small muted">${t('Ended on')}</span><b>${dateTime(a.to)}</b>`;
      if (ph === 'live') { if (!$('form', box)) box.innerHTML = `<form class="stack bidf" novalidate style="--gap:12px"><div class="field"><label for="amt">${t('Your bid')} <span class="optl">(${t('SAR')})</span></label><input class="input" id="amt" name="amt" inputmode="numeric" dir="ltr" autocomplete="off" aria-describedby="minb"><p class="hint" id="minb"></p></div><div class="chips" data-raise></div><button class="btn gold lg block" type="submit">${ic('gavel')}${t('Place bid')}</button><p class="xs muted">${t('Demo auction. Other bidders are simulated and no bid is binding.')}</p></form>`; mins(true); }
      else if (ph === 'upcoming') box.innerHTML = `<button type="button" class="btn gold lg block" data-remind>${ic('bell')}${t('Remind me when it starts')}</button>`;
      else if (leading(a) && ph === 'ended') box.innerHTML = a.paid ? `<div class="notice ok">${ic('circle-check')}<span>${t('You have started checkout for this car.')} <a class="link" href="${url('dashboard/buyer/bids.html')}">${t('My bids')}</a></span></div>` : `<div class="win stack" style="--gap:12px"><dl class="kv"><div><dt>${t('Winning bid')}</dt><dd>${money(price(a))}</dd></div><div><dt>${t('Auction fee')} (<bdi class="num">${db.payment.auctionCommission}%</bdi>)</dt><dd>${money(price(a) * db.payment.auctionCommission / 100)}</dd></div><div><dt>${t('Total to transfer')}</dt><dd class="price">${money(price(a) * (1 + db.payment.auctionCommission / 100))}</dd></div></dl><button type="button" class="btn gold lg block" data-win>${t('Continue to checkout')}</button></div>`;
      else box.innerHTML = `<a class="btn outline block" href="${url('pages/auctions.html')}">${t('See live auctions')}</a>`;
      state(); tick(ctx.main, end);
    };
    const mins = force => { const m = minBid(a), h = ctx.$('#minb'); if (!h) return; h.innerHTML = `${t('Smallest next bid')}: ${money(m)}`; const i = ctx.$('#amt'); if (force || amt() < m) { if (document.activeElement !== i) i.value = plain(m); } ctx.$('[data-raise]').innerHTML = [1, 3, 5].map(k => `<button type="button" class="chip" data-up="${m + a.step * (k - 1)}"><bdi class="num">+${plain(a.step * k)}</bdi></button>`).join(''); };
    const state = () => { const ph = phase(a), took = a.bids.some(b => b.who === 'me'), o = ctx.$('[data-status]'), l = leading(a), k = ph + took + l; if (k === last) return; last = k; o.innerHTML = !took ? '' : ph === 'live' ? (l ? `<div class="notice ok swap">${ic('trophy')}<span>${t('You are in the lead')}</span></div>` : `<div class="notice bad swap">${ic('circle-alert')}<span>${t('You have been outbid. Raise your bid to get back in.')}</span></div>`) : ph === 'ended' ? (l ? `<div class="notice gold swap">${ic('trophy')}<span>${t('You won this car. Finish checkout to keep it.')}</span></div>` : `<div class="notice swap">${ic('info')}<span>${t('Another bidder won this car.')}</span></div>`) : ''; };
    const added = r => { const ol = ctx.$('[data-bids]'); $('[data-nobid]', ol)?.remove(); ol.insertAdjacentHTML('afterbegin', bidRow(a.bids[0], true)); ctx.$('[data-bidders]').innerHTML = n(bidders(a)); ctx.$$('[data-cur], [data-cur2]').forEach(x => { x.innerHTML = money(price(a)); x.classList.remove('pulse'); void x.offsetWidth; x.classList.add('pulse'); }); mins(); state(); if (r.extended) { const k = ctx.$('[data-clock] [data-to]'); k.dataset.to = a.to; toast(t('Late bid. The clock went back to {n} seconds.', { n: a.extra }), { kind: 'gold', icon: 'timer' }); } };
    const end = () => ctx.later(400, () => { paint(); if (phase(a) === 'ended' && leading(a)) { toast(t('You won the {x}', { x: carName(c) }), { kind: 'gold', icon: 'trophy' }); notify('u-buyer', 'trophy', `You won the auction for the ${carNameEn(c)}`, `فزت بمزاد ${carName(c)}`, 'pages/auction.html?id=' + a.id); save(); } });
    const carNameEn = x => `${x.make} ${x.model} ${x.year}`;
    paint(); ctx.every(1000, () => tick(ctx.main, end));
    const loop = () => ctx.later(9000 + Math.random() * 9000, () => { const r = rival(a); if (r?.ok) { added(r); if (r.outbid) toast(t('Outbid. The price is now {p}.', { p: moneyText(price(a)) }), { kind: 'bad' }); } if (phase(a) === 'live') loop(); }); loop();
    ctx.on('click', '[data-up]', b => { ctx.$('#amt').value = plain(+b.dataset.up); });
    ctx.on('input', '#amt', i => { const v = i.value.replace(/\D/g, ''); i.value = v ? plain(+v) : ''; });
    ctx.on('submit', '.bidf', async (f, e) => {
      e.preventDefault(); const v = amt(), fl = $('.field', f); $('.err', fl)?.remove(); fl.classList.remove('bad');
      if (v < minBid(a)) { fl.classList.add('bad'); fl.insertAdjacentHTML('beforeend', `<p class="err" role="alert">${ic('circle-alert')}<span>${t('Bid {p} or more.', { p: moneyText(minBid(a)) })}</span></p>`); return ctx.$('#amt').focus(); }
      if (v > price(a) + a.step * 20 && !await confirmBox({ title: t('Bid {p}?', { p: moneyText(v) }), text: t('This is far above the current bid of {p}.', { p: moneyText(price(a)) }), yes: t('Place bid') })) return;
      if (!db.session.role) { db.session = { role: 'buyer', userId: 'u-buyer' }; save(); }
      await busy($('.btn.gold', f), () => wait(450)); const r = bid(a.id, v); if (!r.ok) return toast(r.err === 'min' ? t('Someone bid first. The smallest next bid is {p}.', { p: moneyText(minBid(a)) }) : r.err, { kind: 'bad' }) || mins(true);
      added(r); mins(true); toast(t('Bid placed: {p}', { p: moneyText(v) }), { kind: 'gold', icon: 'gavel' });
    });
    ctx.on('click', '[data-tobid]', () => { ctx.$('.bidf').scrollIntoView({ block: 'center' }); ctx.$('#amt').focus({ preventScroll: true }); });
    ctx.on('click', '[data-remind]', async b => { await busy(b, () => wait(300), t('Reminder set')); toast(t('We will add a notification when bidding opens.'), { icon: 'bell' }); });
    ctx.on('click', '[data-win]', async b => { await busy(b, () => wait(400)); a.paid = true; const tot = Math.round(price(a) * (1 + db.payment.auctionCommission / 100)), o = { id: 'OP-' + db.nextOrder++, buyer: 'u-buyer', sup: c.sup, items: [{ id: c.id, qty: 1, price: price(a) }], fee: tot - price(a), ship: 0, total: tot, status: 'awaiting_payment', address: db.addresses[0], note: '', at: Date.now(), due: Date.now() + db.payment.hours * 36e5, log: { placed: Date.now() } }; db.orders.unshift(o); db.lastOrders = [o.id]; save(); go('pages/order-placed.html'); });
  } };
export const pages = { auctions: hall, auction: room };
