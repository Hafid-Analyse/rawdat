/* مدينة المكعبات: محرّك رسم إيزومتري صغير. كل الأشكال تُحسب هنا، ولا صور جاهزة. */
export const P = { red: '#FF5A4E', orange: '#FF8A1F', yellow: '#FFC21A', green: '#1DB96A', teal: '#12B5B0', blue: '#2F7BFF', violet: '#7A4DFF', pink: '#FF5FA2' };
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
export const mix = (a, b, t) => '#' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');
const lite = (c, t) => mix(c, '#ffffff', t), dark = (c, t) => mix(c, '#1a1450', t);
const f1 = n => Math.round(n * 10) / 10;

function world(u, ox, oy) {
  const pt = (x, y, z) => [f1(ox + (x - y) * .866 * u), f1(oy + (x + y) * .5 * u - z * u)];
  const poly = (ps, fill, o = '') => `<polygon points="${ps.map(p => p.join()).join(' ')}" fill="${fill}" stroke="${fill}" stroke-width="1.1" stroke-linejoin="round" ${o}/>`;
  const L = (x, y, z, w, d) => (a, b) => pt(x + a, y + d, z + b), R = (x, y, z, w, d) => (a, b) => pt(x + w, y + d - a, z + b);
  const archPts = (face, a, b, w, h) => { const r = w / 2, s = []; s.push(face(a, b)); for (let i = 0; i <= 10; i++) { const t = Math.PI - Math.PI * i / 10; s.push(face(a + r + Math.cos(t) * r, b + h - r + Math.sin(t) * r)); } s.push(face(a + w, b)); return s; };
  const W = {
    pt, poly,
    box(x, y, z, w, d, h, c, t = .28) { return poly([pt(x, y + d, z + h), pt(x + w, y + d, z + h), pt(x + w, y, z + h), pt(x, y, z + h)], lite(c, t)) + poly([pt(x, y + d, z), pt(x + w, y + d, z), pt(x + w, y + d, z + h), pt(x, y + d, z + h)], c) + poly([pt(x + w, y + d, z), pt(x + w, y, z), pt(x + w, y, z + h), pt(x + w, y + d, z + h)], dark(c, .24)); },
    arch(side, x, y, z, w, d, a, b, aw, ah, c, cls = '') { const F = (side === 'L' ? L : R)(x, y, z, w, d), k = side === 'L' ? .34 : .5; return poly(archPts(F, a, b, aw, ah), dark(c, k), `class="${cls}"`) + `<g opacity=".28">${poly([F(a, b), F(a + aw * .22, b), F(a + aw * .22, b + ah - aw * .24), F(a, b + ah - aw / 2)], '#140d3a')}</g>`; },
    win(side, x, y, z, w, d, a, b, aw, ah, on) { const F = (side === 'L' ? L : R)(x, y, z, w, d); return poly(archPts(F, a, b, aw, ah), on ? '#FFE38A' : side === 'L' ? '#ffffff' : '#DCE3FF', on ? 'class="lit"' : 'class="pane"'); },
    dome(x, y, z, r, c, tip = '#FFC21A') { const [cx, cy] = pt(x, y, z), a = r * 1.225 * u, b = r * .707 * u, id = 'd' + c.slice(1); return `<path d="M${f1(cx - a)} ${cy}a${f1(a)} ${f1(a)} 0 0 1 ${f1(a * 2)} 0a${f1(a)} ${f1(b)} 0 0 1 ${f1(-a * 2)} 0z" fill="${c}"/><path d="M${f1(cx + a * .12)} ${f1(cy - a * .99)}A${f1(a)} ${f1(a)} 0 0 1 ${f1(cx + a)} ${cy}a${f1(a)} ${f1(b)} 0 0 1 ${f1(-a * .62)} ${f1(b * .78)}q${f1(a * .34)} ${f1(-a * .8)} ${f1(-a * .26)} ${f1(-a * 1.77 + b * .0)}z" fill="${dark(c, .2)}" opacity=".75"/><ellipse cx="${f1(cx - a * .42)}" cy="${f1(cy - a * .55)}" rx="${f1(a * .16)}" ry="${f1(a * .25)}" transform="rotate(28 ${f1(cx - a * .42)} ${f1(cy - a * .55)})" fill="#fff" opacity=".55"/>${tip ? `<circle cx="${cx}" cy="${f1(cy - a - u * .16)}" r="${f1(u * .2)}" fill="${tip}"/>` : ''}`; },
    cyl(x, y, z, r, h, c) { const [cx, cy] = pt(x, y, z), a = r * 1.225 * u, b = r * .707 * u, H = h * u; return `<path d="M${f1(cx - a)} ${cy}a${f1(a)} ${f1(b)} 0 0 0 ${f1(a * 2)} 0v${f1(-H)}h${f1(-a * 2)}z" fill="${c}"/><path d="M${f1(cx + a * .1)} ${f1(cy + b)}A${f1(a)} ${f1(b)} 0 0 0 ${f1(cx + a)} ${cy}v${f1(-H)}h${f1(-a * .9)}z" fill="${dark(c, .22)}"/><ellipse cx="${cx}" cy="${f1(cy - H)}" rx="${f1(a)}" ry="${f1(b)}" fill="${lite(c, .3)}"/>`; },
    cone(x, y, z, r, h, c) { const [cx, cy] = pt(x, y, z), a = r * 1.225 * u, b = r * .707 * u, H = h * u; return `<path d="M${f1(cx - a)} ${cy}a${f1(a)} ${f1(b)} 0 0 0 ${f1(a * 2)} 0L${cx} ${f1(cy - H)}z" fill="${c}" stroke="${c}" stroke-linejoin="round" stroke-width="2"/><path d="M${f1(cx + a * .15)} ${f1(cy + b)}A${f1(a)} ${f1(b)} 0 0 0 ${f1(cx + a)} ${cy}L${cx} ${f1(cy - H)}z" fill="${dark(c, .22)}"/>`; },
    ball(x, y, z, r, c, c2 = '#fff') { const [cx, cy0] = pt(x, y, z), q = r * u * 1.1, cy = f1(cy0 - q * .8); return `<ellipse cx="${cx}" cy="${cy0}" rx="${f1(q)}" ry="${f1(q * .5)}" fill="#1a1450" opacity=".16"/><circle cx="${cx}" cy="${cy}" r="${f1(q)}" fill="${c}"/><path d="M${f1(cx - q)} ${cy}a${f1(q)} ${f1(q * .42)} 0 0 0 ${f1(q * 2)} 0a${f1(q)} ${f1(q)} 0 0 0 ${f1(-q * .06)} ${f1(-q * .34)}a${f1(q)} ${f1(q * .42)} 0 0 1 ${f1(-q * 1.88)} 0a${f1(q)} ${f1(q)} 0 0 0 ${f1(-q * .06)} ${f1(q * .34)}z" fill="${c2}"/><circle cx="${f1(cx - q * .35)}" cy="${f1(cy - q * .45)}" r="${f1(q * .16)}" fill="#fff" opacity=".7"/>`; },
    taper(x, y, z, s0, s1, h, c, bands = 0) { const e = (s0 - s1) / 2, q = (t, i) => { const k = e * t, s = s0 - 2 * k; return [[x + k, y + k + s], [x + k + s, y + k + s], [x + k + s, y + k]].map(p => pt(p[0], p[1], z + h * t))[i]; }; const at = (t0, t1, c0) => poly([q(t0, 0), q(t0, 1), q(t1, 1), q(t1, 0)], c0) + poly([q(t0, 1), q(t0, 2), q(t1, 2), q(t1, 1)], dark(c0, .24)); let o = ''; if (bands) for (let i = 0; i < bands; i++) o += at(i / bands, (i + 1) / bands, i % 2 ? '#ffffff' : c); else o = at(0, 1, c); const k = e, s = s1; return o + poly([pt(x + k, y + k + s, z + h), pt(x + k + s, y + k + s, z + h), pt(x + k + s, y + k, z + h), pt(x + k, y + k, z + h)], lite(c, .4)); },
    stairs(x, y, z, w, n, rise, run, c) { let o = ''; for (let i = 0; i < n; i++) o += W.box(x, y + (i) * run, z, w, run, rise * (n - i), c); return o; },
    pencil(x, y, z, h, c) { return W.cyl(x, y, z, .24, h, c) + W.cone(x, y, z + h, .24, .55, '#F6D3A0') + W.cone(x, y, z + h + .33, .1, .24, c); },
    palm(x, y, z, h) { const [cx, cy] = pt(x, y, z), ty = cy - h * u; return `<path d="M${cx} ${cy}q${f1(u * .18)} ${f1(-h * u * .5)} 0 ${f1(-h * u)}" stroke="#C98645" stroke-width="${f1(u * .26)}" fill="none" stroke-linecap="round"/><g class="sway" style="transform-origin:${cx}px ${f1(ty)}px">${[[-1.1, .15], [-.9, -.5], [0, -.85], [.9, -.5], [1.1, .15]].map(([a, b], i) => `<path d="M${cx} ${f1(ty)}q${f1(a * u * .55)} ${f1(b * u - u * .55)} ${f1(a * u)} ${f1(b * u + u * .25)}q${f1(-a * u * .35)} ${f1(-u * .3)} ${f1(-a * u)} ${f1(-b * u - u * .25)}z" fill="${i % 2 ? '#1DB96A' : '#14965A'}" stroke="${i % 2 ? '#1DB96A' : '#14965A'}" stroke-width="2" stroke-linejoin="round"/>`).join('')}<circle cx="${cx}" cy="${f1(ty + 2)}" r="${f1(u * .14)}" fill="#FF8A1F"/></g>`; },
    flag(x, y, z, h, c) { const [cx, cy] = pt(x, y, z); return `<path d="M${cx} ${cy}v${f1(-h * u)}" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path class="flag" d="M${cx} ${f1(cy - h * u)}l${f1(u * .9)} ${f1(u * .28)}l${f1(-u * .9)} ${f1(u * .28)}z" fill="${c}" stroke="${c}" stroke-linejoin="round" stroke-width="1.5"/>`; }
  };
  return W;
}

