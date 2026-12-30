/* Language: English text is the key; Arabic lives in /data/i18n/*.js. Add another language by adding another dictionary. */
export const prefs = (() => { try { return JSON.parse(localStorage.getItem('op:prefs')) || {}; } catch { return {}; } })();
prefs.lang = prefs.lang === 'en' ? 'en' : 'ar'; prefs.theme = prefs.theme === 'dark' ? 'dark' : 'light';
export const savePrefs = () => { try { localStorage.setItem('op:prefs', JSON.stringify(prefs)); } catch { /* storage off */ } };
let dict = {};
export const missing = new Set();
export const isAr = () => prefs.lang === 'ar';
export async function loadDict(area) {
  if (!isAr()) return;
  const packs = await Promise.all([import('../../../data/i18n/ar-common.js'), area === 'dash' ? import('../../../data/i18n/ar-dashboard.js') : import('../../../data/i18n/ar-public.js')]);
  dict = Object.assign({}, ...packs.map(p => p.default));
}
/** t('Order {n}', {n: 5}) */
export function t(key, vars) {
  let s = key;
  if (isAr()) { if (key in dict) s = dict[key]; else missing.add(key); }
  return vars ? s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '') : s;
}
/** Bilingual data value {en, ar}; plain strings pass through isolated so punctuation stays right. */
export const L = v => v == null ? '' : typeof v === 'object' ? (v[prefs.lang] || v.en) : v;
/** List separator: Arabic comma or Latin comma. */
export const sep = () => isAr() ? '، ' : ', ';
const nf = new Intl.NumberFormat('en-US');
export const n = v => `<bdi class="num">${nf.format(v)}</bdi>`;
export const plain = v => nf.format(v);
export const cur = () => t('SAR');
export const money = v => `<bdi class="num">${nf.format(Math.round(v))}</bdi> <small>${cur()}</small>`;
export const moneyText = v => `${nf.format(Math.round(v))} ${cur()}`;
const loc = () => isAr() ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-GB';
export const date = (ts, opt = { day: 'numeric', month: 'short', year: 'numeric' }) => new Intl.DateTimeFormat(loc(), opt).format(ts);
export const time = ts => date(ts, { hour: 'numeric', minute: '2-digit' });
export const dateTime = ts => date(ts, { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
export function ago(ts) {
  const m = Math.round((ts - Date.now()) / 6e4), r = new Intl.RelativeTimeFormat(isAr() ? 'ar-u-nu-latn' : 'en', { numeric: 'auto' });
  return Math.abs(m) < 60 ? r.format(m, 'minute') : Math.abs(m) < 1440 ? r.format(Math.round(m / 60), 'hour') : r.format(Math.round(m / 1440), 'day');
}
