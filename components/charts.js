/* Small SVG charts: bar (one or two series) and line. One axis, hover and keyboard tooltip, table view for screen readers. */
import { t, plain, isAr } from '../assets/js/core/i18n.js';
import { $, $$, esc } from '../assets/js/core/ui.js';
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('go'); seen.unobserve(e.target); } }), { threshold: .2 });
const nice = m => { const p = 10 ** Math.floor(Math.log10(m || 1)); return [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].map(k => k * p).find(v => v >= m); };
const short = v => v >= 1000 ? plain(v / 1000) + 'K' : plain(v);
export function chart(el, { type = 'bar', labels, data, names, h = 230, fmt = plain, label }) {
  const multi = Array.isArray(data[0]), S = multi ? data : [data], N = labels.length, rtl = isAr();
  el.className = 'chart'; el.innerHTML = `<div data-svg></div><div class="chart-tip" aria-hidden="true"></div>${multi ? `<div class="legend" style="margin-block-start:10px">${names.map((x, i) => `<span><i class="${i ? 's2' : ''}"></i>${x}</span>`).join('')}</div>` : ''}<table class="sr"><caption>${label}</caption><thead><tr><th>${t('Period')}</th>${S.map((_, i) => `<th>${names?.[i] || label}</th>`).join('')}</tr></thead><tbody>${labels.map((l, i) => `<tr><th>${l}</th>${S.map(s => `<td>${fmt(s[i])}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const box = $('[data-svg]', el), tip = $('.chart-tip', el); let W = 0;
  const draw = () => {
    const w = Math.round(el.clientWidth); if (!w || w === W) return; W = w;
    const top = 12, bot = 26, ax = 38, max = nice(Math.max(...S.flat())), ih = h - top - bot, iw = w - ax, X0 = rtl ? 0 : ax, step = iw / N;
    const cx = i => X0 + (rtl ? N - 1 - i : i) * step + step / 2, y = v => top + ih - v / max * ih;
    const grid = [0, .25, .5, .75, 1].map(k => `<line class="gridl" x1="${X0}" x2="${X0 + iw}" y1="${y(max * k)}" y2="${y(max * k)}"/><text x="${rtl ? w : 0}" y="${y(max * k) + 4}" text-anchor="${rtl ? 'end' : 'start'}" direction="ltr">${short(max * k)}</text>`).join('');
    const lw = Math.max(...labels.map(l => String(l).length)) * 6.6 + 10, ev = Math.ceil(lw / step);
    const xs = labels.map((l, i) => i % ev ? '' : `<text x="${cx(i)}" y="${h - 6}" text-anchor="middle">${l}</text>`).join('');
    let marks;
    if (type === 'bar') { const bw = Math.max(3, Math.min(26, (step * .62 - (S.length - 1) * 2) / S.length)), tot = bw * S.length + 2 * (S.length - 1); marks = S.map((s, k) => s.map((v, i) => { const x = cx(i) - tot / 2 + k * (bw + 2), yy = y(v), r = Math.min(4, bw / 2, top + ih - yy); return `<path class="bar ${k ? 's2' : ''}" style="animation-delay:${i * 35}ms" d="M${x} ${top + ih}V${yy + r}q0-${r} ${r}-${r}h${bw - 2 * r}q${r} 0 ${r} ${r}V${top + ih}z"/>`; }).join('')).join(''); }
    else { const pts = data.map((v, i) => `${cx(i)} ${y(v)}`); marks = `<path class="area" d="M${cx(0)} ${top + ih}L${pts.join('L')}L${cx(N - 1)} ${top + ih}z"/><path class="line" pathLength="1" d="M${pts.join('L')}"/><line class="cross" y1="${top}" y2="${top + ih}"/><circle class="mk" r="5"/>`; }
    box.innerHTML = `<svg height="${h}" viewBox="0 0 ${w} ${h}" role="group" aria-label="${esc(label)}">${grid}${marks}${xs}${labels.map((l, i) => `<rect class="hit" tabindex="${i ? -1 : 0}" data-i="${i}" role="img" aria-label="${esc(l + ': ' + S.map(s => fmt(s[i])).join(', '))}" x="${cx(i) - step / 2}" y="0" width="${step}" height="${h - bot}"/>`).join('')}</svg>`;
    const show = i => { const cr = $('.cross', box), mk = $('.mk', box), top0 = Math.min(...S.map(s => y(s[i]))); if (cr) { cr.setAttribute('x1', cx(i)); cr.setAttribute('x2', cx(i)); cr.style.opacity = 1; mk.setAttribute('cx', cx(i)); mk.setAttribute('cy', y(data[i])); mk.style.opacity = 1; } tip.innerHTML = `${labels[i]}${S.map((s, k) => `<b>${multi ? names[k] + ': ' : ''}${fmt(s[i])}</b>`).join('')}`; tip.style.opacity = 1; const tw = tip.offsetWidth; tip.style.transform = `translate(${Math.max(0, Math.min(w - tw, cx(i) - tw / 2))}px, ${Math.max(0, top0 - tip.offsetHeight - 10)}px)`; $$('.bar', box).forEach((b, j) => { b.style.opacity = j % N === i ? 1 : .45; }); };
    const hide = () => { tip.style.opacity = 0; $$('.cross,.mk', box).forEach(x => { x.style.opacity = 0; }); $$('.bar', box).forEach(b => { b.style.opacity = ''; }); };
    box.onpointermove = e => { const r = e.target.closest('.hit'); r && show(+r.dataset.i); }; box.onpointerleave = hide; box.onfocusin = e => e.target.matches('.hit') && show(+e.target.dataset.i); box.onfocusout = hide;
    box.onkeydown = e => { const d = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key]; if (!d) return; e.preventDefault(); const i = Math.max(0, Math.min(N - 1, +e.target.dataset.i + d)); $(`[data-i="${i}"]`, box).focus(); };
  };
  draw(); new ResizeObserver(draw).observe(el); seen.observe(el);
}
