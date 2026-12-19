/* التقارير: تُحسب هنا من زيارات الجولة وسيرورة الأقسام، وتُعرض على الشاشة وتُطبع بالشكل نفسه */
export function makeReports({ S, h, get, name, by, L, D, may, ico, short, pct, gradeOf, page, crumbs, empty, opts, monthName, dDay, kgColor, gradeTag, esc, mayBlank }) {
  const avg = a => { const b = a.filter(n => n != null); return b.length ? b.reduce((x, y) => x + y, 0) / b.length : null; };
  const group = (a, k) => { const m = new Map(); a.forEach(x => { const v = x[k]; m.has(v) ? m.get(v).push(x) : m.set(v, [x]); }); return m; };
  const perSup = (vs, f) => avg([...group(vs, 'sup').values()].map(g => avg(g.map(f))));          // متوسط كل مشرفة ثم متوسط المشرفات
  const perRound = (vs, f) => avg([...group(vs, 'round').values()].map(g => perSup(g, f)));
  const rnd = (n, d = 1) => n == null ? '' : Math.round(n * 10 ** d) / 10 ** d;

  let R, P, V;
  const load = async () => { [R, P, V] = await Promise.all([get('report_data'), may('lesson.view') ? get('progress') : [], get('visits_list', { p_round: null })]); };
  const inRound = r => R.visits.filter(v => !r || v.round === r), hidden = (t, r) => R.hidden.some(x => x.teacher === t && (!r || x.round === r));
  const teachers = kg => S.d.staff.filter(s => s.teacher && s.active && s.kg && (!kg || s.kg === kg));
  const classesOf = t => S.d.classes.filter(c => c.active && (c.teacher1 === t || c.teacher2 === t));
  const tScore = (t, vs, r) => hidden(t, r) ? null : perRound(vs.filter(v => v.teacher === t), v => v.score);
  const people = vs => [...new Set(vs.map(v => v.teacher))];
  const groupScore = (vs, r) => avg(people(vs).map(t => tScore(t, vs, r)));
  const axes = (vs, r) => { const o = []; vs.forEach(v => (v.axes || []).forEach(a => o.includes(a[0]) || o.push(a[0]))); const ts = people(vs).filter(t => !hidden(t, r)); return o.map(n => ({ n, v: avg(ts.map(t => perRound(vs.filter(v => v.teacher === t), v => v.axes.find(a => a[0] === n)?.[1]))) })).filter(a => a.v != null); };
  const items = (vs, r) => { const ts = people(vs).filter(t => !hidden(t, r)); return S.d.items.map(i => ({ t: i.body, v: avg(ts.map(t => perRound(vs.filter(v => v.teacher === t), v => v.marks?.[i.code]))) })).filter(x => x.v != null).sort((a, b) => b.v - a.v); };
  const prog = kg => P.filter(c => !kg || c.kg === kg), sum = (a, k) => a.reduce((n, x) => n + (+x[k] || 0), 0);
  const kids = kg => S.d.classes.filter(c => c.active && (!kg || c.kg_code === kg)).reduce((n, c) => n + c.boys + c.girls, 0);
  const seen = (ts, vs, r) => ts.filter(t => vs.some(v => v.teacher === t.code) || hidden(t.code, r)).length;

  /* عناصر التقرير */
  const kpis = a => h`<section><div class="rk">${a.filter(Boolean).map(([v, t]) => h`<div><b>${v === '' || v == null ? 'لا يوجد' : v}</b><small>${t}</small></div>`)}</div></section>`;
  const table = (cols, rows, o = {}) => h`<div class="scroll"><table class="rt ${o.cls}"><thead><tr>${cols.map(c => h`<th class="${c.c}">${c.t}</th>`)}</tr></thead><tbody>${rows.map(r => h`<tr ${{ html: r.go ? `data-a="repGo" data-v="${esc(r.go)}"` : '' }}>${r.cells.map((x, i) => h`<td class="${cols[i]?.c} ${x?.k}" ${{ html: x?.st ? `style="${esc(x.st)}"` : '' }}>${x && x.k ? x.x : x}</td>`)}</tr>`)}</tbody>${o.foot && h`<tfoot><tr>${o.foot.map((x, i) => h`<td class="${cols[i]?.c}">${x}</td>`)}</tr></tfoot>`}</table></div>`;
  const meter = (v, g) => v == null ? h`<span class="muted">لا نتيجة</span>` : h`<span class="mb"><em>${pct(rnd(v, 0))}</em><span><i style="width:${v}%;${g && `--g:${gradeOf(v).color}`}"></i></span></span>`;
  const hbars = (a, prev) => h`<div class="hb">${a.map(x => { const q = prev?.find(y => y.n === x.n)?.v; return h`<div><span>${x.n}</span><span class="tr" style="--p:${x.v};--g:${gradeOf(x.v).color}"><i></i>${q != null && { html: `<u style="--q:${q}"></u>` }}</span><b>${pct(rnd(x.v, 0))}</b></div>`; })}</div>`;
  const legend = () => h`<p class="key noprint-x">${S.d.grades.map((g, i) => h`<span><i style="background:${g.color}"></i>${g.name} ${i ? 'من ' + pct(g.from_pct) : 'أقل من ' + pct(S.d.grades[1]?.from_pct ?? 100)}</span>`)}</p>`;
  const sec = (t, body, cls) => h`<section class="${cls}"><h3>${t}</h3>${body}</section>`;
  const points = (vs, r) => { const l = items(vs, r); if (l.length < 4) return ''; const k = Math.min(4, l.length >> 1), li = a => h`<ul class="pts">${a.map(x => h`<li><span>${x.t}</span><b>${rnd(x.v)} من ${S.d.settings.max}</b></li>`)}</ul>`; return h`<section><div class="duo"><div class="up"><h3>أقوى البنود</h3>${li(l.slice(0, k))}</div><div class="down"><h3>بنود تحتاج دعمًا</h3>${li(l.slice(-k).reverse())}</div></div></section>`; };
  const heat = (first, cols, rows, tone) => table([{ t: first }, ...cols.map(c => ({ t: c, c: 'c' }))], rows.map(r => ({ go: r.go, cells: [h`<b>${r.n}</b>`, ...r.v.map(v => v == null ? '' : { k: 'h', x: h`<span style="--g:${tone(v)};--a:${tone === seq ? 10 + v * .75 : 38}">${rnd(v, 0)}%</span>` })] })), { cls: 'heat' });
  const seq = () => 'var(--c1)', byGrade = v => gradeOf(v).color;
  const monthsChart = cls => { const m = group(R.months.filter(x => cls.has(x.class)), 'month'), k = [...m.keys()].sort((a, b) => (a + 3) % 12 - (b + 3) % 12); return k.length ? h`<div class="cols">${k.map(x => { const a = m.get(x), t = sum(a, 'total') || 1, d = sum(a, 'done') / t * 100, l = sum(a, 'late') / t * 100; return h`<div><b>${rnd(d, 0)}%</b><span style="--p:${d};--l:${l}"><i></i><u></u></span>${monthName(x)}</div>`; })}</div><p class="key"><span><i></i>أُنجز</span><span><i class="l"></i>متأخر</span></p>` : ''; };
  const hiddenNote = r => R.hidden.some(x => !r || x.round === r) && h`<p class="note">المربيات اللاتي لم تغلقي زيارتهن بعد لا تظهر نتائجهن هنا، ولا تدخل في المتوسط.</p>`;
  const rname = r => r ? name('rounds', r) : 'كل الموسم';
  const gaps = (vs, r) => people(vs).filter(t => !hidden(t, r)).map(t => { const g = [...group(vs.filter(v => v.teacher === t), 'sup').values()].map(a => ({ n: a[0].sup_name, v: avg(a.map(v => v.score)) })).sort((a, b) => b.v - a.v); return g.length > 1 ? { t, n: vs.find(v => v.teacher === t).teacher_name, hi: g[0], lo: g.at(-1), gap: g[0].v - g.at(-1).v } : null; }).filter(x => x && x.gap >= +S.d.settings.gap).sort((a, b) => b.gap - a.gap);
  const gapSec = (vs, r) => { const g = gaps(vs, r); return g.length > 0 && sec('فروق كبيرة بين المشرفات', table([{ t: L('teacher') }, { t: 'الأعلى' }, { t: 'الأدنى' }, { t: 'الفرق', c: 'c' }], g.map(x => ({ go: 'teacher/' + x.t, cells: [h`<b>${short(x.n)}</b>`, `${short(x.hi.n)} ${pct(rnd(x.hi.v, 0))}`, `${short(x.lo.n)} ${pct(rnd(x.lo.v, 0))}`, h`<b>${Math.round(x.gap)}</b>`] })))); };

  /* 1. مقارنة الروضات */
  const network = r => {
    const vs = inRound(r), ks = S.d.kgs.filter(k => k.active), ax = axes(vs, r), all = teachers(), pr = prog();
    const row = ks.map(k => { const v = vs.filter(x => x.kg === k.code), t = teachers(k.code), p = prog(k.code); return { k, t, v, s: groupScore(v, r), seen: seen(t, v, r), p: sum(p, 'total') ? sum(p, 'done') / sum(p, 'total') * 100 : null, late: sum(p, 'late'), ax: axes(v, r) }; }).sort((a, b) => (b.s ?? -1) - (a.s ?? -1));
    return { title: 'مقارنة الروضات', meta: rname(r), signs: ['sign2'], html: h`${kpis([[ks.length, D('kg', 1)], [all.length, L('teacher', 1)], [kids(), 'الأطفال'], [h`<span class="ltr">${seen(all, vs, r)}/${all.length}</span>`, 'زُرن'], [pct(rnd(groupScore(vs, r))), 'متوسط النتائج'], [pct(rnd(sum(pr, 'total') ? sum(pr, 'done') / sum(pr, 'total') * 100 : null, 0)), 'أُنجز من برنامج السنة']])}
    ${sec('الروضات بالترتيب', h`${table([{ t: D('kg') }, { t: 'الأطفال', c: 'c x' }, { t: D('class', 1), c: 'c x' }, { t: 'زُرن', c: 'c' }, { t: 'النتيجة' }, { t: 'التقدير', c: 'x' }, { t: 'الأنشطة' }, { t: 'المتأخر', c: 'c x' }], row.map(x => ({ go: 'kg/' + x.k.code, cells: [h`<b>${x.k.name}</b>`, kids(x.k.code), prog(x.k.code).length, `${x.seen} من ${x.t.length}`, meter(x.s, 1), gradeTag(x.s), meter(x.p), x.late] })))}`)}
    ${ax.length > 0 && sec('النتيجة حسب المحور', h`${heat(D('kg'), ax.map(a => a.n), row.filter(x => x.s != null).map(x => ({ n: x.k.name, go: 'kg/' + x.k.code, v: ax.map(a => x.ax.find(y => y.n === a.n)?.v) })), byGrade)}${legend()}`)}
    ${points(vs, r)}${gapSec(vs, r)}` };
  };
  /* 2. ملخص روضة */
  const kg = (r, k) => {
    const vs = inRound(r).filter(v => v.kg === k), ts = teachers(k), cs = prog(k), ax = axes(vs, r), tot = sum(cs, 'total');
    const rows = ts.map(t => { const v = vs.filter(x => x.teacher === t.code); return { t, v, s: tScore(t.code, vs, r), hid: hidden(t.code, r) }; }).sort((a, b) => (b.s ?? -1) - (a.s ?? -1));
    const head = S.d.staff.find(s => s.head && s.kg === k && s.active);
    return { title: 'ملخص روضة ' + name('kgs', k), meta: [rname(r), head && L('head') + ': ' + head.name].filter(Boolean).join('، '), signs: ['sign1', 'sign2'], html: h`${kpis([[ts.length, L('teacher', 1)], [cs.length, D('class', 1)], [kids(k), 'الأطفال'], [h`<span class="ltr">${seen(ts, vs, r)}/${ts.length}</span>`, 'زُرن'], [pct(rnd(groupScore(vs, r))), 'متوسط النتائج'], [pct(rnd(tot ? sum(cs, 'done') / tot * 100 : null, 0)), 'أُنجز من برنامج السنة']])}
    ${sec(L('teacher', 1), h`${table([{ t: L('teacher') }, { t: D('class'), c: 'x' }, { t: 'الزيارات', c: 'c' }, { t: L('sup', 1), c: 'x' }, { t: 'النتيجة' }, { t: 'التقدير', c: 'x' }], rows.map(x => ({ go: 'teacher/' + x.t.code, cells: [h`<b>${short(x.t.name)}</b>`, classesOf(x.t.code).map(c => c.name).join('، '), x.v.length, [...new Set(x.v.map(v => short(v.sup_name)))].join('، '), x.hid ? h`<span class="muted">محجوبة</span>` : x.v.length ? meter(x.s, 1) : h`<span class="tag">لم تُزر</span>`, gradeTag(x.s)] })))}${hiddenNote(r)}`)}
    ${ax.length > 0 && sec('متوسط الروضة حسب المحور', h`${hbars(ax)}${legend()}`)}${points(vs, r)}${gapSec(vs, r)}
    ${cs.length > 0 && sec('سيرورة الأقسام', table([{ t: D('class') }, { t: D('level'), c: 'x' }, { t: L('teacher') }, { t: 'الأطفال', c: 'c x' }, { t: 'الأنشطة' }, { t: 'المتأخر', c: 'c' }], cs.map(c => ({ cells: [h`<b>${c.name}</b>`, name('levels', c.level), [c.teacher1, c.teacher2].filter(Boolean).map(t => short(name('staff', t))).join('، '), (c2 => c2.boys + c2.girls)(by('classes', c.class)), meter(c.total ? c.done / c.total * 100 : 0), c.late] }))))}` };
  };
  /* 3. ملخص مربية */
  const teacher = (_, t) => {
    const s = by('staff', t), vs = R.visits.filter(v => v.teacher === t), rs = S.d.rounds.filter(r => vs.some(v => v.round === r.code) || hidden(t, r.code)), cls = classesOf(t), cs = P.filter(c => cls.some(x => x.code === c.class));
    const open = rs.filter(r => !hidden(t, r.code)), last = open.at(-1), prev = open.at(-2), lv = last ? vs.filter(v => v.round === last.code) : [], ax = axes(lv, last?.code), pax = prev ? axes(vs.filter(v => v.round === prev.code), prev.code) : null;
    return { title: 'ملخص ' + L('teacher') + ' ' + s.name, meta: [name('kgs', s.kg), cls.map(c => c.name).join('، '), s.years != null && `سنوات الخبرة: ${s.years}`].filter(Boolean).join('، '), signs: ['sign1', 'sign2'], html: h`${kpis([[last && pct(rnd(tScore(t, lv, last.code))), last ? 'نتيجة ' + last.name : 'النتيجة'], [vs.length, 'زيارات مغلقة'], [new Set(vs.map(v => v.sup)).size, L('sup', 1)], cs.length > 0 && [pct(rnd(sum(cs, 'done') / (sum(cs, 'total') || 1) * 100, 0)), 'أُنجز من برنامج السنة'], cs.length > 0 && [sum(cs, 'late'), 'أنشطة متأخرة']])}
    ${rs.length > 0 && sec('النتيجة في كل جولة', h`${table([{ t: D('round') }, { t: 'تفصيل المشرفات' }, { t: 'النتيجة' }, { t: 'التقدير', c: 'x' }], rs.map(r => { const v = vs.filter(x => x.round === r.code), hid = hidden(t, r.code), sc = tScore(t, v, r.code); return { cells: [h`<b>${r.name}</b>`, hid ? '' : [...group(v, 'sup').values()].map(g => `${short(g[0].sup_name)} ${pct(rnd(avg(g.map(x => x.score)), 0))}`).join('، '), hid ? h`<span class="muted">محجوبة</span>` : meter(sc, 1), gradeTag(sc)] }; }))}${hiddenNote()}`)}
    ${ax.length > 0 && sec('حسب المحور، ' + last.name, h`${hbars(ax, pax)}${pax?.length > 0 && h`<p class="note">الخط الداكن نتيجة ${prev.name}.</p>`}${legend()}`)}${points(lv, last?.code)}
    ${vs.length > 0 && sec(D('visit', 1), table([{ t: 'التاريخ' }, { t: D('round'), c: 'x' }, { t: L('sup') }, { t: 'الحصص', c: 'c' }, { t: 'النتيجة' }], vs.map(v => ({ cells: [dDay(v.at), name('rounds', v.round), short(v.sup_name), v.sessions, meter(v.score, 1)] }))))}
    ${cs.length > 0 && sec('سيرورة قسمها', monthsChart(new Set(cs.map(c => c.class))))}${!vs.length && !rs.length && !cs.length && h`<section>${empty('لا توجد بيانات لهذه المربية بعد')}</section>`}` };
  };
  /* 4. حصيلة المشرفات */
  const sups = r => {
    const vs = inRound(r), op = V.filter(v => !v.closed && (!r || v.round === r)), codes = [...new Set([...S.d.staff.filter(s => s.sup && s.active).map(s => s.code), ...vs.map(v => v.sup)])];
    const rows = codes.map(c => { const v = vs.filter(x => x.sup === c), sc = S.d.scopes.find(x => x.sup === c), due = sc && teachers().filter(t => t.code !== c && (sc.all || sc.kgs.includes(t.kg))), l = v.map(x => x.score); return { c, n: v[0]?.sup_name || name('staff', c), v, due, t: people(v).length, a: avg(l), lo: l.length ? Math.min(...l) : null, hi: l.length ? Math.max(...l) : null, ss: sum(v, 'sessions'), o: op.filter(x => x.sup === c).length }; }).filter(x => x.due || x.v.length).sort((a, b) => b.v.length - a.v.length);
    const ax = axes(vs, r);
    return { title: 'حصيلة المشرفات', meta: [rname(r), !S.d.me.gm && name('kgs', S.d.me.kg)].filter(Boolean).join('، '), signs: S.d.me.gm ? ['sign2'] : ['sign1', 'sign2'], html: h`${kpis([[rows.length, L('sup', 1)], [vs.length, 'زيارات مغلقة'], [op.length, 'زيارات مفتوحة'], [sum(vs, 'sessions'), 'حصص حُضرت'], [people(vs).length, 'مربيات زُرن']])}
    ${sec('نشاط كل مشرفة', h`${table([{ t: L('sup') }, { t: 'زارت', c: 'c' }, { t: 'الزيارات', c: 'c' }, { t: 'المفتوحة', c: 'c x' }, { t: 'الحصص', c: 'c x' }, { t: 'متوسط ما منحته' }, { t: 'الأدنى والأعلى', c: 'x' }], rows.map(x => ({ cells: [h`<b>${short(x.n)}</b>`, x.due?.length ? `${x.t} من ${x.due.length}` : x.t, x.v.length, x.o, x.ss, meter(x.a), x.lo == null ? '' : `${pct(rnd(x.lo, 0))} إلى ${pct(rnd(x.hi, 0))}`] })))}<p class="note">اختلاف المتوسط بين مشرفتين لا يعني خطأ: قد تزور كل واحدة مربيات مختلفات. قارن بالجدول التالي، ففيه المربيات أنفسهن.</p>`)}
    ${gapSec(vs, r) || (vs.length > 0 && sec('فروق كبيرة بين المشرفات', h`<p class="muted">لا يوجد فرق يبلغ ${S.d.settings.gap} نقطة في مربية زارتها مشرفتان أو أكثر.</p>`))}
    ${ax.length > 0 && rows.filter(x => x.v.length).length > 1 && sec('ما منحته كل مشرفة حسب المحور', h`${heat(L('sup'), ax.map(a => a.n), rows.filter(x => x.v.length).map(x => ({ n: short(x.n), v: ax.map(a => avg(x.v.map(v => v.axes.find(y => y[0] === a.n)?.[1]))) })), byGrade)}${legend()}`)}` };
  };
  /* 5. حصيلة زياراتي */
  const mine = r => {
    const me = S.d.me.code, vs = inRound(r).filter(v => v.sup === me), ts = S.d.staff.filter(s => s.visitable), op = V.filter(v => v.mine && !v.closed && (!r || v.round === r)), ax = axes(vs), ks = [...new Set(ts.map(t => t.kg))].sort();
    const sc = t => perRound(vs.filter(v => v.teacher === t), v => v.score), rows = ts.map(t => { const v = vs.filter(x => x.teacher === t.code); return { t, v, s: v.length ? sc(t.code) : null, o: op.some(x => x.teacher === t.code) }; }).sort((a, b) => (a.v.length ? 1 : 0) - (b.v.length ? 1 : 0) || (b.s ?? 0) - (a.s ?? 0)), done = rows.filter(x => x.v.length).length;
    return { title: 'حصيلة زياراتي', meta: `${rname(r)}، ${L('sup')}: ${S.d.me.name}`, signs: ['sup', 'sign2'], html: h`${kpis([[h`<span class="ltr">${done}/${ts.length}</span>`, 'مربيات زرتهن'], [vs.length, 'زيارات مغلقة'], [op.length, 'زيارات مفتوحة'], [sum(vs, 'sessions'), 'حصص حضرتها'], [pct(rnd(avg(rows.map(x => x.s)))), 'متوسط النتائج']])}
    ${ks.length > 1 && sec('حسب الروضة', table([{ t: D('kg') }, { t: 'زُرن', c: 'c' }, { t: 'النتيجة' }], ks.map(k => { const l = rows.filter(x => x.t.kg === k); return { cells: [h`<b>${name('kgs', k)}</b>`, `${l.filter(x => x.v.length).length} من ${l.length}`, meter(avg(l.map(x => x.s)), 1)] }; })))}
    ${sec(L('teacher', 1), table([{ t: L('teacher') }, { t: D('kg') }, { t: 'الزيارات', c: 'c' }, { t: 'آخر زيارة', c: 'x' }, { t: 'النتيجة' }], rows.map(x => ({ go: x.v.length ? 'teacher/' + x.t.code : '', cells: [h`<b>${short(x.t.name)}</b>`, name('kgs', x.t.kg), x.v.length, dDay(x.v.at(-1)?.at), x.v.length ? meter(x.s, 1) : h`<span class="tag">${x.o ? 'مفتوحة' : 'لم تُزر'}</span>`] }))), 'long')}
    ${ax.length > 0 && sec('حسب المحور', h`${hbars(ax)}${legend()}`)}${points(vs)}` };
  };
  /* 6. سيرورة الأنشطة */
  const progress = (_, k) => {
    const cs = prog(k), acts = S.d.activities.filter(a => cs.some(c => (c.activities || []).some(x => x.activity === a.code))), tot = sum(cs, 'total'), lates = cs.filter(c => c.late > 0).sort((a, b) => b.late - a.late), one = new Set(cs.map(c => c.kg)).size < 2;
    return { title: 'سيرورة الأنشطة', meta: k ? name('kgs', k) : one && cs[0] ? name('kgs', cs[0].kg) : 'كل الروضات', signs: S.d.me.gm && !k ? ['sign2'] : S.d.me.gm || S.d.me.head ? ['sign1', 'sign2'] : ['sup', 'sign2'], html: h`${kpis([[cs.length, D('class', 1)], [sum(cs, 'done'), `أُنجزت من ${tot}`], [pct(rnd(tot ? sum(cs, 'done') / tot * 100 : null, 0)), 'من برنامج السنة'], [sum(cs, 'late'), 'أنشطة متأخرة'], [lates.length, 'أقسام متأخرة']])}
    ${cs.length > 0 && sec('شهرًا بشهر', monthsChart(new Set(cs.map(c => c.class))))}
    ${cs.length > 0 && sec('كل قسم في كل نشاط', heat(D('class'), acts.map(a => a.name), cs.map(c => ({ n: one ? c.name : c.name + '، ' + name('kgs', c.kg), v: acts.map(a => { const x = c.activities.find(y => y.activity === a.code); return x ? x.done / x.total * 100 : null; }) })), seq), 'long')}
    ${lates.length > 0 && sec('الأقسام المتأخرة', table([{ t: D('class') }, { t: D('kg') }, { t: L('teacher'), c: 'x' }, { t: 'المتأخر', c: 'c' }, { t: 'آخر تسجيل', c: 'x' }], lates.map(c => ({ cells: [h`<b>${c.name}</b>`, name('kgs', c.kg), [c.teacher1, c.teacher2].filter(Boolean).map(t => short(name('staff', t))).join('، '), h`<b>${c.late}</b>`, dDay(c.last) || 'لا يوجد'] })), {}), 'long')}` };
  };

  /* من يرى ماذا: حسب جدول الصلاحيات */
  const LIST = () => { const m = S.d.me, res = may('visit.compare') && (m.gm || m.head), wide = (S.d.can['visit.view'] || []).includes('all') && S.d.kgs.length > 1; return [
    res && wide && ['network', 'مقارنة الروضات', 'ترتيب الروضات في النتائج والزيارات والأنشطة', network, 'r', 'home'],
    res && ['kg', wide ? 'ملخص روضة' : 'ملخص الروضة', 'مربياتها وأقسامها ونقاط قوتها', kg, 'rk', 'manage'],
    m.sup && ['mine', 'حصيلة زياراتي', 'من زرت ومن بقي، والنتائج حسب المحور', mine, 'r', 'visits'],
    (res || m.sup) && ['teacher', 'ملخص مربية', 'تطور نتيجتها من جولة إلى أخرى', teacher, 't', 'eye'],
    res && ['sups', 'حصيلة المشرفات', 'نشاط كل مشرفة والفروق بينهن', sups, 'r', 'results'],
    may('lesson.view') && ['progress', 'سيرورة الأنشطة', 'ما أُنجز وما تأخر في كل قسم', progress, wide ? 'k' : '', 'lessons'],
  ].filter(Boolean); };
  const canReports = () => !!S.d && LIST().length > 0 && !(S.d.me.teacher && !S.d.me.gm && !S.d.me.head && !S.d.me.sup);

  async function pageReports(id, arg) {
    const l = LIST(), x = l.find(y => y[0] === id);
    if (!x) return h`${page('التقارير', 'تُعرض هنا وتُطبع على ورق A4 أو تُحفظ PDF')}<div class="body"><div class="reps">${l.map(y => h`<a class="rcard" href="#/reports/${y[0]}"><i>${ico(y[5])}</i><span class="grow"><b>${y[1]}</b><small>${y[2]}</small></span></a>`)}${may('visit.compare') && h`<a class="rcard" href="#/results"><i>${ico('results')}</i><span class="grow"><b>نتائج الجولة</b><small>كل مربية مع نقاط مشرفاتها، وطباعة تقريرها</small></span></a>`}${mayBlank() && h`<button class="rcard" data-a="blank"><i>${ico('print')}</i><span class="grow"><b>نموذج زيارة فارغ</b><small>بنود التقييم على ورقة واحدة، للكتابة باليد</small></span></button>`}</div>
    <p class="muted">تقرير الزيارة الواحدة يُطبع من صفحة الزيارة نفسها.</p></div>`;
    await load(); const f = S.view.rep ||= {}, used = S.d.rounds.filter(r => R.visits.some(v => v.round === r.code) || R.hidden.some(v => v.round === r.code));
    const r = x[4].includes('r') ? (f.r === '' ? '' : S.d.rounds.some(q => q.code === f.r) ? f.r : used.at(-1)?.code || '') : '';
    let k = arg || ''; const kgs = S.d.kgs.filter(q => q.active && (S.d.me.gm || (S.d.can['visit.view'] || []).includes('all') || q.code === S.d.me.kg)), tl = x[4] === 't' ? teachers().filter(t => t.code !== S.d.me.code && (R.visits.some(v => v.teacher === t.code) || may('visit.view', t.kg) && (S.d.me.gm || S.d.me.head))) : [];
    if (x[4] === 'rk' && !kgs.some(q => q.code === k)) k = kgs[0]?.code; if (x[4] === 't' && !tl.some(t => t.code === k)) k = tl[0]?.code;
    const back = crumbs('#/reports', 'التقارير'); if ((x[4] === 'rk' || x[4] === 't') && !k) return h`${page(x[1], '', { back })}<div class="body">${empty('لا توجد بيانات بعد', 'يظهر التقرير بعد إغلاق أول زيارة.')}</div>`;
    const doc = S.rep = x[3](r, k), tools = h`<div class="tools">${x[4].includes('r') && h`<select data-c="repR" aria-label="${D('round')}">${opts([['', 'كل الموسم'], ...S.d.rounds.map(q => [q.code, q.name])], r)}</select>`}${((x[4] === 'rk' && kgs.length > 1) || x[4] === 'k') && h`<select data-c="repK" aria-label="${D('kg')}">${opts([...(x[4] === 'k' ? [['', 'كل الروضات']] : []), ...kgs.map(q => [q.code, q.name])], k)}</select>`}${x[4] === 't' && h`<select data-c="repK" aria-label="${L('teacher')}">${opts(tl.map(t => [t.code, t.name]), k)}</select>`}<button class="btn" data-a="repPrint">${ico('print')}طباعة أو PDF</button></div>`;
    return h`${page(doc.title, doc.meta, { back })}<div class="body">${tools}<div class="rep">${doc.html}</div></div>`;
  }
  return { pageReports, canReports };
}
