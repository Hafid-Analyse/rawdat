/* مجسّم معماري للروضات، ورواق الإنجاز، وقوس النتيجة. كل الأشكال تُحسب هنا، ولا صور جاهزة.
   الجدران والأرض تأخذ ألوانها من الثيم (CSS)، والأبواب والقباب من لون كل روضة. */
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => '#' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');
const f1 = n => Math.round(n * 10) / 10;
const tone = (c, f) => c[0] === '#' ? f === 'L' ? c : f === 'R' ? mix(c, '#101828', .26) : mix(c, '#ffffff', .22) : `var(--${c}-${f})`;
export const KG_COLORS = ['#C0563F', '#2F7D5B', '#2C6FA8', '#6E5A97', '#1F8787', '#BF861F'];

function world(u, ox, oy) {
  const pt = (x, y, z) => [f1(ox + (x - y) * .866 * u), f1(oy + (x + y) * .5 * u - z * u)];
  const poly = (ps, fill, o = '') => `<polygon points="${ps.map(p => p.join()).join(' ')}" style="fill:${fill};stroke:${fill}" stroke-width=".7" stroke-linejoin="round" ${o}/>`;
  const L = (x, y, z, w, d) => (a, b) => pt(x + a, y + d, z + b), R = (x, y, z, w, d) => (a, b) => pt(x + w, y + d - a, z + b);
  const archPts = (F, a, b, w, h) => { const r = w / 2, s = [F(a, b)]; for (let i = 0; i <= 10; i++) { const t = Math.PI - Math.PI * i / 10; s.push(F(a + r + Math.cos(t) * r, b + h - r + Math.sin(t) * r)); } s.push(F(a + w, b)); return s; };
  const W = {
    pt, poly,
    box: (x, y, z, w, d, h, c = 'wall') => poly([pt(x, y + d, z + h), pt(x + w, y + d, z + h), pt(x + w, y, z + h), pt(x, y, z + h)], tone(c, 'T')) + poly([pt(x, y + d, z), pt(x + w, y + d, z), pt(x + w, y + d, z + h), pt(x, y + d, z + h)], tone(c, 'L')) + poly([pt(x + w, y + d, z), pt(x + w, y, z), pt(x + w, y, z + h), pt(x + w, y + d, z + h)], tone(c, 'R')),
    arch: (side, x, y, z, w, d, a, b, aw, ah, c) => poly(archPts((side === 'L' ? L : R)(x, y, z, w, d), a, b, aw, ah), tone(c, side)),
    win: (side, x, y, z, w, d, a, b, aw, ah, on) => poly(archPts((side === 'L' ? L : R)(x, y, z, w, d), a, b, aw, ah), on ? '#F0BE55' : `var(--glass-${side})`),
    dome(x, y, z, r, c) { const [cx, cy] = pt(x, y, z), a = f1(r * 1.225 * u), b = f1(r * .707 * u); return `<path d="M${f1(cx - a)} ${cy}a${a} ${a} 0 0 1 ${a * 2} 0a${a} ${b} 0 0 1 ${-a * 2} 0z" style="fill:${tone(c, 'L')}"/><path d="M${cx} ${f1(cy - a)}a${a} ${a} 0 0 1 ${a} ${a}a${a} ${b} 0 0 1 ${f1(-a * .8)} ${f1(b * .95)}q${f1(a * .5)} ${f1(-a * .9)} ${f1(-a * .2)} ${f1(-a - b * .95)}z" style="fill:${tone(c, 'R')}" opacity=".8"/><path d="M${cx} ${f1(cy - a)}v${f1(-u * .32)}" style="stroke:${tone(c, 'R')}" stroke-width="1.3" stroke-linecap="round"/>`; },
    cyl(x, y, z, r, h, c = 'wall') { const [cx, cy] = pt(x, y, z), a = f1(r * 1.225 * u), b = f1(r * .707 * u), H = f1(h * u); return `<path d="M${f1(cx - a)} ${cy}a${a} ${b} 0 0 0 ${a * 2} 0v${-H}h${-a * 2}z" style="fill:${tone(c, 'L')}"/><path d="M${f1(cx + a * .15)} ${f1(cy + b)}A${a} ${b} 0 0 0 ${f1(cx + a)} ${cy}v${-H}h${f1(-a * .85)}z" style="fill:${tone(c, 'R')}"/><ellipse cx="${cx}" cy="${f1(cy - H)}" rx="${a}" ry="${b}" style="fill:${tone(c, 'T')}"/>`; },
    cone(x, y, z, r, h, c) { const [cx, cy] = pt(x, y, z), a = f1(r * 1.225 * u), b = f1(r * .707 * u), H = h * u; return `<path d="M${f1(cx - a)} ${cy}a${a} ${b} 0 0 0 ${a * 2} 0L${cx} ${f1(cy - H)}z" style="fill:${tone(c, 'L')}"/><path d="M${f1(cx + a * .15)} ${f1(cy + b)}A${a} ${b} 0 0 0 ${f1(cx + a)} ${cy}L${cx} ${f1(cy - H)}z" style="fill:${tone(c, 'R')}"/>`; },
    taper(x, y, z, s0, s1, h, c, bands = 1) { const e = (s0 - s1) / 2, q = (t, i) => { const k = e * t, s = s0 - 2 * k; return [[x + k, y + k + s], [x + k + s, y + k + s], [x + k + s, y + k]].map(p => pt(p[0], p[1], z + h * t))[i]; }; let o = ''; for (let i = 0; i < bands; i++) { const a = i / bands, b = (i + 1) / bands, k = i % 2 ? 'wall' : c; o += poly([q(a, 0), q(a, 1), q(b, 1), q(b, 0)], tone(k, 'L')) + poly([q(a, 1), q(a, 2), q(b, 2), q(b, 1)], tone(k, 'R')); } const k = e, s = s1; return o + poly([pt(x + k, y + k + s, z + h), pt(x + k + s, y + k + s, z + h), pt(x + k + s, y + k, z + h), pt(x + k, y + k, z + h)], tone('wall', 'T')); },
    stairs(x, y, z, w, n, rise, run) { let o = ''; for (let i = 0; i < n; i++) o += W.box(x, y + i * run, z, w, run, rise * (n - i)); return o; },
    palm(x, y, z, h) { const [cx, cy] = pt(x, y, z), ty = f1(cy - h * u); return `<path d="M${cx} ${cy}V${ty}" style="stroke:var(--trunk)" stroke-width="${f1(u * .14)}" stroke-linecap="round"/><g fill="none" style="stroke:var(--palm)" stroke-width="${f1(u * .15)}" stroke-linecap="round">${[[-1, .35], [-.85, -.2], [-.35, -.6], [.35, -.6], [.85, -.2], [1, .35]].map(([a, b]) => `<path d="M${cx} ${ty}q${f1(a * u * .5)} ${f1(b * u - u * .35)} ${f1(a * u * .95)} ${f1(b * u + u * .1)}"/>`).join('')}</g>`; },
    flag(x, y, z, h, c) { const [cx, cy] = pt(x, y, z); return `<path d="M${cx} ${cy}v${f1(-h * u)}" style="stroke:var(--wall-R)" stroke-width="1.4" stroke-linecap="round"/><path d="M${cx} ${f1(cy - h * u)}h${f1(u * .7)}v${f1(u * .42)}h${f1(-u * .7)}z" fill="${c}"/>`; }
  };
  return W;
}