/* ستة مبانٍ مختلفة. lit: نسبة النوافذ المضيئة */
const KG = [
  (W, x, y, z, c, w) => W.box(x, y, z, 2.7, 2.7, 1.7, c) + W.arch('L', x, y, z, 2.7, 2.7, .85, 0, 1, 1.25, c) + w('R', x, y, z, 2.7, 2.7, .35, .55, .55, .8) + w('R', x, y, z, 2.7, 2.7, 1.1, .55, .55, .8) + w('R', x, y, z, 2.7, 2.7, 1.85, .55, .55, .8) + W.box(x + .35, y + .35, z + 1.7, 2, 2, .3, '#ffffff') + W.dome(x + 1.35, y + 1.35, z + 2, .95, P.yellow, P.red),
  (W, x, y, z, c, w) => W.box(x, y, z, 2.8, 2.8, 1.25, c) + W.arch('R', x, y, z, 2.8, 2.8, .3, 0, .95, 1.05, c) + w('R', x, y, z, 2.8, 2.8, 1.75, .35, .6, .65) + w('L', x, y, z, 2.8, 2.8, .4, .35, .6, .65) + w('L', x, y, z, 2.8, 2.8, 1.5, .35, .6, .65) + W.box(x + .1, y + .1, z + 1.25, 1.9, 1.9, 1.25, P.pink) + w('L', x + .1, y + .1, z + 1.25, 1.9, 1.9, .65, .3, .6, .7) + w('R', x + .1, y + .1, z + 1.25, 1.9, 1.9, .65, .3, .6, .7) + W.box(x + .3, y + .3, z + 2.5, 1.1, 1.1, .8, P.blue) + W.flag(x + .85, y + .85, z + 3.3, 1.3, P.red),
  (W, x, y, z, c, w) => W.box(x, y, z, 2.8, 2.8, 1.9, c) + [.2, 1.05, 1.9].map(a => W.arch('L', x, y, z, 2.8, 2.8, a, 0, .68, 1.3, c)).join('') + w('R', x, y, z, 2.8, 2.8, .4, .6, .7, .85) + w('R', x, y, z, 2.8, 2.8, 1.6, .6, .7, .85) + [0, .78, 1.56, 2.34].map(a => W.box(x + 2.34, y + a, z + 1.9, .46, .46, .42, '#ffffff')).join('') + [0, .78, 1.56].map(a => W.box(x + a, y + 2.34, z + 1.9, .46, .46, .42, '#ffffff')).join('') + W.dome(x + 1.1, y + 1.1, z + 1.9, .72, P.orange, P.yellow),
  (W, x, y, z, c, w) => W.cyl(x + .95, y + .95, z, .95, 2.9, c) + W.cone(x + .95, y + .95, z + 2.9, 1.15, 1.5, P.red) + W.box(x + .9, y + .9, z, 1.9, 1.9, 1.5, P.yellow) + W.arch('L', x + .9, y + .9, z, 1.9, 1.9, .5, 0, .9, 1.15, P.yellow) + w('R', x + .9, y + .9, z, 1.9, 1.9, .25, .45, .55, .75) + w('R', x + .9, y + .9, z, 1.9, 1.9, 1.1, .45, .55, .75) + W.box(x + 1.5, y + 1.5, z + 1.5, .7, .7, .55, P.teal),
  (W, x, y, z, c, w) => W.box(x, y, z, 2.8, 2.8, .95, c) + w('L', x, y, z, 2.8, 2.8, .3, .2, .5, .55) + w('L', x, y, z, 2.8, 2.8, 2, .2, .5, .55) + W.arch('L', x, y, z, 2.8, 2.8, 1.02, 0, .76, .85, c) + w('R', x, y, z, 2.8, 2.8, .4, .2, .5, .55) + w('R', x, y, z, 2.8, 2.8, 1.8, .2, .5, .55) + W.box(x + .45, y + .45, z + .95, 1.9, 1.9, .95, P.orange) + w('L', x + .45, y + .45, z + .95, 1.9, 1.9, .7, .2, .5, .55) + w('R', x + .45, y + .45, z + .95, 1.9, 1.9, .7, .2, .5, .55) + W.box(x + .9, y + .9, z + 1.9, 1, 1, .85, P.yellow) + W.cone(x + 1.4, y + 1.4, z + 2.75, .55, .9, P.green),
  (W, x, y, z, c, w) => W.box(x, y, z, 2.7, 2.7, 1.4, c) + W.arch('R', x, y, z, 2.7, 2.7, .9, 0, .95, 1.15, c) + w('L', x, y, z, 2.7, 2.7, .3, .4, .55, .7) + w('L', x, y, z, 2.7, 2.7, 1.05, .4, .55, .7) + w('L', x, y, z, 2.7, 2.7, 1.8, .4, .55, .7) + W.dome(x + .72, y + 1.95, z + 1.4, .55, P.pink, '') + W.dome(x + 1.95, y + .72, z + 1.4, .55, P.teal, '') + W.taper(x + .2, y + .2, z + 1.4, 1.1, .7, 1.9, '#ffffff') + W.dome(x + .75, y + .75, z + 3.3, .36, P.violet, P.yellow) + W.dome(x + 1.95, y + 1.95, z + 1.4, .55, P.yellow, '')
];
export const KG_COLORS = [P.red, P.green, P.blue, P.violet, P.teal, P.orange];
const SLOTS = [[8.75, 4.7, 0], [4.7, 8.75, 0], [8.75, .5, 0], [.5, 8.75, 0], [4.75, .7, 1], [.7, 4.75, 1]];
const Z = [.55, 1.35, 2.2];

