/* Photos, the printed parts label and the logo mark. */
import { photos } from '../data/photos.js';
import { L, t, isAr } from '../assets/js/core/i18n.js';
import { esc, url } from '../assets/js/core/ui.js';
export function src(key, w) {
  const p = photos[key]; if (p.src) return url(p.src);
  return p.u ? `https://images.unsplash.com/photo-${p.u}?auto=format&fm=webp&q=70&w=${w}` : `https://images.pexels.com/photos/${p.p}/pexels-photo-${p.p}.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=${w}`;
}
/** sizes = the CSS "sizes" value, so phones download small files. */
export function photo(key, { sizes = '(max-width: 640px) 92vw, 400px', cls = '', eager, alt } = {}) {
  const p = photos[key]; if (!p) return `<span class="ph ${cls}"></span>`;
  const set = p.src ? '' : `srcset="${[400, 800, 1200, 1800].map(w => `${src(key, w)} ${w}w`).join(', ')}" sizes="${sizes}"`;
  return `<span class="ph ${cls}"><img src="${src(key, 800)}" ${set} width="1200" height="${Math.round(1200 / p.r)}" alt="${esc(alt ?? L(p))}" style="object-position:${p.at}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></span>`;
}
function bars(seed) { let x = 4, h = 0, out = ''; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0; while (x < 196) { h = (h * 1103515245 + 12345) >>> 0; const w = 1 + (h >>> 16) % 4; out += `M${x} 0h${w}v40h-${w}z`; x += w + 1 + (h >>> 20) % 3; } return out; }
/** The sticker from a real parts box. Used whenever a part has no photo. */
export const plabel = p => `<div class="plabel" role="img" aria-label="${esc(L(p.name))}, ${esc(p.pn)}"><div class="bar"><span>One Point</span><span dir="auto">${esc(p.origin || (isAr() ? 'قطع غيار' : 'Spare part'))}</span></div><div class="mid"><div class="pn">${esc(p.pn)}</div><div class="nm" dir="${isAr() ? 'rtl' : 'ltr'}">${esc(L(p.name))}</div></div><div class="codes"><svg viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true"><path fill="#131a22" d="${bars(p.pn)}"/></svg><div class="qty">QTY 1</div></div></div>`;
export const partMedia = (p, o) => p.photo ? photo(p.photo, { alt: L(p.name), ...o }) : plabel(p);
export const logo = `<svg viewBox="0 0 32 32" aria-hidden="true"><path class="ring" d="M27.6 11.6A12.5 12.5 0 1 1 20.4 4.3" fill="none" stroke-width="4.2" stroke-linecap="round"/><circle class="pt" cx="25.4" cy="6.6" r="4"/></svg><b>One Point</b>`;