/* ستة مبانٍ مختلفة بجدران حجرية. lit: نسبة النوافذ المضيئة */
const KG = [
  (W, x, y, z, c, w) => W.box(x, y, z, 2.7, 2.7, 1.7) + W.arch('L', x, y, z, 2.7, 2.7, .85, 0, 1, 1.25, c) + w('R', x, y, z, 2.7, 2.7, .35, .6, .42, .72) + w('R', x, y, z, 2.7, 2.7, 1.14, .6, .42, .72) + w('R', x, y, z, 2.7, 2.7, 1.93, .6, .42, .72) + W.box(x + .35, y + .35, z + 1.7, 2, 2, .25) + W.dome(x + 1.35, y + 1.35, z + 1.95, .9, c),
  (W, x, y, z, c, w) => W.box(x, y, z, 2.8, 2.8, 1.25) + W.arch('R', x, y, z, 2.8, 2.8, .3, 0, .9, 1.02, c) + w('R', x, y, z, 2.8, 2.8, 1.8, .4, .45, .6) + w('L', x, y, z, 2.8, 2.8, .5, .4, .45, .6) + w('L', x, y, z, 2.8, 2.8, 1.6, .4, .45, .6) + W.box(x + .1, y + .1, z + 1.25, 1.9, 1.9, 1.2) + w('L', x + .1, y + .1, z + 1.25, 1.9, 1.9, .72, .35, .45, .62) + w('R', x + .1, y + .1, z + 1.25, 1.9, 1.9, .72, .35, .45, .62) + W.box(x + .3, y + .3, z + 2.45, 1.1, 1.1, .55, c) + W.flag(x + .85, y + .85, z + 3, 1.1, c),
  (W, x, y, z, c, w) => W.box(x, y, z, 2.8, 2.8, 1.8) + [.25, 1.08, 1.91].map(a => W.arch('L', x, y, z, 2.8, 2.8, a, 0, .62, 1.25, c)).join('') + w('R', x, y, z, 2.8, 2.8, .5, .65, .48, .78) + w('R', x, y, z, 2.8, 2.8, 1.75, .65, .48, .78) + [0, .78, 1.56, 2.34].map(a => W.box(x + 2.44, y + a, z + 1.8, .36, .46, .3)).join('') + [0, .78, 1.56].map(a => W.box(x + a, y + 2.44, z + 1.8, .46, .36, .3)).join('') + W.dome(x + 1.1, y + 1.1, z + 1.8, .72, c),
  (W, x, y, z, c, w) => W.cyl(x + .95, y + .95, z, .9, 2.9) + W.cone(x + .95, y + .95, z + 2.9, 1.05, 1.2, c) + W.box(x + .9, y + .9, z, 1.9, 1.9, 1.5) + W.arch('L', x + .9, y + .9, z, 1.9, 1.9, .52, 0, .85, 1.1, c) + w('R', x + .9, y + .9, z, 1.9, 1.9, .3, .5, .42, .68) + w('R', x + .9, y + .9, z, 1.9, 1.9, 1.15, .5, .42, .68),
  (W, x, y, z, c, w) => W.box(x, y, z, 2.8, 2.8, .95) + w('L', x, y, z, 2.8, 2.8, .35, .25, .38, .48) + w('L', x, y, z, 2.8, 2.8, 2.05, .25, .38, .48) + W.arch('L', x, y, z, 2.8, 2.8, 1.04, 0, .72, .8, c) + w('R', x, y, z, 2.8, 2.8, .5, .25, .38, .48) + w('R', x, y, z, 2.8, 2.8, 1.9, .25, .38, .48) + W.box(x + .45, y + .45, z + .95, 1.9, 1.9, .9) + w('L', x + .45, y + .45, z + .95, 1.9, 1.9, .76, .22, .38, .48) + w('R', x + .45, y + .45, z + .95, 1.9, 1.9, .76, .22, .38, .48) + W.box(x + .9, y + .9, z + 1.85, 1, 1, .75, c),
  (W, x, y, z, c, w) => W.box(x, y, z, 2.7, 2.7, 1.4) + W.arch('R', x, y, z, 2.7, 2.7, .9, 0, .9, 1.1, c) + w('L', x, y, z, 2.7, 2.7, .38, .45, .42, .64) + w('L', x, y, z, 2.7, 2.7, 1.14, .45, .42, .64) + w('L', x, y, z, 2.7, 2.7, 1.9, .45, .42, .64) + W.dome(x + .72, y + 1.95, z + 1.4, .5, 'wall') + W.dome(x + 1.95, y + .72, z + 1.4, .5, 'wall') + W.taper(x + .2, y + .2, z + 1.4, 1.1, .7, 1.9, 'wall') + W.dome(x + .75, y + .75, z + 3.3, .34, c) + W.dome(x + 1.95, y + 1.95, z + 1.4, .5, c)
];
const SLOTS = [[8.75, 4.7, 0], [4.7, 8.75, 0], [8.75, .5, 0], [.5, 8.75, 0], [4.75, .7, 1], [.7, 4.75, 1]], Z = [.35, .95, 1.6];