/* المدينة كاملة. items: [{key,name,lit}] */
export function town(items, o = {}) {
  const u = 17, ox = 210, oy = 128, W = world(u, ox, oy), z = Z, n = Math.min(items.length, 6);
  const g = (s, i, cls = '') => `<g class="drop ${cls}" style="--d:${i}">${s}</g>`;
  const slabs = W.box(-.4, -.4, -.65, 12.8, 12.8, .65, '#E8B065', .1) + W.box(-.4, -.4, 0, 12.8, 12.8, .55, '#6FD08C', .25) + W.box(0, 0, z[0], 8, 8, .8, '#FFD9A0', .35) + W.box(0, 0, z[1], 4.1, 4.1, .85, '#FFE9C9', .45);
  const tower = W.taper(.75, .75, z[2], 2.6, 1.7, 5.2, '#FF5A4E', 5) + W.arch('L', .75, .75, z[2], 2.6, 2.6, .85, 0, .85, 1.1, '#FF5A4E') + W.box(1.05, 1.05, z[2] + 5.2, 2, 2, .3, '#1F2350') + `<g class="lamp">${W.box(1.45, 1.45, z[2] + 5.5, 1.2, 1.2, 1, '#FFD84A', .6)}</g>` + W.box(1.25, 1.25, z[2] + 6.5, 1.6, 1.6, .22, '#1F2350') + W.dome(2.05, 2.05, z[2] + 6.72, .62, P.red, P.yellow);
  const [lx, ly] = W.pt(2.05, 2.05, z[2] + 6);
  const beam = `<g class="beam" style="transform-origin:${lx}px ${ly}px"><path d="M${lx} ${ly}l250 -52v104z" fill="url(#bm)"/><path d="M${lx} ${ly}l-250 -52v104z" fill="url(#bm2)"/></g>`;
  const pins = [], bl = SLOTS.map(([x, y, l], i) => {
    if (i >= n) return g(W.palm(x + 1.3, y + 1.3, z[l], 1.6) + W.box(x + .3, y + 1.8, z[l], .7, .7, .7, KG_COLORS[i]), 8 + i);
    let k = 0; const it = items[i], wins = 6, on = Math.round((it.lit || 0) * wins + ((it.lit || 0) > 0 ? .49 : 0)), w = (...a) => W.win(...a, k++ < on);
    const p = W.pt(x + 2.75, y + 2.75, z[l]); if (!it.deco) pins.push({ ...it, i, x: p[0] / 420 * 100, y: (p[1] + 30) / 416 * 100 });
    return g(`<g class="kg" data-k="${i}">${KG[i](W, x, y, z[l], KG_COLORS[i], w)}</g>`, 6 + i);
  });
  const deco1 = W.stairs(6.1, 8, z[0] - .0, 1.5, 4, .2, .42, '#ffffff'), front = [W.palm(8.3, 8.7, z[0], 1.9), W.ball(10.2, 9.3, z[0], .48, P.red, P.yellow), W.box(9.2, 10.4, z[0], .8, .8, .8, P.blue), W.box(10.1, 10.6, z[0], .8, .8, .8, P.yellow), W.box(9.65, 10.5, z[0] + .8, .8, .8, .8, P.pink), W.pencil(11.7, 8.6, z[0], 1.5, P.violet), W.pencil(8.5, 11.8, z[0], 1.2, P.orange)];
  return { html: `<svg class="town" viewBox="0 -26 420 416" role="img" aria-label="مدينة المكعبات وفي أعلاها المنارة"><defs><linearGradient id="bm"><stop offset="0" stop-color="#FFF3B0" stop-opacity=".85"/><stop offset="1" stop-color="#FFF3B0" stop-opacity="0"/></linearGradient><linearGradient id="bm2" x1="1" x2="0"><stop offset="0" stop-color="#FFF3B0" stop-opacity=".85"/><stop offset="1" stop-color="#FFF3B0" stop-opacity="0"/></linearGradient></defs><ellipse class="isl-sh" cx="210" cy="372" rx="170" ry="20"/>${g(slabs, 0)}${beam}${g(tower, 2)}${bl[4]}${bl[5]}${g(W.palm(4.6, 4.6, z[1], 1.7) + W.pencil(6.6, 5.3, z[1], 1, P.pink) + W.pencil(5.3, 6.6, z[1], 1.2, P.blue) + W.ball(6.6, 6.6, z[1], .36, P.teal, '#fff'), 5)}${bl[2]}${bl[3]}${bl[0]}${bl[1]}${front.map((s, i) => g(s, 12 + i)).join('')}</svg>`, pins };
}

