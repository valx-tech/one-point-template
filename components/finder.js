/* Vehicle picker (make, model, year) and the photo search dialog. */
import { ic } from './icons.js';
import { partMedia } from './media.js';
import { t, L, money } from '../assets/js/core/i18n.js';
import { $, select, dialog, dropzone, esc, url, busy, validate, afterRender } from '../assets/js/core/ui.js';
import { makes, years } from '../data/data.js';
import { db } from '../assets/js/core/store.js';
import { wait } from '../assets/js/core/api.js';
export const makeOpts = () => makes.map(m => [m.id, L(m.name)]);
export const modelOpts = mk => (makes.find(m => m.id === mk)?.models || []).map(m => [m[0], L(m[1])]);
export const vehicle = (v = {}, bare) => `${select({ name: 'make', label: t('Make'), ph: t('Make'), options: makeOpts(), value: v.make, bare })}${select({ name: 'model', label: t('Model'), ph: t('Model'), options: modelOpts(v.make), value: v.model, disabled: !v.make, bare })}${select({ name: 'year', label: t('Year'), ph: t('Year'), options: years.map(y => [y, y]), value: v.year, bare })}`;
/** Keeps the model list in step with the chosen make. */
export function linkVehicle(ctx, root) {
  root.addEventListener('change', e => { if (e.target.name !== 'make') return; const m = root.querySelector('[name="model"]').closest('.sel'), tmp = document.createElement('div'); tmp.innerHTML = select({ name: 'model', label: t('Model'), ph: t('Model'), options: modelOpts(e.target.value), bare: true }); m.replaceWith(tmp.firstElementChild); }, true);
}
export const fits = (p, mk, md, y) => p.fits.some(f => (!mk || f[0] === mk) && (!md || f[1] === md) && (!y || (y >= f[2] && y <= f[3])));
export function photoSearch() {
  dialog({ title: t('Search by photo'), body: `<form class="stack" novalidate id="phs"><p class="muted">${t('Take a clear photo of the part or its label. A plain background helps.')}</p>${dropzone({ label: t('Part photo'), hint: t('JPG, PNG or WebP, up to 10 MB') })}<div data-out aria-live="polite"></div></form>`, foot: `<button class="btn" type="submit" form="phs">${ic('scan-search')}${t('Find matches')}</button>`,
    onMount: el => { const f = $('form', el); $('[name="files"]', f).dataset.req = t('Add a photo first.'); f.onsubmit = async e => { e.preventDefault(); if (!validate(f)) return; const o = $('[data-out]', el); o.innerHTML = '<div class="stack"><span class="sk" style="height:64px"></span><span class="sk" style="height:64px"></span></div>'; await busy($('footer .btn', el), () => wait(1100)); const r = db.parts.filter(p => p.status === 'live' && p.photo).slice(0, 3); o.innerHTML = `<div class="notice">${ic('info')}<span>${t('Demo result. Photo recognition needs an AI service, so these are sample matches.')}</span></div><ul class="stack" style="--gap:0;margin-block-start:8px">${r.map(p => `<li><a class="nitem" href="${url('pages/part.html?id=' + p.id)}"><span class="mini">${partMedia(p, { sizes: '80px' })}</span><span class="grow"><strong>${L(p.name)}</strong><br><bdi class="num small muted">${esc(p.pn)}</bdi></span><b class="price" style="font-size:1rem">${money(p.price)}</b></a></li>`).join('')}</ul>`; afterRender(o); }; } });
}