/* المجسّم كاملًا. items: [{key,name,lit}] */
export function town(items) {
  const u = 17, W = world(u, 210, 118), z = Z, n = Math.min(items.length, 6), g = (s, i) => `<g class="rise" style="--d:${i}">${s}</g>`, pins = [];
  const slabs = W.box(-.4, -.4, 0, 12.8, 12.8, .35, 'land') + W.box(0, 0, z[0], 8, 8, .6, 'step') + W.box(0, 0, z[1], 4.1, 4.1, .65, 'step');
  const tower = W.taper(.75, .75, z[2], 2.5, 1.6, 5.4, 'beacon', 5) + W.arch('L', .75, .75, z[2], 2.5, 2.5, .85, 0, .8, 1.02, 'door') + W.box(1, 1, z[2] + 5.4, 2, 2, .18, 'door') + `<g class="lamp">${W.box(1.45, 1.45, z[2] + 5.58, 1.1, 1.1, .95, '#F0BE55')}</g>` + W.dome(2, 2, z[2] + 6.53, .68, 'beacon');
  const [lx, ly] = W.pt(2, 2, z[2] + 6.05), beam = `<g class="beam"><path d="M${lx} ${ly}l230 -38v76z" fill="url(#bm)"/><path d="M${lx} ${ly}l-230 -38v76z" fill="url(#bm2)"/></g>`;
  const bl = SLOTS.map(([x, y, l], i) => {
    if (i >= n) return g(W.palm(x + 1.3, y + 1.3, z[l], 1.5), 4 + i);
    let k = 0; const it = items[i], on = Math.round((it.lit || 0) * 6 + ((it.lit || 0) > 0 ? .49 : 0)), p = W.pt(x + 2.75, y + 2.75, z[l]);
    if (!it.deco) pins.push({ ...it, i, x: p[0] / 420 * 100, y: (p[1] + 18) / 388 * 100 });
    return g(KG[i](W, x, y, z[l], KG_COLORS[i], (...a) => W.win(...a, k++ < on)), 3 + i);
  });
  return { html: `<svg class="town" viewBox="0 -26 420 388" role="img" aria-label="مجسّم الروضات والمنارة"><defs><linearGradient id="bm"><stop offset="0" stop-color="#F6DC9A" stop-opacity=".55"/><stop offset="1" stop-color="#F6DC9A" stop-opacity="0"/></linearGradient><linearGradient id="bm2" x1="1" x2="0"><stop offset="0" stop-color="#F6DC9A" stop-opacity=".55"/><stop offset="1" stop-color="#F6DC9A" stop-opacity="0"/></linearGradient></defs>${g(slabs, 0)}${beam}${g(tower, 1)}${bl[4]}${bl[5]}${g(W.palm(4.7, 4.7, z[1], 1.6) + W.palm(6.9, 6.3, z[1], 1.3) + W.palm(6.2, 7, z[1], 1.1), 4)}${bl[2]}${bl[3]}${bl[0]}${bl[1]}${g(W.palm(8.4, 8.8, z[0], 1.7) + W.palm(10.6, 10.2, z[0], 1.4) + W.palm(10, 11.2, z[0], 1.1), 9)}</svg>`, pins };
}