/* السماء حسب الوقت */
export function sky() {
  const t = new Date().getHours() + new Date().getMinutes() / 60, ph = t >= 5 && t < 7.5 ? 'dawn' : t >= 7.5 && t < 16.5 ? 'day' : t >= 16.5 && t < 18.5 ? 'dusk' : 'night';
  const cloud = (x, y, s, d) => `<g class="cloud" style="--x:${x}px;--y:${y}px;--s:${s};animation-duration:${d}s"><path d="M8 34a14 14 0 0 1 3-27 18 18 0 0 1 33-3 13 13 0 0 1 20 8 11 11 0 0 1 2 22z"/></g>`;
  const stars = Array.from({ length: 26 }, (_, i) => `<circle class="star" cx="${(i * 97) % 420}" cy="${(i * 53) % 190}" r="${1 + i % 3 * .5}" style="animation-delay:${i % 7 * .4}s"/>`).join('');
  return { ph, html: `<svg class="sky-art" viewBox="0 0 420 240" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${ph === 'night' ? stars + '<path class="sun" d="M62 118a24 24 0 1 0 18 40 28 28 0 0 1-18-40z" fill="#FFF3C4"/>' : `<g class="sun"><circle cx="62" cy="140" r="24" fill="#FFD23F"/><g class="rays" style="transform-origin:62px 140px">${Array.from({ length: 10 }, (_, i) => `<rect x="59" y="99" width="6" height="11" rx="3" fill="#FFD23F" transform="rotate(${i * 36} 62 140)"/>`).join('')}</g></g>`}${cloud(24, 42, 1, 46)}${cloud(250, 104, .7, 60)}${cloud(150, 12, .55, 72)}</svg>` };
}

