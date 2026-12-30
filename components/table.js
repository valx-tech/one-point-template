/* Sortable, searchable, paged data table. Rows become cards on phones. */
import { ic } from './icons.js';
import { t } from '../assets/js/core/i18n.js';
import { $, $$, esc, pager, empty, select, afterRender } from '../assets/js/core/ui.js';
/** cols: [{label, get?, cell(row), end?, first?, acts?}]; filters: [{name, label, options, test(row, v)}] */
export function table(el, { cols, rows, search, filters = [], size = 8, none, tools = '', label, sort }) {
  const st = { q: '', pg: 1, by: sort?.[0] ?? -1, dir: sort?.[1] ?? 1, f: {} };
  const data = () => {
    let r = rows().filter(x => (!st.q || search(x).toLowerCase().includes(st.q.toLowerCase())) && filters.every(f => !st.f[f.name] || f.test(x, st.f[f.name])));
    const c = cols[st.by]; if (c?.get) r = [...r].sort((a, b) => { const x = c.get(a), y = c.get(b); return (typeof x === 'string' ? x.localeCompare(y) : x - y) * st.dir; }); return r;
  };
  el.innerHTML = `<div class="panel" style="overflow:clip visible">${search || filters.length || tools ? `<div class="tbl-tools">${search ? `<div class="search">${ic('search')}<input class="input" type="search" placeholder="${t('Search')}" aria-label="${esc(t('Search') + ' ' + (label || ''))}"></div>` : ''}${filters.map(f => select({ name: f.name, label: f.label, options: [['', f.label], ...f.options], bare: true, value: '' })).join('')}<div class="end row">${tools}</div></div>` : ''}<div data-body></div></div>`;
  const draw = () => {
    const r = data(), pages = Math.max(1, Math.ceil(r.length / size)); st.pg = Math.min(st.pg, pages); const view = r.slice((st.pg - 1) * size, st.pg * size);
    $('[data-body]', el).innerHTML = !r.length ? (none && !st.q && !Object.values(st.f).some(Boolean) ? none : empty('search-x', t('Nothing matches'), t('Try another word or clear the filters.'))) : `<div><table class="tbl cards-sm"><caption class="sr">${label || ''}</caption><thead><tr>${cols.map((c, i) => `<th scope="col" class="${c.end ? 'e' : ''}" ${st.by === i ? `aria-sort="${st.dir > 0 ? 'ascending' : 'descending'}"` : ''}>${c.get ? `<button type="button" data-sort="${i}">${c.label}${ic(st.by === i ? (st.dir > 0 ? 'arrow-up' : 'arrow-down') : 'arrow-up-down')}</button>` : c.acts ? `<span class="sr">${t('Actions')}</span>` : c.label}</th>`).join('')}</tr></thead><tbody>${view.map(x => `<tr>${cols.map(c => `<td data-l="${esc(c.label)}" class="${c.first ? 'first' : ''} ${c.end ? 'e' : ''} ${c.acts ? 'acts' : ''}">${c.cell(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${r.length > size ? `<div class="tbl-foot"><span>${t('{a} to {b} of {c}', { a: (st.pg - 1) * size + 1, b: Math.min(r.length, st.pg * size), c: r.length })}</span>${pager(st.pg, pages)}</div>` : ''}`;
    afterRender(el);
  };
  el.oninput = e => { if (e.target.type === 'search') { st.q = e.target.value.trim(); st.pg = 1; draw(); } };
  el.onchange = e => { if (e.target.closest('.tbl-tools .sel')) { st.f[e.target.name] = e.target.value; st.pg = 1; draw(); } };
  el.onclick = e => { const s = e.target.closest('[data-sort]'), p = e.target.closest('[data-pg]'); if (s) { const i = +s.dataset.sort; st.dir = st.by === i ? -st.dir : 1; st.by = i; draw(); $(`[data-sort="${i}"]`, el).focus(); } if (p) { st.pg = +p.dataset.pg; draw(); } };
  draw(); return { draw };
}