/* رسوم الأنشطة: خط واحد بلون النشاط */
const GL = {
  D1: '<path d="M4 6c3-1.6 6-1.4 8 .6 2-2 5-2.2 8-.6v12c-3-1.5-6-1.3-8 .6-2-1.9-5-2.1-8-.6z"/><path d="M14.8 8.7a2.6 2.6 0 1 0 2 4.1 2.2 2.2 0 1 1-2-4.1z" fill="var(--gx)"/>',
  D2: '<path d="M12 4c5 0 9 3 9 7s-4 7-9 7c-.9 0-1.8-.1-2.6-.3L5 20.5l.8-4C4.1 15.2 3 13.2 3 11c0-4 4-7 9-7z"/><g fill="var(--gx)"><circle cx="8" cy="11" r="1.4"/><circle cx="12" cy="11" r="1.4"/><circle cx="16" cy="11" r="1.4"/></g>',
  D3: '<path d="m15.5 3.5 5 5L9 20H4v-5z"/><path d="m13.7 5.3 5 5" stroke="var(--gx)" stroke-width="1.7"/>',
  D4: '<rect x="3" y="3" width="8" height="8" rx="2"/><circle cx="17" cy="7" r="4"/><path d="M7 13.5 11.5 21h-9z" stroke="currentColor" stroke-linejoin="round"/><path d="M17 13v8M13 17h8" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
  D5: '<path d="M5 19C3 10 9 4 20 4c0 11-5 17-13 15.5z"/><path d="M4 21c2-5 5-8.5 10-11" stroke="var(--gx)" stroke-width="1.7" fill="none" stroke-linecap="round"/>',
  D6: '<path d="M12 20.5C5 16 3 12.5 3 9.3 3 6.5 5 4.5 7.6 4.5c1.8 0 3.4 1 4.4 2.6 1-1.6 2.6-2.6 4.4-2.6C19 4.5 21 6.5 21 9.3c0 3.2-2 6.7-9 11.2z"/>',
  D7: '<path d="M12 3a9 9 0 1 0 0 18c1.7 0 2.3-1.2 1.8-2.5-.6-1.6.3-2.8 2-2.8H18c1.9 0 3-1.5 3-3.7C21 6.8 17 3 12 3z"/><g fill="var(--gx)"><circle cx="7.5" cy="11" r="1.5"/><circle cx="10.5" cy="7.2" r="1.5"/><circle cx="15.2" cy="7.5" r="1.5"/></g>',
  D8: '<circle cx="12" cy="12" r="9"/><path d="M12 3c-4 5-4 13 0 18M12 3c4 5 4 13 0 18M3.5 9h17M3.5 15h17" stroke="var(--gx)" stroke-width="1.5" fill="none"/>',
  x: '<path d="m12 3 2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.9 6.4 20l1.3-6.2L3 9.5l6.3-.7z"/>'
};
export const glyph = (code, c, cls = '') => ({ html: `<svg class="glyph ${cls}" viewBox="0 0 24 24" style="--c:${c}" aria-hidden="true"><g fill="currentColor">${GL[code] || GL.x}</g></svg>` });