/* أيقونات الأنشطة: أبيض داخل لونها */
const GL = {
  D1: '<path d="M4 6c3-1.6 6-1.4 8 .6 2-2 5-2.2 8-.6v12c-3-1.5-6-1.3-8 .6-2-1.9-5-2.1-8-.6z"/><path d="M14.8 8.7a2.6 2.6 0 1 0 2 4.1 2.2 2.2 0 1 1-2-4.1z" fill="var(--c)"/>',
  D2: '<path d="M12 4c5 0 9 3 9 7s-4 7-9 7c-.9 0-1.8-.1-2.6-.3L5 20.5l.8-4C4.1 15.2 3 13.2 3 11c0-4 4-7 9-7z"/><g fill="var(--c)"><circle cx="8" cy="11" r="1.4"/><circle cx="12" cy="11" r="1.4"/><circle cx="16" cy="11" r="1.4"/></g>',
  D3: '<path d="m15.5 3.5 5 5L9 20H4v-5z"/><path d="m13.7 5.3 5 5" stroke="var(--c)" stroke-width="1.7"/>',
  D4: '<rect x="3" y="3" width="8" height="8" rx="2"/><circle cx="17" cy="7" r="4"/><path d="M7 13.5 11.5 21h-9z" stroke="#fff" stroke-linejoin="round"/><path d="M17 13v8M13 17h8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>',
  D5: '<path d="M5 19C3 10 9 4 20 4c0 11-5 17-13 15.5z"/><path d="M4 21c2-5 5-8.5 10-11" stroke="var(--c)" stroke-width="1.7" fill="none" stroke-linecap="round"/>',
  D6: '<path d="M12 20.5C5 16 3 12.5 3 9.3 3 6.5 5 4.5 7.6 4.5c1.8 0 3.4 1 4.4 2.6 1-1.6 2.6-2.6 4.4-2.6C19 4.5 21 6.5 21 9.3c0 3.2-2 6.7-9 11.2z"/>',
  D7: '<path d="M12 3a9 9 0 1 0 0 18c1.7 0 2.3-1.2 1.8-2.5-.6-1.6.3-2.8 2-2.8H18c1.9 0 3-1.5 3-3.7C21 6.8 17 3 12 3z"/><g fill="var(--c)"><circle cx="7.5" cy="11" r="1.5"/><circle cx="10.5" cy="7.2" r="1.5"/><circle cx="15.2" cy="7.5" r="1.5"/></g>',
  D8: '<circle cx="12" cy="12" r="9"/><path d="M12 3c-4 5-4 13 0 18M12 3c4 5 4 13 0 18M3.5 9h17M3.5 15h17" stroke="var(--c)" stroke-width="1.5" fill="none"/>',
  x: '<path d="m12 3 2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.9 6.4 20l1.3-6.2L3 9.5l6.3-.7z"/>'
};
export const glyph = (code, c, cls = '') => ({ html: `<svg class="glyph ${cls}" viewBox="0 0 24 24" style="--c:${c}" aria-hidden="true"><g fill="#fff">${GL[code] || GL.x}</g></svg>` });

