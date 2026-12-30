/* DOM helpers and shared behaviour: dropdowns, tabs, accordions, dialogs, toasts, forms, reveal. */
import { t, prefs, L } from './i18n.js';
import { ic } from '../../../components/icons.js';
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/** Isolated user or supplier text, so mixed Arabic and English keep their punctuation. */
export const bdi = v => `<bdi>${esc(L(v))}</bdi>`;
export const url = p => window.OP_BASE + p;
export const param = k => new URLSearchParams(location.search).get(k);
export const go = p => { location.href = url(p); };
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let uidN = 0; export const nid = (p = 'x') => p + (++uidN);

/* Toasts */
export function toast(msg, { kind = '', icon = 'circle-check', link } = {}) {
  let box = $('.toasts'); if (!box) { box = document.createElement('div'); box.className = 'toasts'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite'); document.body.append(box); }
  const el = document.createElement('div'); el.className = 'toast ' + kind;
  el.innerHTML = `${ic(kind === 'bad' ? 'circle-alert' : icon)}<span>${msg}${link ? ` <a href="${url(link[0])}">${link[1]}</a>` : ''}</span><button class="icon-btn" aria-label="${t('Dismiss')}">${ic('x')}</button>`;
  const out = () => { el.classList.add('out'); setTimeout(() => el.remove(), 320); };
  $('button', el).onclick = out; box.append(el); while (box.children.length > 3) box.firstChild.remove(); setTimeout(out, 5200);
}

/* Dialogs: modal and drawer share one focus trap */
const stack = [];
export function dialog({ title, body, foot = '', drawer = false, width, onMount, onClose }) {
  const id = nid('dlg'), el = document.createElement('div'), last = document.activeElement;
  el.className = 'scrim' + (drawer ? ' drawer' : '');
  el.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="${id}" ${width ? `style="--mw:${width}px"` : ''}><header><h2 id="${id}" tabindex="-1">${title}</h2><button class="icon-btn" data-close aria-label="${t('Close')}">${ic('x')}</button></header><div class="body">${body}</div>${foot ? `<footer>${foot}</footer>` : ''}</section>`;
  document.body.append(el); document.documentElement.style.overflow = 'hidden'; $('#app')?.setAttribute('inert', '');
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
  const close = val => { if (!stack.includes(api)) return; stack.splice(stack.indexOf(api), 1); el.classList.remove('in'); setTimeout(() => el.remove(), 340); if (!stack.length) { document.documentElement.style.overflow = ''; $('#app')?.removeAttribute('inert'); } last?.isConnected && last.focus({ preventScroll: true }); onClose?.(val); };
  const api = { el, close }; stack.push(api);
  let downOn; el.addEventListener('pointerdown', e => { downOn = e.target; });
  el.addEventListener('click', e => { if ((e.target === el && downOn === el) || e.target.closest('[data-close]')) close(); });
  el.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !e.defaultPrevented) { e.stopPropagation(); close(); }
    if (e.key !== 'Tab') return;
    const f = $$('a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),textarea,select,[tabindex="0"]', el).filter(x => x.offsetParent !== null);
    if (!f.length) return; const [a, z] = [f[0], f.at(-1)];
    if (e.shiftKey && (document.activeElement === a || !el.contains(document.activeElement) || document.activeElement.tabIndex < 0)) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  });
  afterRender(el); onMount?.(el, api); ($('[autofocus]', el) || $('h2', el)).focus({ preventScroll: true });
  return api;
}
export const confirmBox = ({ title, text, yes, danger, field: fld }) => new Promise(res => {
  let val = null;
  dialog({ title, body: `<form novalidate class="stack" id="cf"><p class="muted">${text}</p>${fld || ''}</form>`, foot: `<button class="btn outline" data-close>${t('Cancel')}</button><button class="btn ${danger ? 'danger' : ''}" type="submit" form="cf">${yes}</button>`,
    onMount: (el, d) => { $('form', el).onsubmit = e => { e.preventDefault(); if (!validate(e.target)) return; val = Object.fromEntries(new FormData(e.target)); d.close(); }; }, onClose: () => res(val) });
});

/* Buttons that wait: busy, then a short success state */
export async function busy(btn, job, okText) {
  if (!btn || btn.classList.contains('busy')) return; const html = btn.innerHTML; btn.classList.add('busy'); btn.setAttribute('aria-busy', 'true');
  try { return await job(); } finally { btn.classList.remove('busy'); btn.removeAttribute('aria-busy'); if (okText) { btn.classList.add('done'); btn.innerHTML = `${ic('check')} ${okText}`; setTimeout(() => { btn.classList.remove('done'); btn.innerHTML = html; }, 1500); } }
}

/* Forms */
const rules = {
  email: v => /^\S+@\S+\.\S+$/.test(v) || t('Enter an email like name@example.com.'),
  phone: v => /^[+\d][\d\s-]{7,16}$/.test(v) || t('Enter a phone number with 8 digits or more.'),
  pass: v => (v.length >= 8 && /\d/.test(v)) || t('Use at least 8 characters with one number.'),
  num: v => (v !== '' && +v > 0) || t('Enter a number above 0.'),
  int: v => /^\d+$/.test(v) || t('Enter a whole number.'),
  otp: v => /^\d{6}$/.test(v) || t('Enter all 6 digits.'),
  iban: v => /^SA[\d\s]{22,30}$/i.test(v) || t('A Saudi IBAN starts with SA and has 24 characters.'),
};
export function checkField(input) {
  const f = input.closest('.field, .check-wrap'); if (!f) return true;
  const v = input.type === 'checkbox' ? (input.checked ? '1' : '') : input.value.trim(); let msg = '';
  if (input.dataset.req != null && !v) msg = input.dataset.req || t('Fill in this field.');
  else if (v && input.dataset.rule) { const r = rules[input.dataset.rule](v); if (r !== true) msg = r; }
  if (!msg && v && input.dataset.same) { const o = input.form.elements[input.dataset.same]; if (o.value !== input.value) msg = t('The two passwords do not match.'); }
  $('.err', f)?.remove(); f.classList.toggle('bad', !!msg); const target = input.type === 'hidden' ? $('.sel-btn', f) || $('input:not([type=hidden])', f) || input : input;
  target.setAttribute('aria-invalid', !!msg);
  if (msg) { const id = nid('err'); f.insertAdjacentHTML('beforeend', `<p class="err" id="${id}">${ic('circle-alert')}<span>${msg}</span></p>`); target.setAttribute('aria-describedby', id); } else target.removeAttribute('aria-describedby');
  return !msg;
}
export function validate(form) {
  const bad = [...form.elements].filter(i => i.dataset && (i.dataset.req != null || i.dataset.rule || i.dataset.same) && !i.disabled && !checkField(i));
  if (bad.length) { const f = bad[0].closest('.field, .check-wrap'); const x = bad[0].type === 'hidden' ? $('.sel-btn, .otp input', f) : bad[0]; x?.focus(); }
  return !bad.length;
}
export const field = ({ label, name, type = 'text', value = '', req, rule, hint, ph = '', ltr, full, same, area, auto, attrs = '', opt }) => {
  const id = nid('f'), a = `id="${id}" name="${name}" ${req ? `data-req="${typeof req === 'string' ? esc(req) : ''}" aria-required="true"` : ''} ${rule ? `data-rule="${rule}"` : ''} ${same ? `data-same="${same}"` : ''} ${ltr || ['email', 'tel', 'password', 'number'].includes(type) ? 'dir="ltr"' : ''} ${ph ? `placeholder="${esc(ph)}"` : ''} ${auto ? `autocomplete="${auto}"` : ''} ${attrs}`;
  const c = area ? `<textarea class="input" ${a}>${esc(value)}</textarea>` : `<input class="input" type="${type === 'number' ? 'text' : type}" ${type === 'number' ? 'inputmode="decimal"' : ''} value="${esc(value)}" ${a}>`;
  return `<div class="field ${full ? 'full' : ''}"><label for="${id}">${label}${opt ? ` <span class="optl">(${t('optional')})</span>` : ''}</label>${type === 'password' ? `<div class="with-btn">${c}<button type="button" class="icon-btn" data-act="peek" aria-label="${t('Show password')}">${ic('eye')}</button></div>` : c}${hint ? `<p class="hint">${hint}</p>` : ''}</div>`;
};
/** Custom dropdown. options: [[value, label], ...]. The hidden input fires "change". */
export const select = ({ name, options, value = '', label, ph, req, full, disabled, bare }) => {
  const id = nid('s'), cur = options.find(o => String(o[0]) === String(value));
  const core = `<div class="sel" data-sel><input type="hidden" name="${name}" value="${esc(cur ? cur[0] : '')}" ${req ? 'data-req=""' : ''}><button type="button" class="sel-btn" id="${id}" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}l" ${bare ? `aria-label="${esc(label)}"` : `aria-labelledby="${id}t ${id}"`} ${disabled ? 'disabled' : ''}><span class="${cur ? '' : 'ph-text'}">${cur ? cur[1] : ph || t('Choose')}</span>${ic('chevron-down')}</button><ul class="pop" role="listbox" id="${id}l" aria-label="${esc(label)}">${options.map((o, i) => `<li class="opt" role="option" id="${id}o${i}" data-v="${esc(o[0])}" aria-selected="${cur === o}"><span>${o[1]}</span>${ic('check')}</li>`).join('')}</ul></div>`;
  return bare ? core : `<div class="field ${full ? 'full' : ''}"><span class="label" id="${id}t">${label}</span>${core}</div>`;
};
export const check = ({ name, label, on, type = 'checkbox', value = '1', req, cls = 'check' }) => `<div class="check-wrap"><label class="${cls}"><input type="${type}" name="${name}" value="${esc(value)}" ${on ? 'checked' : ''} ${cls === 'switch' ? 'role="switch"' : ''} ${req ? `data-req="${esc(req)}"` : ''}><span>${label}</span></label></div>`;
export const otp = () => `<div class="field" data-otp><span class="label" id="otp-l">${t('6-digit code')}</span><input type="hidden" name="code" data-req="" data-rule="otp"><div class="otp" role="group" aria-labelledby="otp-l">${[1, 2, 3, 4, 5, 6].map(i => `<input class="input" inputmode="numeric" maxlength="1" autocomplete="${i === 1 ? 'one-time-code' : 'off'}" aria-label="${t('Digit {n}', { n: i })}">`).join('')}</div></div>`;
export const dropzone = ({ name = 'files', max = 1, label, hint, accept = 'image/*' }) => `<div class="field"><span class="label">${label}</span><div class="drop" data-drop data-max="${max}">${ic('upload')}<strong>${t('Choose a file or drop it here')}</strong><span class="hint">${hint || ''}</span><input type="file" accept="${accept}" ${max > 1 ? 'multiple' : ''} aria-label="${esc(label)}"></div><div class="files" data-files></div><input type="hidden" name="${name}"></div>`;
export const tabs = (items, cur, { name = 'tabs', seg, gold, label } = {}) => `<div class="tabs ${seg ? 'seg' : ''} ${gold ? 'gold' : ''}" role="tablist" data-tabs="${name}" aria-label="${esc(label || t('Sections'))}">${items.map(([v, l, c]) => `<button type="button" class="tab" role="tab" data-v="${v}" aria-selected="${v === cur}" tabindex="${v === cur ? 0 : -1}">${l}${c != null ? `<span class="ct">${c}</span>` : ''}</button>`).join('')}<span class="tab-ind"></span></div>`;
export const accordion = items => items.map(([q, a]) => { const id = nid('a'); return `<div class="acc"><h3><button class="acc-btn" aria-expanded="false" aria-controls="${id}">${q}${ic('plus')}</button></h3><div class="acc-body" id="${id}"><div><p>${a}</p></div></div></div>`; }).join('');
export const crumbs = list => `<nav aria-label="${t('Breadcrumb')}"><ol class="crumbs">${list.map(([l, h], i) => i === list.length - 1 ? `<li><span aria-current="page">${l}</span></li>` : `<li><a href="${url(h)}">${l}</a>${ic('chevron-right', 'flip')}</li>`).join('')}</ol></nav>`;
export const empty = (icon, title, text, action = '') => `<div class="empty">${ic(icon)}<h3>${title}</h3><p>${text}</p>${action}</div>`;
export const pager = (page, pages) => pages < 2 ? '' : `<nav class="pager" aria-label="${t('Pages')}"><button type="button" data-pg="${page - 1}" ${page === 1 ? 'disabled' : ''} aria-label="${t('Previous page')}">${ic('chevron-left', 'flip')}</button>${Array.from({ length: pages }, (_, i) => `<button type="button" data-pg="${i + 1}" ${page === i + 1 ? 'aria-current="page"' : ''}>${i + 1}</button>`).join('')}<button type="button" data-pg="${page + 1}" ${page === pages ? 'disabled' : ''} aria-label="${t('Next page')}">${ic('chevron-right', 'flip')}</button></nav>`;
export const menu = (items, { label, cls = '', btn } = {}) => `<div class="menu ${cls}" data-menu>${btn || `<button type="button" class="icon-btn" aria-haspopup="menu" aria-expanded="false" aria-label="${esc(label || t('Actions'))}">${ic('ellipsis')}</button>`}<div class="pop" role="menu">${items.filter(Boolean).map(m => typeof m === 'string' ? m : m.href ? `<a class="mi" role="menuitem" href="${url(m.href)}">${ic(m.icon)}${m.label}</a>` : `<button type="button" class="mi ${m.danger ? 'danger' : ''}" role="menuitem" data-act="${m.act}" data-id="${esc(m.id ?? '')}">${ic(m.icon)}${m.label}</button>`).join('')}</div></div>`;