/* رواق الإنجاز: قوس لكل نشاط يمتلئ بقدر ما أُنجز، والمتأخر مخطّط فوقه */
export const arcade = ws => `<div class="arcade" style="--n:${ws.length}">${ws.map(w => { const t = w.total || 1; return `<button class="arc" data-a="${w.act}" data-v="${w.key}" aria-pressed="${w.on === false ? 'false' : w.solo ? 'true' : ''}" aria-label="${w.name}: ${w.done} من ${w.total}${w.late ? `، المتأخر ${w.late}` : ''}" title="${w.name}" style="--c:${w.color};--p:${f1(w.done / t * 100)};--l:${f1(w.late / t * 100)}"><span class="arc-n">${Math.round(w.done / t * 100)}%</span><span class="arc-b"><i></i><u></u></span>${glyph(w.key, w.color).html}</button>`; }).join('')}</div>`;

/* قوس النتيجة: مسار رفيع بمناطق التقديرات، وعلامة لكل مشرفة */
export function archScore(v, grades, beads = [], o = {}) {
  const cx = 120, cy = 116, at = (p, q) => { const a = Math.PI * Math.max(0, Math.min(100, p)) / 100; return [f1(cx + Math.cos(a) * q), f1(cy - Math.sin(a) * q)]; }, arc = (a, b, q) => `M${at(a, q)}A${q} ${q} 0 0 0 ${at(b, q)}`, gr = [...grades].reverse().find(g => v >= g.from_pct) || grades[0] || {};
  return { html: `<svg class="ascore" viewBox="0 0 240 ${o.h || 130}" role="img" aria-label="${f1(v)}%، ${gr.name || ''}"><g fill="none">${grades.map((g, i) => `<path d="${arc(g.from_pct + (i ? .8 : 0), (grades[i + 1]?.from_pct ?? 100) - (grades[i + 1] ? .8 : 0), 104)}" stroke="${g.color}" stroke-width="3" opacity=".75"/>`).join('')}<path d="${arc(0, 100, 90)}" style="stroke:var(--wash)" stroke-width="13"/><path class="as-v" d="${arc(0, v, 90)}" stroke="${gr.color}" stroke-width="13" pathLength="100"/></g>${beads.map(b => { const p = at(b.v, 90); return `<g class="abead"><circle cx="${p[0]}" cy="${p[1]}" r="9.5" fill="${b.color}" style="stroke:var(--card)" stroke-width="2"/><text x="${p[0]}" y="${p[1] + 3.6}" text-anchor="middle" fill="#fff">${b.tag}</text></g>`; }).join('')}<text class="as-n" x="120" y="96" text-anchor="middle">${o.text}</text><text class="as-g" x="120" y="116" text-anchor="middle" style="--g:${gr.color}">${gr.name || ''}</text></svg>` };
}