/* شارع البناء: كل نشاط برج، كل درس طوبة، والسقف يرتفع مع البناء. السقالة تبيّن ما بقي */
const ROOFS = [
  c => `<path d="M2 0a15 15 0 0 1 30 0z" fill="${P.yellow}"/><path d="M19-14.8A15 15 0 0 1 32 0h-7q0-9-6-14.8z" fill="${dark(P.yellow, .16)}"/><circle cx="17" cy="-18" r="3" fill="${c}"/>`,
  c => `<path d="M-1 0 17-22 35 0z" fill="${P.red}" stroke="${P.red}" stroke-width="2" stroke-linejoin="round"/><path d="M17-22 35 0H22z" fill="${dark(P.red, .2)}"/>`,
  c => `<path d="M5 0 8-18h18l3 18z" fill="#fff"/><path d="M20 0l-1-18h7l3 18z" fill="#DDE2FF"/>${[8, 14, 20].map(x => `<path d="M${x}-18l2.5-7 2.5 7z" fill="${c}"/>`).join('')}`,
  c => `${[0, 10, 20].map(x => `<rect x="${x + 2}" y="-9" width="8" height="9" rx="1.5" fill="${P.yellow}"/>`).join('')}<rect x="28" y="-9" width="4" height="9" fill="${dark(P.yellow, .2)}"/>`,
  c => `<path d="M2 0c0-8 6-13 15-21 9 8 15 13 15 21z" fill="${P.pink}"/><path d="M17-21c9 8 15 13 15 21h-9c0-9-2-15-6-21z" fill="${dark(P.pink, .2)}"/><circle cx="17" cy="-23" r="2.6" fill="${P.yellow}"/>`,
  c => `<rect x="1" y="-5" width="32" height="5" rx="2" fill="#fff"/><path d="M17-5v-21" stroke="#1F2350" stroke-width="2" stroke-linecap="round"/><path class="flag" d="M17-26l15 5-15 5z" fill="${P.blue}"/>`,
  c => `<path d="M1 0v-4a16 16 0 0 1 32 0v4z" fill="${P.teal}"/><path d="M9 0v-4a8 8 0 0 1 16 0v4z" fill="#fff"/><path d="M13.5 0v-4a3.5 3.5 0 0 1 7 0v4z" fill="${P.red}"/>`,
  c => `<circle cx="17" cy="-12" r="12" fill="${P.orange}"/><path d="M5-12a12 4.5 0 0 0 24 0" stroke="#fff" stroke-width="3" fill="none"/><circle cx="13" cy="-17" r="2" fill="#fff" opacity=".8"/>`
];
export function street(ws, was = {}) {
  const n = ws.length, step = 45, Wd = Math.max(360, n * step + 8), H = 214, base = 168, fh = 11.2, x0 = (Wd - n * step) / 2;
  return `<svg class="street" viewBox="0 0 ${Wd} ${H}" aria-label="تقدّم كل نشاط"><rect x="0" y="${base}" width="${Wd}" height="${H - base}" rx="14" fill="#54C47A"/><rect x="0" y="${base}" width="${Wd}" height="9" rx="4.5" fill="#7BDD9A"/>${ws.map((w, i) => {
    const x = Wd - x0 - (i + 1) * step + 4, N = Math.min(w.total, 22), f = w.total ? N / w.total : 0, done = w.done === w.total ? N : Math.floor(w.done * f) || (w.done ? 1 : 0), late = Math.min(N - done, Math.ceil(w.late * f)), rows = Math.ceil(N / 2) || 1, up = Math.ceil(done / 2), old = Math.min(was[w.key] ?? 0, done), c = w.color, side = dark(c, .26), top = lite(c, .34);
    const brick = k => { const r = k >> 1, b = k % 2, X = x + (b ? 0 : 17), Y = base - (r + 1) * fh; return `<g class="${k >= old ? 'brick' : ''}" style="--k:${k - old}"><rect x="${X + .5}" y="${f1(Y)}" width="16.4" height="${fh - .7}" rx="2" fill="${(r + b) % 2 ? c : mix(c, '#ffffff', .13)}"/><rect x="${X + 2.5}" y="${f1(Y + 1.7)}" width="7" height="1.8" rx=".9" fill="#fff" opacity=".42"/>${!b ? `<path d="M${X + 17} ${f1(Y)}l5-4v${fh}l-5 4z" fill="${side}"/>` : ''}</g>`; };
    const sca = `<g class="scaf"><path d="M${x + 1} ${base}V${f1(base - rows * fh)}M${x + 33} ${base}V${f1(base - rows * fh)}${Array.from({ length: rows }, (_, r) => `M${x + 1} ${f1(base - (r + 1) * fh)}h32`).join('')}"/></g>${late ? `<rect class="lateb" x="${x + 1}" y="${f1(base - Math.ceil((done + late) / 2) * fh)}" width="32" height="${f1((Math.ceil((done + late) / 2) - up) * fh || fh)}" rx="3"/>` : ''}`;
    return `<g class="tw${w.on === false ? ' off' : ''}" role="button" tabindex="0" data-a="${w.act}" data-v="${w.key}" aria-label="${w.name}: ${w.done} من ${w.total}${w.late ? `، المتأخر ${w.late}` : ''}"><rect x="${x - 4}" y="0" width="${step}" height="${H}" fill="transparent"/>${sca}${Array.from({ length: done }, (_, k) => brick(k)).join('')}${done ? `<path d="M${x} ${f1(base - up * fh)}l5-4h34l-5 4z" fill="${top}"/>` : ''}<g class="roof" style="--y0:${f1(-Math.ceil(old / 2) * fh)}px;--y:${f1(-up * fh)}px"><g transform="translate(${x} ${base})">${ROOFS[i % 8](c)}</g></g><circle cx="${x + 17}" cy="${base + 23}" r="17" fill="${c}" stroke="#fff" stroke-width="2.5"/><svg x="${x + 6.5}" y="${base + 12.5}" width="21" height="21" viewBox="0 0 24 24" style="--c:${c}"><g fill="#fff">${GL[w.key] || GL.x}</g></svg></g>`;
  }).join('')}</svg>`;
}