/* Things that need measuring after HTML lands */
const reveal = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); if (e.target.dataset.count) countUp(e.target); } }), { rootMargin: '0px 0px -6% 0px', threshold: .05 });
function countUp(el) {
  const to = +el.dataset.count, f = new Intl.NumberFormat('en-US'); if (calm()) return; const s = performance.now();
  (function step(now) { const k = Math.min(1, (now - s) / 900); el.textContent = f.format(Math.round(to * (1 - (1 - k) ** 3))); k < 1 && requestAnimationFrame(step); })(s);
}
export const moveTab = tl => { const on = $('[aria-selected="true"]', tl), i = $('.tab-ind', tl); if (on && i) { i.style.width = on.offsetWidth + 'px'; i.style.transform = `translateX(${on.offsetLeft}px)`; } };
export function afterRender(root = document) {
  $$('.ph img:not(.ready)', root).forEach(i => { if (i.complete && i.naturalWidth) i.classList.add('ready'); });
  $$('.rv:not(.in), [data-count]', root).forEach(e => reveal.observe(e));
  requestAnimationFrame(() => $$('.tabs', root).forEach(moveTab));
  document.fonts?.ready.then(() => $$('.tabs', root).forEach(moveTab));
}

const closeAll = except => $$('.sel.open, .menu.open').forEach(o => { if (o === except) return; o.classList.remove('open'); $('[aria-expanded]', o)?.setAttribute('aria-expanded', 'false'); });
function openPop(box) {
  closeAll(box); const r = box.getBoundingClientRect(), h = Math.min(300, $('.pop', box).scrollHeight);
  box.classList.toggle('up', innerHeight - r.bottom < h + 12 && r.top > h + 80); box.classList.add('open'); $('[aria-expanded]', box).setAttribute('aria-expanded', 'true');
}
const setOn = (sel, li) => { $$('.opt.on', sel).forEach(o => o.classList.remove('on')); if (li) { li.classList.add('on'); li.scrollIntoView({ block: 'nearest' }); $('.sel-btn', sel).setAttribute('aria-activedescendant', li.id); } };
export function pick(sel, li, quiet) {
  $$('.opt', sel).forEach(o => o.setAttribute('aria-selected', o === li)); const s = $('.sel-btn span', sel); s.innerHTML = $('span', li).innerHTML; s.className = '';
  const inp = $('input', sel); inp.value = li.dataset.v; if (sel.closest('.field.bad')) checkField(inp); if (!quiet) inp.dispatchEvent(new Event('change', { bubbles: true }));
}
let typed = '', typedAt = 0;