/* وجه كل شخص: الحرف الأول على لون هادئ ثابت له */
const CL = ['#2C6FA8', '#C0563F', '#2F7D5B', '#6E5A97', '#BF861F', '#A8487A', '#1F8787'];
export const faceColor = code => CL[((+String(code).replace(/\D/g, '') || 0) * 3) % 7];
export const face = (code, name, badge = '') => ({ html: `<span class="av ${badge}" style="--c:${faceColor(code)}" aria-hidden="true">${String(name || '').trim()[0] || ''}</span>` });

/* رسم صغير للصفحات الفارغة: واجهة من ثلاثة أقواس */
export const facade = () => ({ html: `<svg class="facade" viewBox="0 0 120 64" aria-hidden="true"><g fill="none" style="stroke:var(--soft)" stroke-width="1.5" stroke-linejoin="round"><path d="M6 60V28h30V60M36 60V18h48V60M84 60V28h30V60M2 60h116"/><path d="M15 60V45a6 6 0 0 1 12 0v15M93 60V45a6 6 0 0 1 12 0v15"/><path d="M44 18a16 16 0 0 1 32 0M60 2V-2"/></g><path d="M51 60V41a9 9 0 0 1 18 0v19z" style="fill:var(--c1)"/></svg>` });

/* ================= ثيم الواحة ================= */
/* صور الثيم ملفات مستقلة: لتبديل صورة ضع ملفك في المجلد نفسه وغيّر اسمه هنا */
const W = 'themes/waha/';
export const IMG = { scene: W + 'scene.svg', sceneNight: W + 'scene-night.svg', wide: W + 'scene-wide.svg', wideNight: W + 'scene-wide-night.svg', banner: W + 'banner.svg', bannerNight: W + 'banner-night.svg', empty: W + 'empty.svg', band: W + 'band.svg' };
export const isWaha = () => document.documentElement.dataset.theme === 'waha';
export const view = home => ({ html: [['day', IMG.scene, home ? IMG.banner : IMG.wide], ['nite', IMG.sceneNight, home ? IMG.bannerNight : IMG.wideNight]].map(x => `<picture class="view ${x[0]}"><source media="(min-width:900px)" srcset="${x[2]}"><img src="${x[1]}" alt=""></picture>`).join('') });