/* قوس النتيجة: أحجار تمتلئ بقدر النسبة، ومشرفات على حافته */
export function archScore(v, grades, beads = [], o = {}) {
  const N = 20, cx = 160, cy = 158, R = 132, r = 92, at = (p, q) => { const a = Math.PI * p; return [f1(cx + Math.cos(a) * q), f1(cy - Math.sin(a) * q)]; }, gr = s => [...grades].reverse().find(g => s >= g.from_pct) || grades[0];
  const st = Array.from({ length: N }, (_, i) => { const a = i / N + .0035, b = (i + 1) / N - .0035, on = v > i * 100 / N + .001, c = on ? gr(v).color : gr((i + .5) * 100 / N).color; return `<path class="stone ${on ? 'on' : ''}" style="--i:${i}" d="M${at(a, r)}L${at(a, R)}A${R} ${R} 0 0 0 ${at(b, R)}L${at(b, r)}A${r} ${r} 0 0 1 ${at(a, r)}z" fill="${on ? c : lite(c, .78)}" stroke="${on ? c : lite(c, .78)}" stroke-width="2.5" stroke-linejoin="round"/>`; }).join('');
  return { html: `<svg class="ascore" viewBox="0 0 320 ${beads.length ? 190 : 182}" role="img" aria-label="${f1(v)}%"><rect x="${cx - R - 8}" y="${cy + 4}" width="52" height="16" rx="5" fill="#1F2350"/><rect x="${cx + R - 44}" y="${cy + 4}" width="52" height="16" rx="5" fill="#1F2350"/>${st}${beads.map(b => { const p = at(b.v / 100, R + 11), c = b.color; return `<g class="abead"><circle cx="${p[0]}" cy="${p[1]}" r="14" fill="${c}" stroke="#fff" stroke-width="3"/><text x="${p[0]}" y="${p[1] + 5}" text-anchor="middle" fill="#fff">${b.tag}</text></g>`; }).join('')}<text class="as-n" x="160" y="136" text-anchor="middle">${o.text}</text><text class="as-g" x="160" y="163" text-anchor="middle" fill="${dark(gr(v).color, .25)}">${gr(v).name}</text></svg>` };
}

/* وجه كل شخص: شكل هندسي ولون ثابتان له */
const SH = ['<circle cx="24" cy="24" r="22"/>', '<path d="M3 46V24a21 21 0 0 1 42 0v22z"/>', '<path d="M24 2a13 13 0 0 1 12.5 9.5A13 13 0 0 1 36.5 36.5 13 13 0 0 1 11.5 36.5 13 13 0 0 1 11.5 11.5 13 13 0 0 1 24 2z"/>', '<rect x="3" y="3" width="42" height="42" rx="13"/>', '<path d="M24 2 44 13v22L24 46 4 35V13z" stroke-linejoin="round" stroke-width="4"/>', '<path d="M4 24A20 20 0 0 1 24 4h20v20a20 20 0 0 1-40 0z"/>'];
const CL = [P.blue, P.red, P.green, P.violet, P.orange, P.pink, P.teal];
export function face(code, name, badge = '') { const n = +String(code).replace(/\D/g, '') || 0, c = CL[(n * 3) % 7]; return { html: `<span class="av ${badge}"><svg viewBox="0 0 48 48" aria-hidden="true"><g fill="${c}" stroke="${c}" stroke-width="0">${SH[(n * 5 + (n >> 2)) % 6].replace('stroke-width="4"', `stroke="${c}" stroke-width="4"`)}</g><text x="24" y="31" text-anchor="middle" fill="#fff">${String(name || '').trim()[0] || ''}</text></svg></span>` }; }