/** Wire delegated behaviour once per page load. */
export function behaviours() {
  document.addEventListener('load', e => { if (e.target.matches?.('.ph img')) e.target.classList.add('ready'); }, true);
  document.addEventListener('error', e => { const i = e.target; if (i.matches?.('.ph img') && !i.dataset.failed) { i.dataset.failed = '1'; i.removeAttribute('srcset'); i.src = url('assets/images/fallback.svg'); } }, true);
  document.addEventListener('click', e => {
    const sb = e.target.closest('.sel-btn'), sel = e.target.closest('.sel'), mb = e.target.closest('[data-menu] > [aria-haspopup]');
    if (sb) { sel.classList.contains('open') ? closeAll() : (openPop(sel), setOn(sel, $('[aria-selected="true"]', sel))); return; }
    const op = e.target.closest('.opt'); if (op && sel) { pick(sel, op); closeAll(); $('.sel-btn', sel).focus(); return; }
    if (mb) { const m = mb.parentElement; m.classList.contains('open') ? closeAll() : openPop(m); return; }
    if (e.target.closest('.menu .mi')) closeAll(); else if (!e.target.closest('.menu .pop')) closeAll();
    const ab = e.target.closest('.acc-btn'); if (ab) ab.setAttribute('aria-expanded', ab.getAttribute('aria-expanded') !== 'true');
    const tb = e.target.closest('[role="tab"]'); if (tb) selectTab(tb);
    const pk = e.target.closest('[data-act="peek"]'); if (pk) { const i = pk.previousElementSibling, sh = i.type === 'password'; i.type = sh ? 'text' : 'password'; pk.innerHTML = ic(sh ? 'eye-off' : 'eye'); pk.setAttribute('aria-label', sh ? t('Hide password') : t('Show password')); }
    const cp = e.target.closest('[data-copy]'); if (cp) copy(cp);
    const st = e.target.closest('.stepper button'); if (st) { const b = st.parentElement, i = $('input', b); setQty(b, +i.value + +st.dataset.d); }
    const rf = e.target.closest('[data-unfile]'); if (rf) { const f = rf.closest('.field'); rf.closest('.file').remove(); syncFiles(f); }
  });
  document.addEventListener('keydown', e => {
    const sb = e.target.closest?.('.sel-btn');
    if (sb) {
      const sel = sb.parentElement, open = sel.classList.contains('open'), os = $$('.opt', sel), at = os.findIndex(o => o.classList.contains('on'));
      if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) { e.preventDefault(); if (!open) { openPop(sel); setOn(sel, $('[aria-selected="true"]', sel) || os[0]); } else setOn(sel, os[e.key === 'Home' ? 0 : e.key === 'End' ? os.length - 1 : Math.max(0, Math.min(os.length - 1, at + (e.key === 'ArrowDown' ? 1 : -1)))]); }
      else if ((e.key === 'Enter' || e.key === ' ') && open) { e.preventDefault(); if (os[at]) pick(sel, os[at]); closeAll(); }
      else if (e.key === 'Escape' && open) { e.preventDefault(); e.stopPropagation(); closeAll(); } else if (e.key === 'Tab') closeAll();
      else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && e.key !== ' ') { const now = Date.now(); typed = now - typedAt < 700 ? typed + e.key.toLowerCase() : e.key.toLowerCase(); typedAt = now; if (!open) openPop(sel); setOn(sel, os.find(o => o.textContent.trim().toLowerCase().startsWith(typed))); }
      return;
    }
    const m = e.target.closest?.('[data-menu]');
    if (m) { const its = $$('.mi, .nitem', m), i = its.indexOf(document.activeElement), open = m.classList.contains('open'); if (e.key === 'Escape' && open) { e.preventDefault(); closeAll(); $('[aria-haspopup]', m).focus(); } if (['ArrowDown', 'ArrowUp'].includes(e.key)) { e.preventDefault(); if (!open) openPop(m); setTimeout(() => its.at((i + (e.key === 'ArrowDown' ? 1 : -1) + its.length) % its.length)?.focus(), 30); } }
    const tb = e.target.closest?.('[role="tab"]');
    if (tb && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) { e.preventDefault(); const l = $$('[role="tab"]', tb.parentElement), d = (e.key === 'ArrowRight') === (document.dir !== 'rtl') ? 1 : -1, i = e.key === 'Home' ? 0 : e.key === 'End' ? l.length - 1 : (l.indexOf(tb) + d + l.length) % l.length; l[i].focus(); selectTab(l[i]); }
  });
  document.addEventListener('input', e => {
    const o = e.target.closest?.('[data-otp]');
    if (o && e.target.matches('.otp input')) { const bx = $$('.otp input', o), i = bx.indexOf(e.target); e.target.value = e.target.value.replace(/\D/g, '').slice(-1); if (e.target.value) bx[i + 1]?.focus(); syncOtp(o, bx); }
    if (e.target.closest?.('.field.bad, .check-wrap.bad')) checkField(e.target.type === 'file' ? $('input[type=hidden]', e.target.closest('.field')) : e.target.matches('.otp input') ? $('input[type=hidden]', o) : e.target);
    if (e.target.matches?.('.stepper input')) setQty(e.target.parentElement, +e.target.value.replace(/\D/g, '') || 1, true);
  });
  document.addEventListener('focusout', e => { if (e.target.matches?.('.input[data-rule]') && e.target.value) checkField(e.target); if (e.target.closest?.('.menu.open') && e.relatedTarget && !e.target.closest('.menu').contains(e.relatedTarget)) closeAll(); });
  document.addEventListener('keydown', e => { if (e.key === 'Backspace' && e.target.matches?.('.otp input') && !e.target.value) e.target.previousElementSibling?.focus(); });
  document.addEventListener('paste', e => { const o = e.target.closest?.('[data-otp]'); if (!o) return; const d = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6); if (!d) return; e.preventDefault(); const bx = $$('.otp input', o); bx.forEach((b, i) => { b.value = d[i] || ''; }); bx[Math.min(5, d.length)].focus(); syncOtp(o, bx); });
  document.addEventListener('change', e => { if (e.target.type === 'file' && e.target.closest('[data-drop]')) { addFiles(e.target.closest('.field'), [...e.target.files]); e.target.value = ''; } if (e.target.type === 'checkbox' && e.target.closest('.check-wrap.bad')) checkField(e.target); });
  for (const ev of ['dragover', 'dragleave', 'drop']) document.addEventListener(ev, e => { const d = e.target.closest?.('[data-drop]'); if (!d) return; e.preventDefault(); d.classList.toggle('over', ev === 'dragover'); if (ev === 'drop') addFiles(d.closest('.field'), [...e.dataTransfer.files]); });
  let rz; addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => $$('.tabs').forEach(moveTab)); });
}
const syncOtp = (o, bx) => { $('input[type=hidden]', o).value = bx.map(b => b.value).join(''); };
export function selectTab(tb) { const tl = tb.closest('[role="tablist"]'); if (tb.getAttribute('aria-selected') === 'true') return; $$('[role="tab"]', tl).forEach(x => { x.setAttribute('aria-selected', x === tb); x.tabIndex = x === tb ? 0 : -1; }); moveTab(tl); tb.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: calm() ? 'auto' : 'smooth' }); tl.dispatchEvent(new CustomEvent('tab', { bubbles: true, detail: tb.dataset.v })); }
export function setQty(box, v, quiet) { const i = $('input', box), max = +box.dataset.max || 999, x = Math.max(1, Math.min(max, v)); i.value = x; $('[data-d="-1"]', box).disabled = x <= 1; $('[data-d="1"]', box).disabled = x >= max; box.dispatchEvent(new CustomEvent('qty', { bubbles: true, detail: x })); }
export const stepper = (v, max, label) => `<div class="stepper" data-max="${max}"><button type="button" data-d="-1" ${v <= 1 ? 'disabled' : ''} aria-label="${t('One less')}">${ic('minus')}</button><input inputmode="numeric" value="${v}" aria-label="${esc(label || t('Quantity'))}"><button type="button" data-d="1" ${v >= max ? 'disabled' : ''} aria-label="${t('One more')}">${ic('plus')}</button></div>`;
async function copy(b) {
  const v = b.dataset.copy; let ok = true; try { await navigator.clipboard.writeText(v); } catch { const x = document.createElement('textarea'); x.value = v; x.style.cssText = 'position:fixed;opacity:0'; document.body.append(x); x.select(); ok = document.execCommand('copy'); x.remove(); }
  if (!ok) return toast(t('Copying is blocked here. Select the text instead.'), { kind: 'bad' });
  const h = b.innerHTML; b.innerHTML = `${ic('check')} ${t('Copied')}`; toast(t('Copied: {v}', { v: `<bdi class="num">${esc(v)}</bdi>` })); setTimeout(() => { b.innerHTML = h; }, 1600);
}
function syncFiles(f) { const names = $$('.file', f).map(x => x.dataset.name), h = $('input[type=hidden]', f); h.value = names.join(', '); if (f.classList.contains('bad')) checkField(h); f.dispatchEvent(new CustomEvent('files', { bubbles: true, detail: names })); }
function addFiles(f, files) {
  const box = $('[data-files]', f), max = +$('[data-drop]', f).dataset.max;
  for (const file of files) {
    if (file.size > 10485760) { toast(t('{f} is over 10 MB. Choose a smaller file.', { f: esc(file.name) }), { kind: 'bad' }); continue; }
    if (max === 1) box.innerHTML = ''; else if (box.children.length >= max) { toast(t('You can add up to {n} files.', { n: max }), { kind: 'bad' }); break; }
    const src = file.type.startsWith('image/') ? URL.createObjectURL(file) : '';
    box.insertAdjacentHTML('beforeend', `<div class="file swap" data-name="${esc(file.name)}">${src ? `<img src="${src}" alt="">` : `<i class="th">${ic('file-text')}</i>`}<span><bdi>${esc(file.name)}</bdi></span><button type="button" class="icon-btn" data-unfile aria-label="${t('Remove file')}">${ic('x')}</button></div>`);
  }
  syncFiles(f);
}
export { prefs };