/* نخلة تنمو مع الإنجاز: الجذع يطول والسعف يتسع، والخط المنقّط طولها حين تكتمل */
const FR = [[27, 9, 15, -13], [-27, 9, -15, -13], [26, -5, 14, -19], [-26, -5, -14, -19], [17, -18, 7, -21], [-17, -18, -7, -21], [3, -25, -4, -14]];
export function tree(p, c, late = 0) {
  const t = Math.max(0, Math.min(1, p / 100)), h = 6 + t * 48, s = .58 + t * .42, y = 84 - h;
  return `<svg class="tree" viewBox="0 0 60 96" aria-hidden="true"><path d="M30 82V26" class="gl"/><circle cx="30" cy="25" r="2" class="gd"/><ellipse cx="30" cy="86" rx="21" ry="6.500" fill="${c}"/><ellipse cx="30" cy="84.500" rx="21" ry="5" fill="#fff" opacity=".25"/><g class="grow-up"><path d="M${f1(30 - 3.2 * s - .6)} 85Q${f1(29 - s)} ${f1(84 - h / 2)} ${f1(30 - 1.7 * s)} ${f1(y)}h${f1(3.4 * s)}Q${f1(31 + 2 * s)} ${f1(84 - h / 2)} ${f1(30 + 3.2 * s + .6)} 85z" style="fill:var(--trunk)"/><g transform="translate(30 ${f1(y)}) scale(${f1(s * 100) / 100})"><g class="crown">${FR.map(([x, e, mx, my], i) => `<path d="M0 0Q${mx} ${my} ${x} ${e}Q${f1(mx * .72)} ${f1(my * .42)} 0 2z" style="fill:${i % 2 ? 'var(--leaf2)' : 'var(--leaf)'}"/>`).join('')}${t > .25 ? '<g fill="#D9822B"><circle cx="-4" cy="5" r="2.300"/><circle cx="4" cy="5" r="2.300"/><circle cx="0" cy="7.500" r="2.300"/></g>' : ''}</g></g></g></svg>`;
}
export const grove = ws => `<div class="arcade grove" style="--n:${ws.length}">${ws.map(w => { const p = w.done / (w.total || 1) * 100; return `<button class="arc" data-a="${w.act}" data-v="${w.key}" aria-pressed="${w.on === false ? 'false' : w.solo ? 'true' : ''}" aria-label="${w.name}: ${w.done} من ${w.total}${w.late ? `، المتأخر ${w.late}` : ''}" title="${w.name}" style="--c:${w.color}"><span class="arc-n">${Math.round(p)}%</span>${tree(p, w.color)}${glyph(w.key, w.color).html}${w.late ? `<span class="lt">${w.late}</span>` : ''}</button>`; }).join('')}</div>`;

/* نتيجة الواحة: سعفة مفتوحة، تمتلئ وريقاتها بقدر النسبة */
export function palmScore(v, grades, beads = [], o = {}) {
  const N = 27, gr = [...grades].reverse().find(g => v >= g.from_pct) || grades[0] || {}, at = (p, q) => { const a = Math.PI * p / 100; return [f1(120 + Math.cos(a) * q), f1(116 - Math.sin(a) * q)]; };
  const leaf = i => { const p = (i + .5) / N * 100, on = p <= v, g = [...grades].reverse().find(x => p >= x.from_pct) || gr; return `<path class="lf${on ? ' on' : ''}" d="M0 -66Q7.500 -86 0 -106Q-7.500 -86 0 -66z" transform="translate(120 116) rotate(${f1(90 - p * 1.8)})" style="--i:${i};${on ? `fill:${gr.color}` : `fill:color-mix(in oklab,${g.color} 20%,var(--card))`}"/>`; };
  return { html: `<svg class="ascore" viewBox="0 0 240 ${o.h || 130}" role="img" aria-label="${f1(v)}%، ${gr.name || ''}">${Array.from({ length: N }, (_, i) => leaf(i)).join('')}${beads.map(b => { const p = at(b.v, 62); return `<g class="abead"><circle cx="${p[0]}" cy="${p[1]}" r="9.5" fill="${b.color}" style="stroke:var(--card)" stroke-width="2"/><text x="${p[0]}" y="${p[1] + 3.6}" text-anchor="middle" fill="#fff">${b.tag}</text></g>`; }).join('')}<text class="as-n" x="120" y="98" text-anchor="middle" style="font-size:24px">${o.text}</text><text class="as-g" x="120" y="116" text-anchor="middle" style="--g:${gr.color}">${gr.name || ''}</text></svg>` };
}