/* مجسّم صغير لرأس كل صفحة وللصفحات الفارغة */
export function toy(k) {
  const W = world(15, 70, 62), B = (x, y, z, c, s = 1) => W.box(x, y, z, s, s, s, c);
  const m = {
    visits: W.box(0, 0, 0, 3.4, 3.4, .5, '#ffffff') + W.box(.3, .3, .5, 1.3, 1.3, 1.9, P.yellow) + W.arch('L', .3, .3, .5, 1.3, 1.3, .3, 0, .7, 1.3, P.yellow) + W.dome(.95, .95, 2.4, .55, P.red, P.blue) + W.box(2, .5, .5, .9, .9, .9, P.teal) + W.ball(2.5, 2.6, .5, .42, P.violet, '#fff') + W.pencil(.9, 2.7, .5, 1.4, P.blue),
    results: W.box(0, 2.2, 0, 1.1, 1.2, 1, P.yellow) + W.box(0, 0, 0, 1.1, 1.1, 2.9, P.orange) + W.box(1.1, 0, 0, 1.1, 1.1, 2, P.teal) + W.box(2.2, 0, 0, 1.1, 1.1, 1.2, P.pink) + W.box(1.2, 2.2, 0, .9, .9, .5, P.blue) + W.flag(.55, .55, 2.9, 1.5, '#fff') + W.ball(2.75, .55, 1.2, .38, P.yellow, '#fff'),
    lessons: W.cyl(1.7, 1.7, 0, 1.7, .7, P.blue) + W.cyl(1.7, 1.7, .7, 1.38, .7, P.pink) + W.cyl(1.7, 1.7, 1.4, 1.08, .7, P.yellow) + W.cyl(1.7, 1.7, 2.1, .78, .7, P.red) + W.dome(1.7, 1.7, 2.8, .5, '#ffffff', ''),
    manage: W.box(0, 0, 0, 3.2, 3.2, 1.7, P.blue) + W.arch('L', 0, 0, 0, 3.2, 3.2, 1, 0, 1.2, 1.45, P.blue) + W.win('R', 0, 0, 0, 3.2, 3.2, .5, .6, .7, .8, true) + W.win('R', 0, 0, 0, 3.2, 3.2, 1.9, .6, .7, .8, true) + W.box(.4, .4, 1.7, 1.3, 1.3, 1.1, P.red) + W.dome(1.05, 1.05, 2.8, .6, '#ffffff', P.green) + W.box(2.2, 2.2, 1.7, .7, .7, .7, P.green),
    me: B(0, 1.8, 0, P.red, 1.5) + B(1.8, 0, 0, P.green, 1.5) + B(1.7, 1.9, 0, P.blue, 1.4) + W.ball(.8, .8, 0, .6, P.orange, '#fff') + B(1, 1.2, 1.5, P.yellow, 1.3),
    empty: W.box(0, 0, 0, 4.2, 4.2, .4, '#7BDD9A') + B(.3, .4, .4, P.blue, 1.2) + B(1.8, .4, .4, P.yellow, 1.2) + B(1, .4, 1.6, P.red, 1.2) + W.palm(3.5, 1, .4, 1.7) + W.ball(2.7, 2.9, .4, .45, P.violet, P.yellow) + W.box(.7, 2.6, .4, .9, .9, .9, P.pink)
  };
  return { html: `<svg class="toy" viewBox="0 0 140 130" aria-hidden="true"><ellipse cx="70" cy="112" rx="52" ry="11" fill="#1a1450" opacity=".14"/>${m[k] || m.empty}</svg>` };
}

export function logo() { const W = world(50, 256, 330); return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#2F7BFF"/><stop offset="1" stop-color="#8FDCFF"/></linearGradient></defs><rect width="512" height="512" rx="116" fill="url(#s)"/><circle cx="404" cy="112" r="44" fill="#FFC21A"/>${W.box(-.2, -.2, 0, 2.9, 2.9, .8, P.green)}${W.taper(.35, .35, .8, 1.8, 1.15, 3, '#FF5A4E', 3)}${W.arch('L', .35, .35, .8, 1.8, 1.8, .55, 0, .7, .85, '#FF5A4E')}${W.box(.5, .5, 3.8, 1.5, 1.5, .25, '#1F2350')}${W.box(.8, .8, 4.05, .9, .9, .7, '#FFD84A', .6)}${W.dome(1.25, 1.25, 4.75, .62, '#7A4DFF', '')}</svg>`; }
