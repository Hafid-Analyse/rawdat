const API = 'https://jdnjpedbsanzgeabtndu.supabase.co/rest/v1/rpc/';
const KEY = 'sb_publishable_tWAY_9j3LGaDR16W6u6YPQ_w479gPT4';

/* ---------- أدوات ---------- */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const out = v => v == null || v === false || v === true ? '' : Array.isArray(v) ? v.map(out).join('') : typeof v === 'object' && 'html' in v ? v.html : esc(v);
const h = (s, ...v) => ({ html: s.reduce((o, x, i) => o + x + (i < v.length ? out(v[i]) : ''), '') });
const store = {
  get(k, d = null) { try { return JSON.parse(localStorage.getItem('rawdat:' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('rawdat:' + k, JSON.stringify(v)); } catch { } },
  del(k) { try { localStorage.removeItem('rawdat:' + k); } catch { } },
  clear(p = '') { try { Object.keys(localStorage).filter(k => k.startsWith('rawdat:' + p)).forEach(k => localStorage.removeItem(k)); } catch { } }
};
const fold = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/\s+/g, ' ').trim();
const fmt = (o) => new Intl.DateTimeFormat('ar-DZ-u-nu-latn', o);
const dDay = d => d ? fmt({ day: 'numeric', month: 'long' }).format(new Date(String(d).length === 10 ? d + 'T12:00' : d)) : '';
const dFull = d => d ? fmt({ day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(String(d).length === 10 ? d + 'T12:00' : d)) : '';
const MONTHS = [9, 10, 11, 12, 1, 2, 3, 4, 5, 6, 7, 8], monthName = m => fmt({ month: 'long' }).format(new Date(2027, m - 1, 10));
const pct = n => n == null ? '' : (Math.round(n * 10) / 10) + '%';
const initials = n => n.split(' ').slice(0, 2).map(x => x[0]).join('\u200C ');
const short = n => n.replace(/ بنت .*$/, '');
const uuid = () => crypto.randomUUID ? crypto.randomUUID() : '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16));
const I = {
  home: '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>', visits: '<path d="M6 4h12v16H6zM9 9h6M9 13h6M9 17h3"/>', results: '<path d="M3 7h18M3 17h18"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/>',
  lessons: '<path d="M4 5v15M20 5v15M4 8h16M4 15h16"/><circle cx="9" cy="8" r="2"/><circle cx="13" cy="8" r="2"/><circle cx="15" cy="15" r="2"/>', manage: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-4 2.5-6 6-6s6 2 6 6M17 8h4M19 6v4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', back: '<path d="m9 5 7 7-7 7"/>', go: '<path d="m15 5-7 7 7 7"/>', print: '<path d="M7 9V4h10v5M7 17H4v-8h16v8h-3M7 14h10v6H7z"/>', check: '<path d="m5 13 4 4L19 7"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', search: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>', alert: '<path d="M12 4 3 20h18zM12 10v4M12 17v.5"/>', lock: '<path d="M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3"/>', eye: '<path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.5"/>', edit: '<path d="M5 19h3L19 8l-3-3L5 16zM13 8l3 3"/>'
};
const ico = n => ({ html: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>` });

/* ---------- الحالة ---------- */
const S = { token: store.get('token'), d: store.get('data'), offline: false, view: {} };
const L = (k, many) => (S.d?.labels?.[k] || ['', ''])[many ? 1 : 0] || k;
const D = (k, many) => { const w = L(k, many); return /^ال/.test(w) ? w : 'ال' + w; }; // بأل التعريف
const T = (k, v = {}) => { let t = S.d?.texts?.[k] || MSG[k] || 'لم يتم ذلك. أعد المحاولة.'; Object.entries(v || {}).forEach(([a, b]) => t = t.replaceAll('{' + a + '}', b)); return t; };
const MSG = {
  'login.wrong': 'الرمز غير صحيح.', 'login.locked': 'محاولات خاطئة كثيرة. انتظري 15 دقيقة ثم أعيدي المحاولة.', 'code.short': 'الرمز الجديد 6 أرقام على الأقل.', 'code.weak': 'هذا الرمز سهل التخمين. اختاري أرقامًا غير متتالية وغير متكررة.',
  'denied': 'لا تسمح صلاحيتك بهذا.', 'visit.is_closed': 'الزيارة مغلقة. أعيدي فتحها لتعديلها.', 'visit.hidden': 'تظهر نتيجة زميلتك بعد إغلاق زيارتك لهذه المربية في الجولة نفسها.', 'visit.class': 'هذا القسم ليس من أقسام المربية.', 'visit.not_empty': 'في الزيارة علامات، فلا يمكن حذفها.',
  'date.future': 'لا يمكن اختيار تاريخ لم يأتِ بعد.', 'date.season': 'التاريخ قبل بداية الموسم.', 'bad.input': 'بقيت خانة ناقصة أو غير صحيحة.', 'bad.mark': 'العلامة خارج السلم.', 'class.teacher': 'اختر مربية من الروضة نفسها، ولا تكرر المربية.', 'staff.last_gm': 'يجب أن يبقى مدير عام واحد على الأقل.', 'offline': 'لا يوجد اتصال.'
};
const by = (list, c) => (S.d?.[list] || []).find(x => x.code === c) || {};
const name = (list, c) => by(list, c).name || c || '';
const may = (k, kg) => { const v = S.d.can[k] || [], me = S.d.me; return v.includes('all') || (v.includes('kg') && me.kg && (kg === undefined || kg === me.kg)) || (kg === undefined && v.length > 0); };
const gradeOf = s => [...(S.d.grades || [])].reverse().find(g => s >= g.from_pct) || {};
const onlyTeacher = () => { const m = S.d.me; return m.teacher && !m.gm && !m.head && !m.sup; };

/* ---------- الاتصال ---------- */
class Fail extends Error { constructor(k, d) { super(k); this.key = k; this.info = d; } }
async function rpc(fn, a = {}) {
  let r; try { r = await fetch(API + fn, { method: 'POST', headers: { apikey: KEY, 'content-type': 'application/json' }, body: JSON.stringify(a), signal: AbortSignal.timeout?.(20000) }); }
  catch { setNet(true); throw new Fail('net'); }
  if (r.status >= 500 || r.status === 429) { setNet(true); throw new Fail('net'); }
  setNet(false);
  const t = await r.text(); let j = null; try { j = t ? JSON.parse(t) : null; } catch { }
  if (r.ok) return j;
  let i = null; try { i = JSON.parse(j?.details); } catch { }
  throw new Fail(j?.message || 'bad', i);
}
async function call(fn, a = {}) {
  try { return await rpc(fn, { p_token: S.token, ...a }); }
  catch (e) { if (e.key === 'auth.required') { signOut(true); } if (e.key === 'auth.change_code') screenNewCode(); throw e; }
}
// نسخة محفوظة تظهر فورًا، ثم تُحدَّث إن تغيّرت
async function get(fn, a = {}) {
  const k = 'c:' + fn + ':' + JSON.stringify(a), old = store.get(k), at = location.hash, tk = S.token;
  const fresh = call(fn, a).then(v => { if (S.token === tk) store.set(k, v); return v; });
  if (old === null) return fresh;
  fresh.then(v => { if (JSON.stringify(v) !== JSON.stringify(old) && location.hash === at && $('#sheet').hidden && !S.busyView) route(true); }).catch(() => { });
  return old;
}
const forget = (...f) => f.forEach(x => store.clear('c:' + x));
function setNet(off) { if (S.offline !== off) { S.offline = off; badge(); if (!off) flush(); } }

/* طابور ما كُتب دون إنترنت */
let Q = store.get('queue', []), sending = false;
function push(fn, a) {
  const l = Q[Q.length - 1];
  if (fn === 'visit_save' && l && l.fn === fn && l.a.p_id === a.p_id && !(sending && Q.length === 1)) { if (a.p_marks) l.a.p_marks = { ...l.a.p_marks, ...a.p_marks };['p_sessions', 'p_round', 'p_class'].forEach(k => { if (a[k] !== undefined) l.a[k] = a[k]; }); }
  else Q.push({ fn, a });
  store.set('queue', Q); badge(); clearTimeout(push.t); push.t = setTimeout(flush, 500);
}
async function flush() {
  if (sending || !Q.length || !S.token) return; sending = true; badge();
  while (Q.length) {
    const o = Q[0];
    try { await call(o.fn, o.a); } catch (e) {
      if (e.key === 'net' || e.key === 'auth.required' || e.key === 'auth.change_code') break;
      toast(T(e.key, e.info), true); store.del('draft:' + o.a.p_id); forget('class_lessons', 'visit');
      if (o.fn === 'visit_open') Q = Q.filter((x, i) => i === 0 || x.a.p_id !== o.a.p_id);
      S.reload = true;
    }
    Q.shift(); store.set('queue', Q);
  }
  sending = false; badge(); if (S.reload) { S.reload = false; route(true); }
}
addEventListener('online', () => setNet(false)); addEventListener('offline', () => setNet(true)); setInterval(() => { if (Q.length) flush(); }, 15000);
async function settled() { for (let i = 0; i < 60 && (Q.length || sending); i++) { flush(); await new Promise(r => setTimeout(r, 150)); if (S.offline) break; } if (Q.length) throw new Fail('offline'); }
function badge() {
  const b = $('#net'); if (!b) return;
  b.className = 'net ' + (S.offline ? 'off' : Q.length ? 'wait' : 'ok');
  b.textContent = S.offline ? (Q.length ? 'دون اتصال، وما كتبته محفوظ' : 'دون اتصال') : Q.length ? 'جارٍ الحفظ' : 'محفوظ';
}

/* ---------- عناصر مشتركة ---------- */
let tt; function toast(m, bad) { const t = $('#toast'); t.textContent = m; t.className = 'on' + (bad ? ' bad' : ''); clearTimeout(tt); tt = setTimeout(() => t.className = '', bad ? 5000 : 2800); }
function sheet(title, body) {
  const s = $('#sheet'); S.focus = document.activeElement;
  s.innerHTML = out(h`<div class="veil" data-a="closeSheet"></div><section class="panel" role="dialog" aria-modal="true" aria-label="${title}"><header><h2>${title}</h2><button class="round-btn" data-a="closeSheet" aria-label="إغلاق">${ico('x')}</button></header><div class="panel-body">${body}</div></section>`);
  s.hidden = false; document.body.classList.add('locked'); requestAnimationFrame(() => s.classList.add('on')); $('.panel', s).tabIndex = -1; $('.panel', s).focus({ preventScroll: true });
}
function closeSheet() { const s = $('#sheet'); if (s.hidden) return; s.classList.remove('on'); s.hidden = true; s.innerHTML = ''; document.body.classList.remove('locked'); S.focus?.isConnected && S.focus.focus({ preventScroll: true }); }
const empty = (t, sub, btn) => h`<div class="empty"><div class="empty-wire"><i></i><i></i><i></i></div><p><b>${t}</b></p>${sub && h`<p>${sub}</p>`}${btn}</div>`;
const chips = (a, list, cur, label) => h`<div class="chips" role="group" aria-label="${label}">${list.map(([v, t]) => h`<button data-a="${a}" data-v="${v}" aria-pressed="${String(String(v) === String(cur ?? ''))}">${t}</button>`)}</div>`;
const opts = (list, cur, ph) => h`${ph !== undefined && h`<option value="">${ph}</option>`}${list.map(([v, t]) => ({ html: `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(t)}</option>` }))}`;
const gradeTag = s => s == null ? '' : h`<span class="grade" style="--g:${gradeOf(s).color}">${gradeOf(s).name}</span>`;

/* المعداد: كل سلك نشاط أو قسم أو روضة، وكل حبة درس */
const last = {};
function abacus(id, wires, o = {}) {
  const key = w => id + ':' + w.key;
  return h`<div class="abacus ${o.tight && 'tight'}"><div class="rail top"></div><div class="wires">${wires.map(w => {
    const n = o.scale ? 20 : Math.min(w.total, 24), f = w.total ? n / w.total : 0, done = w.done === w.total ? n : Math.min(n, Math.floor(w.done * f) + (w.done && !Math.floor(w.done * f) ? 1 : 0)), late = Math.min(n - done, Math.ceil(w.late * f)), was = last[key(w)] ?? 0;
    last[key(w)] = done;
    const tag = w.act ? 'button' : 'div';
    return { html: `<${tag} class="wire${w.on === false ? ' dim' : ''}" ${w.act ? `data-a="${w.act}" data-v="${esc(w.key)}"` : ''} style="--c:${esc(w.color || 'var(--c1)')};--n:${n}" aria-label="${esc(`${w.name}: ${w.done} من ${w.total}${w.late ? `، المتأخر ${w.late}` : ''}`)}"><span class="wire-name">${esc(w.name)}</span><span class="wire-num">${w.late ? `<em>متأخر ${w.late}</em>` : ''}<span class="ltr"><b>${w.done}</b>/${w.total}</span></span><span class="line" data-done="${done}">${Array.from({ length: n }, (_, i) => `<i class="${i < done ? 'd' : i < done + late ? 'l' : ''}" style="--i:${i}" data-was="${i < was ? 1 : 0}"></i>`).join('')}</span></${tag}>` };
  })}</div><div class="rail"></div></div>`;
}
function play(root = document) {
  $$('.months,.chips', root).forEach(m => { const on = $('[aria-pressed=true]', m); if (on) m.scrollLeft += on.getBoundingClientRect().left - m.getBoundingClientRect().left - (m.clientWidth - on.offsetWidth) / 2; }); // تنزلق الحبات من موضعها السابق إلى الجديد
  $$('.line', root).forEach(l => { const d = +l.dataset.done; $$('i', l).forEach((b, i) => b.classList.toggle('in', b.dataset.was === '1')); requestAnimationFrame(() => requestAnimationFrame(() => $$('i', l).forEach((b, i) => b.classList.toggle('in', i < d)))); });
}
/* سلك النقطة: الحدود من ورقة التقديرات، وحبة لكل مشرفة */
function gauge(beads, avg) {
  const g = S.d.grades;
  return h`<div class="gauge" role="img" aria-label="${beads.map(b => `${b.name}: ${pct(b.v)}`).join('، ')}"><div class="zones">${g.map((x, i) => ({ html: `<i style="flex:${(g[i + 1]?.from_pct ?? 100) - x.from_pct};--g:${esc(x.color)}"></i>` }))}</div>${beads.map(b => ({ html: `<span class="gb" style="--p:${b.v};--g:${esc(gradeOf(b.v).color)}">${b.tag ? `<b>${esc(b.tag)}</b>` : ''}</span>` }))}${avg != null && beads.length > 1 && ({ html: `<span class="ga" style="--p:${avg}"></span>` })}</div>`;
}

/* ---------- الدخول ---------- */
function paint(s) { const r = document.documentElement.style; if (/^#[0-9a-f]{6}$/i.test(s?.color1 || '')) { r.setProperty('--c1', s.color1); $('meta[name=theme-color]').content = s.color1; } if (/^#[0-9a-f]{6}$/i.test(s?.color2 || '')) r.setProperty('--c2', s.color2); if (s?.app_name) document.title = s.app_name; }
async function screenLogin() {
  let g = store.get('people'); const draw = () => {
    paint(g); const who = store.get('who');
    $('#app').innerHTML = out(h`<main class="login"><div class="login-art">${abacusArt()}</div><div class="login-box"><h1>${g.org_name || 'روضات المنار'}</h1><p class="sub">${g.app_name || ''}</p><div id="step"></div></div></main>`);
    const p = g.people.find(x => x.code === who); p ? stepCode(g, p) : stepName(g);
  };
  if (g) draw();
  try { const n = await rpc('login_list'); const same = JSON.stringify(n) === JSON.stringify(g); g = n; store.set('people', n); if (!same) draw(); }
  catch { if (!g) $('#app').innerHTML = out(h`<main class="login"><div class="login-box">${empty('لا يوجد اتصال', 'تحقق من الإنترنت ثم أعد المحاولة.', h`<button class="btn" data-a="again">إعادة المحاولة</button>`)}</div></main>`); }
}
function abacusArt() { const c = ['#0F766E', '#2563EB', '#7C3AED', '#DB2777', '#16A34A', '#F59E0B'], k = [5, 2, 7, 3, 6, 4]; return { html: `<div class="art" aria-hidden="true"><div class="rail top"></div>${c.map((x, w) => `<div class="art-wire" style="--c:${x}">${Array.from({ length: 9 }, (_, i) => `<i style="--i:${i};--w:${w}" class="${i < k[w] ? 'd' : ''}"></i>`).join('')}</div>`).join('')}<div class="rail"></div></div>` }; }
function stepName(g, kg = '', q = '') {
  S.login = { g, kg };
  $('#step').innerHTML = out(h`<label class="field"><span>اكتب اسمك</span><div class="search">${ico('search')}<input id="q" type="search" autocomplete="off" value="${q}" placeholder="اللقب أو الاسم"></div></label>
  ${g.people.some(p => p.kg) && chips('loginKg', [['', 'الكل'], ...g.kgs.map(k => [k.code, k.name])], kg, 'الروضة')}<div class="names" id="names"></div>`);
  const list = () => { const t = fold($('#q').value), r = g.people.filter(p => (!kg || p.kg === kg) && (!t || t.split(' ').every(w => fold(p.name).includes(w)))); $('#names').innerHTML = out(r.length ? r.map(p => h`<button data-a="pick" data-v="${p.code}"><span>${p.name}</span><small>${g.kgs.find(k => k.code === p.kg)?.name}</small></button>`) : h`<p class="muted">لا يوجد اسم مطابق. جرّب اللقب وحده.</p>`); };
  $('#q').oninput = list; list();
}
function stepCode(g, p) {
  S.login = { g, p };
  $('#step').innerHTML = out(h`<form id="f-login" autocomplete="on"><div class="picked"><span class="face">${initials(p.name)}</span><b>${p.name}</b><button type="button" class="link" data-a="notMe">تغيير الاسم</button></div>
  <label class="field"><span>رمز الدخول</span><div class="code"><input id="code" type="password" inputmode="numeric" autocomplete="current-password" maxlength="12" required><button type="button" class="round-btn" data-a="peek" aria-label="إظهار الرمز">${ico('eye')}</button></div></label>
  <p class="err" id="err" role="alert"></p><button class="btn big">دخول</button><button type="button" class="link" data-a="forgot">نسيت الرمز</button></form>`);
  if (matchMedia('(pointer:fine)').matches) $('#code').focus();
}
function screenNewCode(nm = '') {
  paint(store.get('people'));
  $('#app').innerHTML = out(h`<main class="login"><div class="login-art">${abacusArt()}</div><div class="login-box"><h1>اختر رمزك الخاص</h1><p class="sub">${nm && h`مرحبًا ${nm}. `}من الآن تدخل بهذا الرمز، ولا يعرفه غيرك.</p><form id="f-new">
  <label class="field"><span>الرمز الجديد (6 أرقام أو أكثر)</span><div class="code"><input id="n1" type="password" inputmode="numeric" autocomplete="new-password" maxlength="12" required><button type="button" class="round-btn" data-a="peek" aria-label="إظهار الرمز">${ico('eye')}</button></div></label>
  <label class="field"><span>أعد كتابته</span><div class="code"><input id="n2" type="password" inputmode="numeric" autocomplete="new-password" maxlength="12" required></div></label><p class="err" id="err" role="alert"></p><button class="btn big">حفظ الرمز</button></form></div></main>`);
}
function signOut(expired) {
  if (!expired && S.token) rpc('logout', { p_token: S.token }).catch(() => { });
  S.token = null; S.d = null; store.del('token'); store.del('data'); store.clear('c:'); if (!expired) { store.clear('draft:'); Q = []; store.del('queue'); }
  closeSheet(); history.replaceState(null, '', '#/'); screenLogin(); if (expired) toast('انتهت جلستك. ادخل من جديد.');
}
async function enter() {
  try { S.d = await call('app_data'); store.set('data', S.d); } catch (e) { if (e.key !== 'net' || !S.d) { if (e.key === 'net') { store.get('people') ? screenLogin() : screenLogin(); toast(T('offline'), true); } return; } }
  const own = S.d.me.code; if (store.get('owner') !== own) { Q = []; store.del('queue'); store.clear('draft:'); store.clear('c:'); store.set('owner', own); }
  shell(); route(); flush();
}

/* ---------- الهيكل والتنقل ---------- */
function tabs() {
  const t = []; if (!onlyTeacher()) t.push(['', 'الرئيسية', 'home']);
  if (S.d.me.sup || may('visit.view')) t.push(['visits', D('visit', 1), 'visits']);
  if (may('visit.compare')) t.push(['results', 'النتائج', 'results']);
  if (may('lesson.view')) t.push(['lessons', D('activity', 1), 'lessons']);
  if (['kg.manage', 'staff.manage', 'teacher.manage', 'class.manage', 'assign.manage', 'code.reset'].some(k => may(k))) t.push(['manage', 'الإدارة', 'manage']);
  return t;
}
function shell() {
  paint(S.d.settings); const m = S.d.me;
  $('#app').innerHTML = out(h`<header class="appbar"><a class="brand" href="#/"><img src="icons/icon.svg" alt="" width="34" height="34"><span>${S.d.settings.org_name}</span></a><span id="net" class="net ok" role="status"></span><a class="face" href="#/me" aria-label="حسابي: ${m.name}">${initials(m.name)}</a></header>
  ${tabs().length > 1 && h`<nav class="tabs" aria-label="صفحات التطبيق">${tabs().map(([r, t, i]) => h`<a href="#/${r}" data-r="${r}">${ico(i)}<span>${t}</span></a>`)}</nav>`}<main id="main" tabindex="-1"></main>`);
  badge();
}
const PAGES = { '': pageHome, visits: pageVisits, visit: pageVisit, results: pageResults, lessons: pageLessons, manage: pageManage, me: pageMe };
let seq = 0;
async function route(soft) {
  if (!S.token || !S.d) return; if (!$('#main')) shell();
  let [p = '', a, b] = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  if (p === '' && onlyTeacher()) p = 'lessons'; if (!(p in PAGES)) p = '';
  if (!soft) { closeSheet(); S.busyView = false; }
  const n = ++seq, main = $('#main'), y = scrollY;
  $$('.tabs a').forEach(x => { const on = x.dataset.r === (p === 'visit' ? 'visits' : p); on ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'); });
  const slow = setTimeout(() => { if (n === seq && !soft) main.innerHTML = '<div class="boot"><i></i><i></i><i></i><i></i></div>'; }, 180);
  try { const r = await PAGES[p](a, b); if (n !== seq || !S.d) return; main.innerHTML = out(r); main.dataset.p = p; play(main); PAGES[p].after?.(); if (soft) scrollTo(0, y); else { scrollTo(0, 0); main.focus({ preventScroll: true }); } }
  catch (e) { if (n !== seq || !S.d) return; if (!e.key) console.error(e); main.innerHTML = out(empty(e.key === 'net' ? 'لا يوجد اتصال' : 'تعذّر فتح الصفحة', e.key === 'net' ? 'هذه الصفحة لم تُفتح من قبل على هذا الجهاز.' : T(e.key, e.info), h`<button class="btn" data-a="again">إعادة المحاولة</button>`)); }
  finally { clearTimeout(slow); }
}
addEventListener('hashchange', () => route());

/* ---------- الرئيسية ---------- */
const roundsOpen = () => S.d.rounds.filter(r => r.active), curRound = () => { // آخر ما اختير، وإلا آخر جولة فيها زيارات، وإلا أول جولة مفتوحة
  const s = store.get('round'), seen = new Set((store.get('c:visits_list:{"p_round":null}') || []).map(v => v.round));
  return S.d.rounds.find(r => r.code === s)?.code || S.d.rounds.filter(r => seen.has(r.code)).at(-1)?.code || roundsOpen()[0]?.code || S.d.rounds[0]?.code;
};
async function pageHome() {
  const vis = await get('visits_list', { p_round: null }), m = S.d.me, r = curRound(), sup = m.sup, wide = may('lesson.view') || may('visit.compare');
  const [prog, res] = await Promise.all([wide ? get('progress') : [], may('visit.compare') && r ? get('round_results', { p_round: r }) : []]);
  const hour = new Date().getHours(), boss = m.gm || m.head;
  const mine = vis.filter(v => v.mine && !v.closed), alerts = res.filter(x => x.alert), late = prog.filter(c => c.late > 0).sort((a, b) => b.late - a.late);
  const teachers = S.d.staff.filter(s => s.teacher && s.active), noKg = teachers.filter(s => !s.kg).length, noClass = teachers.filter(s => s.kg && !S.d.classes.some(c => c.active && (c.teacher1 === s.code || c.teacher2 === s.code))).length;
  const kgs = [...new Set(prog.map(c => c.kg))];
  const wires = kgs.length > 1 ? S.d.kgs.filter(k => kgs.includes(k.code)).map((k, i) => { const c = prog.filter(x => x.kg === k.code), f = n => c.reduce((a, x) => a + x[n], 0); return { key: k.code, name: k.name, done: f('done'), total: f('total'), late: f('late'), color: S.d.activities[i % S.d.activities.length]?.color, act: 'kgLessons' }; })
    : prog.map((c, i) => ({ key: c.class, name: c.name, done: c.done, total: c.total, late: c.late, color: S.d.activities[i % S.d.activities.length]?.color, act: 'classGo' }));
  return h`<h1 class="hello">${hour < 12 ? 'صباح الخير' : 'مساء الخير'}، ${short(m.name)}</h1>
  ${sup && h`${mine.length > 0 && h`<section><h2>زيارات لم تُغلق</h2>${mine.map(visitRow)}</section>`}${supList(vis, r)}`}
  ${boss && h`<section><h2>${L('progress')}</h2>${wires.length ? abacus('home', wires, { scale: true }) : empty('لا توجد أقسام بعد', 'تظهر الأقسام هنا عندما تُضاف مع مربياتها.', may('class.manage') && h`<a class="btn" href="#/manage/classes">إضافة قسم</a>`)}</section>
  ${(alerts.length > 0 || late.length > 0 || noKg > 0 || noClass > 0) && h`<section><h2>يحتاج متابعة</h2><div class="list">
   ${alerts.map(a => h`<a class="row" href="#/results/${r}/${a.teacher}"><span class="mark-ico hot">${ico('alert')}</span><span class="grow">${T('gap.alert', { المربية: short(a.name), المعلمة: short(a.name), فرق: Math.round(a.gap) })}</span>${ico('go')}</a>`)}
   ${late.slice(0, 5).map(c => h`<a class="row" href="#/lessons/${c.class}"><span class="mark-ico">${ico('lessons')}</span><span class="grow"><b>${c.name}</b><small>${name('kgs', c.kg)}. ${T('lesson.late', { عدد: c.late })}</small></span>${ico('go')}</a>`)}
   ${late.length > 5 && h`<a class="row" href="#/lessons"><span class="grow">كل الأقسام المتأخرة: <b>${late.length}</b></span>${ico('go')}</a>`}
   ${noKg > 0 && may('staff.manage') && h`<a class="row" href="#/manage/staff/nokg"><span class="mark-ico">${ico('manage')}</span><span class="grow"><b>${L('teacher', 1)} بلا روضة: ${noKg}</b><small>لا تمكن زيارتهن قبل تحديد الروضة.</small></span>${ico('go')}</a>`}
   ${noClass > 0 && may('class.manage') && h`<a class="row" href="#/manage/classes"><span class="mark-ico">${ico('manage')}</span><span class="grow"><b>${L('teacher', 1)} بلا قسم: ${noClass}</b><small>لا تظهر لهن أنشطتهن قبل إسناد قسم.</small></span>${ico('go')}</a>`}</div></section>`}`}`;
}
function supList(vis, r) {
  const t = S.d.staff.filter(s => s.visitable), mine = vis.filter(v => v.mine && v.round === r), rank = s => { const v = mine.filter(x => x.teacher === s.code); return v.some(x => !x.closed) ? 1 : v.length ? 2 : 0; };
  return h`<section><div class="head"><h2>${L('teacher', 1)}</h2>${roundsOpen().length > 0 && t.length > 0 && h`<button class="btn small" data-a="newVisit">${ico('plus')}زيارة جديدة</button>`}</div>
  ${S.d.rounds.length > 1 && chips('setRound', S.d.rounds.map(x => [x.code, x.name]), r, D('round'))}
  ${t.length ? h`<div class="list">${t.sort((a, b) => rank(a) - rank(b)).map(s => { const v = mine.filter(x => x.teacher === s.code), o = v.find(x => !x.closed), c = v.filter(x => x.closed); return h`<button class="row" data-a="${o ? 'openVisit' : 'newVisit'}" data-v="${o ? o.id : s.code}"><span class="face s${rank(s)}">${initials(s.name)}</span><span class="grow"><b>${s.name}</b><small>${S.d.me.kg !== s.kg && name('kgs', s.kg) + '. '}${o ? 'زيارة مفتوحة' : c.length ? `زيارات مغلقة في هذه الجولة: ${c.length}` : 'لم تُزر في هذه الجولة'}</small></span>${c.length > 0 && h`<b class="num">${pct(c.reduce((a, x) => a + x.score, 0) / c.length)}</b>`}${ico('go')}</button>`; })}</div>` : empty('لا توجد مربيات لزيارتهن بعد', 'يظهرن هنا عندما تُحدَّد روضة كل مربية والروضات التي تزورينها.')}</section>`;
}

/* ---------- الزيارات ---------- */
const visitRow = v => h`<a class="row" href="#/visit/${v.id}"><span class="face ${v.closed ? 's2' : 's1'}">${initials(v.teacher_name)}</span><span class="grow"><b>${v.teacher_name}</b><small>${[!v.mine && 'المشرفة: ' + short(v.sup_name), name('kgs', v.kg), name('rounds', v.round), dDay(v.closed_at || v.opened_at)].filter(Boolean).join('، ')}</small></span>${v.hidden ? h`<span class="lockd" title="${MSG['visit.hidden']}">${ico('lock')}</span>` : v.closed ? h`<span class="score"><b class="num">${pct(v.score)}</b>${gradeTag(v.score)}</span>` : h`<span class="open">مفتوحة</span>`}</a>`;
async function pageVisits() {
  const f = S.view.visits ||= { r: '', kg: '', st: '' }, all = await get('visits_list', { p_round: null }), kgs = [...new Set(all.map(v => v.kg))], rs = [...new Set(all.map(v => v.round))];
  const l = all.filter(v => (!f.r || v.round === f.r) && (!f.kg || v.kg === f.kg) && (!f.st || (f.st === 'o') === !v.closed));
  return h`<div class="head"><h1>${D('visit', 1)}</h1>${S.d.me.sup && roundsOpen().length > 0 && h`<button class="btn" data-a="newVisit">${ico('plus')}زيارة جديدة</button>`}</div>
  ${all.length > 0 && h`<div class="filters">${rs.length > 1 && chips('fRound', [['', 'كل الجولات'], ...S.d.rounds.filter(r => rs.includes(r.code)).map(r => [r.code, r.name])], f.r, D('round'))}${kgs.length > 1 && chips('fKg', [['', 'كل الروضات'], ...kgs.map(k => [k, name('kgs', k)])], f.kg, D('kg'))}${chips('fSt', [['', 'الكل'], ['o', 'المفتوحة'], ['c', 'المغلقة']], f.st, 'الحالة')}</div>`}
  ${l.length ? h`<div class="list">${l.map(visitRow)}</div>` : all.length ? empty('لا توجد زيارات بهذا الاختيار') : empty('لم تبدأ الزيارات بعد', S.d.me.sup ? 'ابدئي بزيارة أول مربية.' : 'تظهر الزيارات هنا عندما تبدأ المشرفات.')}`;
}
function sheetNew(teacher) {
  const rs = roundsOpen(), t = S.d.staff.filter(s => s.visitable); S.nv = { t: teacher || (t.length === 1 ? t[0].code : ''), r: rs.length === 1 ? rs[0].code : '' };
  const draw = () => { const c = S.d.classes.filter(c => c.active && (c.teacher1 === S.nv.t || c.teacher2 === S.nv.t)); if (!c.some(x => x.code === S.nv.c)) S.nv.c = c.length === 1 ? c[0].code : ''; return h`<form id="f-visit"><label class="field"><span>${L('teacher')}</span><select id="nv-t" required>${opts(t.map(s => [s.code, s.name]), S.nv.t, 'اختاري')}</select></label>
  <div class="field"><span>${D('round')}</span>${chips('nvRound', rs.map(r => [r.code, r.name]), S.nv.r, D('round'))}</div>${c.length > 1 && h`<div class="field"><span>${D('class')}</span>${chips('nvClass', c.map(x => [x.code, x.name]), S.nv.c, D('class'))}</div>`}<p class="err" id="err" role="alert"></p><button class="btn big">بدء الزيارة</button></form>`; };
  S.nv.draw = () => { $('.panel-body').innerHTML = out(draw()); $('#nv-t').onchange = e => { S.nv.t = e.target.value; S.nv.draw(); }; }; sheet('زيارة جديدة', ''); S.nv.draw();
}
const draftOf = id => store.get('draft:' + id);
async function pageVisit(id) {
  const pend = Q.some(o => o.a.p_id === id); let v = pend ? draftOf(id) : null;
  if (!v) try { v = await call('visit_get', { p_id: id }); if (v.mine && !v.closed) store.set('draft:' + id, v); else store.set('c:visit:' + id, v); }
  catch (e) { v = e.key === 'net' ? draftOf(id) || store.get('c:visit:' + id) : null; if (!v) throw e; }
  S.v = v; S.busyView = v.mine && !v.closed;
  return v.closed || !v.mine ? visitResult(v) : visitEdit(v);
}
const crumbs = (href, t) => h`<a class="crumb" href="${href}">${ico('back')}${t}</a>`;
const visitHead = v => h`${crumbs('#/visits', D('visit', 1))}<h1>${v.teacher_name}</h1><p class="muted">${[name('kgs', v.kg), v.class && name('classes', v.class), !v.mine && 'المشرفة: ' + v.sup_name, v.code].filter(Boolean).join('، ')}</p>`;
const groupAxes = m => { const g = []; m.forEach(x => { let a = g.find(y => y.n === x.axis); if (!a) g.push(a = { n: x.axis, l: [] }); a.l.push(x); }); return g; };
function visitEdit(v) {
  const rs = S.d.rounds.filter(r => r.active || r.code === v.round), scale = Array.from({ length: v.max - v.min + 1 }, (_, i) => v.min + i), cs = S.d.classes.filter(c => c.active && (c.teacher1 === v.teacher || c.teacher2 === v.teacher));
  return h`<div class="visit">${visitHead(v)}<section class="plain"><h2>${D('round')}</h2>${chips('vRound', rs.map(r => [r.code, r.name]), v.round, D('round'))}${cs.length > 1 && h`<h2>${D('class')}</h2>${chips('vClass', cs.map(c => [c.code, c.name]), v.class, D('class'))}`}</section>
  <section><div class="head"><h2>${D('session', 1)}</h2><button class="btn small ghost" data-a="sess">${ico('plus')}إضافة حصة</button></div><div id="sess">${sessRows(v, true)}</div></section>
  ${groupAxes(v.marks).map(a => h`<section class="axis"><div class="head"><h2>${a.n}</h2><span class="muted" data-axis="${a.n}">${a.l.filter(x => x.mark != null).length}/${a.l.length}</span></div>${a.l.map(x => h`<div class="item" id="i-${x.item}"><p id="t-${x.item}">${x.text}${x.weight === 3 && h` <span class="key-item">أساسي</span>`}</p><div class="marks" role="radiogroup" aria-labelledby="t-${x.item}">${scale.map(n => h`<button role="radio" aria-checked="${String(x.mark === n)}" class="${x.mark != null && n <= x.mark ? 'f' : ''}" data-a="mark" data-i="${x.item}" data-v="${n}" style="--s:${(n - v.min) / (v.max - v.min) * 100}">${n}</button>`)}</div></div>`)}</section>`)}
  ${v.marks.every(x => x.mark == null) && !v.log?.length && h`<button class="link danger" data-a="cancelVisit">حذف هذه الزيارة</button>`}
  <div class="dock"><div class="dock-beads" aria-hidden="true">${v.marks.map(x => h`<i data-b="${x.item}" class="${x.mark != null && 'f'}"></i>`)}</div><span id="left"></span><button class="btn" data-a="closeVisit">إغلاق الزيارة</button></div></div>`;
}
const sessRows = (v, ed) => v.sessions.length ? h`<div class="list">${v.sessions.map((s, i) => h`<${{ html: ed ? `button data-a="sess" data-v="${i}"` : 'div' }} class="row"><span class="day"><b>${new Date(s.date + 'T12:00').getDate()}</b>${fmt({ month: 'short' }).format(new Date(s.date + 'T12:00'))}</span><span class="grow"><b>${s.activity ? name('activities', s.activity) : L('session') + ' ' + (i + 1)}</b><small>${[s.from && `${s.from.slice(0, 5)}${s.to ? ' إلى ' + s.to.slice(0, 5) : ''}`, s.title].filter(Boolean).join('، ')}</small></span>${ed && ico('edit')}</${{ html: ed ? 'button' : 'div' }}>`)}</div>` : h`<p class="muted pad">${ed ? 'أضيفي حصة واحدة على الأقل قبل إغلاق الزيارة.' : ''}</p>`;
pageVisit.after = () => { if (S.v && S.v.mine && !S.v.closed) left(); };
function left() { const v = S.v, n = v.marks.filter(x => x.mark == null).length; $('#left').textContent = n ? `بقي ${n}` : v.sessions.length ? 'اكتمل التنقيط' : 'بقيت الحصة'; }
function saveVisit(part) { store.set('draft:' + S.v.id, S.v); push('visit_save', { p_id: S.v.id, ...part }); }
async function sheetSess(i) {
  const v = S.v, s = i != null ? v.sessions[i] : { date: isoToday() }; let les = [];
  if (v.class) les = (await get('class_lessons', { p_class: v.class }).catch(() => ({ lessons: [] }))).lessons;
  const l = a => opts(les.filter(x => x.activity === a).map(x => [x.code, x.title]), s.lesson, 'غير محدد');
  sheet(i != null ? 'تعديل الحصة' : 'حصة جديدة', h`<form id="f-sess" data-i="${i ?? ''}"><label class="field"><span>التاريخ</span><input type="date" id="s-d" required max="${isoToday()}" value="${s.date}"></label><div class="two"><label class="field"><span>من</span><input type="time" id="s-f" value="${s.from?.slice(0, 5)}"></label><label class="field"><span>إلى</span><input type="time" id="s-t" value="${s.to?.slice(0, 5)}"></label></div>
  <label class="field"><span>${D('activity')}</span><select id="s-a">${opts(S.d.activities.map(a => [a.code, a.name]), s.activity, 'غير محدد')}</select></label>${les.length > 0 && h`<label class="field"><span>الدرس</span><select id="s-l">${l(s.activity)}</select></label>`}<p class="err" id="err" role="alert"></p><button class="btn big">حفظ الحصة</button>${i != null && h`<button type="button" class="link danger" data-a="delSess" data-v="${i}">حذف الحصة</button>`}</form>`);
  $('#s-a').onchange = e => { if ($('#s-l')) $('#s-l').innerHTML = out(l(e.target.value)); };
}
const isoToday = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Algiers' }).format(new Date());
const axisScore = (l, v) => { const w = l.reduce((a, x) => a + x.weight * (v.max - v.min), 0); return w ? l.reduce((a, x) => a + (x.mark - v.min) * x.weight, 0) / w * 100 : 0; };
function visitResult(v) {
  if (!v.marks) return h`${visitHead(v)}${empty('الزيارة ما زالت مفتوحة', 'تظهر النتيجة بعد أن تغلقها المشرفة.')}`;
  const re = (v.log || []).filter(x => x.action !== 'open' && x.action !== 'close'), act = { mark: x => `${v.marks.find(m => m.item === x.item)?.text}: من ${x.old} إلى ${x.new ?? 'فارغ'}`, reopen: () => 'أعاد فتح الزيارة', round: x => `غيّر الجولة من ${name('rounds', x.old)} إلى ${name('rounds', x.new)}` };
  return h`${visitHead(v)}<section class="result"><div class="big-score"><b style="--g:${gradeOf(v.score).color}">${pct(v.score)}</b>${gradeTag(v.score)}</div>${gauge([{ v: v.score, name: v.sup_name }])}<p class="muted">${name('rounds', v.round)}، أُغلقت في ${dFull(v.closed_at)}</p>
  <div class="acts">${v.can_print && h`<button class="btn" data-a="printVisit">${ico('print')}طباعة التقرير</button>`}${v.can_reopen && h`<button class="btn ghost" data-a="reopen">إعادة فتح</button>`}</div></section>
  ${groupAxes(v.marks).map(a => h`<section class="axis"><div class="head"><h2>${a.n}</h2><b class="num">${pct(axisScore(a.l, v))}</b></div>${a.l.map(x => h`<div class="item ro"><p>${x.text}</p><span class="pips" role="img" aria-label="${x.mark} من ${v.max}" style="--s:${(x.mark - v.min) / (v.max - v.min) * 100}">${Array.from({ length: v.max - v.min + 1 }, (_, i) => h`<i class="${v.min + i <= x.mark && 'f'}"></i>`)}<b>${x.mark}</b></span></div>`)}</section>`)}
  <section><h2>${D('session', 1)}</h2>${sessRows(v)}</section>${re.length > 0 && h`<section><h2>التعديلات</h2><ul class="log">${re.map(x => h`<li><b>${short(x.by)}</b> ${act[x.action]?.(x) || x.action}<small>${dFull(x.at)}</small></li>`)}</ul></section>`}`;
}

/* ---------- نتائج الجولة ---------- */
async function pageResults(r, t) {
  r ||= curRound(); if (!r) return h`<h1>النتائج</h1>${empty('لا توجد جولات', 'تُضاف الجولات من ورقة «الجولات» في ملف الإعدادات.')}`;
  const all = await get('round_results', { p_round: r }); if (t) return resultOne(r, all.find(x => x.teacher === t));
  const f = S.view.rkg || '', kgs = [...new Set(all.map(x => x.kg))], l = all.filter(x => !f || x.kg === f).sort((a, b) => (b.avg ?? -1) - (a.avg ?? -1)), seen = l.filter(x => !x.hidden);
  return h`<h1>نتائج ${name('rounds', r)}</h1><div class="filters">${S.d.rounds.length > 1 && chips('rRound', S.d.rounds.map(x => [x.code, x.name]), r, D('round'))}${kgs.length > 1 && chips('rKg', [['', 'كل الروضات'], ...kgs.map(k => [k, name('kgs', k)])], f, D('kg'))}</div>
  ${l.length ? h`${seen.length > 1 && h`<p class="lead">${L('teacher', 1)}: <b>${l.length}</b>، ومتوسطهن <b>${pct(seen.reduce((a, x) => a + x.avg, 0) / seen.length)}</b></p>`}<div class="list">${l.map(x => h`<a class="row tall" href="#/results/${r}/${x.teacher}"><span class="grow"><span class="head"><b>${x.name}</b>${x.hidden ? h`<span class="lockd">${ico('lock')}</span>` : h`<span class="score"><b class="num">${pct(x.avg)}</b>${gradeTag(x.avg)}</span>`}</span><small>${name('kgs', x.kg)}، ${x.sups.map(s => short(s.name)).join(' و')}</small>${x.hidden ? h`<small>${MSG['visit.hidden']}</small>` : gauge(x.sups.map(s => ({ v: s.avg, name: s.name, tag: s.name[0] })), x.avg)}${x.alert && h`<small class="hot-t">${ico('alert')}الفرق بين المشرفات ${Math.round(x.gap)} نقطة</small>`}</span></a>`)}</div>` : empty('لا توجد زيارات مغلقة في هذه الجولة', 'تظهر النتيجة والمقارنة بعد إغلاق أول زيارة.')}`;
}
async function resultOne(r, x) {
  const head = crumbs('#/results/' + r, 'النتائج'); if (!x) return h`${head}${empty('لا توجد نتيجة لهذه المربية في هذه الجولة')}`;
  if (x.hidden) return h`${head}<h1>${x.name}</h1>${empty('النتيجة مخفية الآن', MSG['visit.hidden'])}`;
  const vis = (await get('visits_list', { p_round: null })).filter(v => v.teacher === x.teacher && v.round === r && v.closed);
  const full = await Promise.all(vis.map(v => get('visit_get', { p_id: v.id }))); S.res = { r, x, full };
  const by = x.sups.map(s => ({ ...s, v: full.filter(v => v.sup === s.sup) })), m = (s, i) => { const a = s.v.map(v => v.marks.find(k => k.item === i)?.mark).filter(n => n != null); return a.length ? a.reduce((p, n) => p + n, 0) / a.length : null; }, base = allItems(full);
  return h`${head}<h1>${x.name}</h1><p class="muted">${name('kgs', x.kg)}، ${name('rounds', r)}</p><section class="result"><div class="big-score"><b style="--g:${gradeOf(x.avg).color}">${pct(x.avg)}</b>${gradeTag(x.avg)}</div>${gauge(x.sups.map(s => ({ v: s.avg, name: s.name, tag: s.name[0] })), x.avg)}
  ${x.alert && h`<p class="hot-t">${ico('alert')}${T('gap.alert', { المربية: short(x.name), المعلمة: short(x.name), فرق: Math.round(x.gap) })}</p>`}
  <div class="list flat">${x.sups.map(s => h`<div class="row"><span class="face s2">${s.name[0]}</span><span class="grow"><b>${s.name}</b><small>زيارات مغلقة: ${s.visits}</small></span><b class="num">${pct(s.avg)}</b></div>`)}</div><div class="acts">${vis.some(v => v.can_print) && h`<button class="btn" data-a="sheetPrint">${ico('print')}طباعة التقرير</button>`}</div></section>
  ${groupAxes(base).map(a => h`<section class="axis"><h2>${a.n}</h2><table class="cmp"><thead><tr><th>${D('item')}</th>${by.map(s => h`<th title="${s.name}">${short(s.name)}</th>`)}</tr></thead><tbody>${a.l.map(i => { const c = by.map(s => m(s, i.item)), ok = c.filter(n => n != null), far = ok.length > 1 && Math.max(...ok) - Math.min(...ok) >= 2; return h`<tr class="${far && 'far'}"><td>${i.text}</td>${c.map(n => h`<td><b>${n == null ? '' : Math.round(n * 10) / 10}</b></td>`)}</tr>`; })}</tbody></table></section>`)}
  <section><h2>${D('visit', 1)}</h2><div class="list">${vis.map(visitRow)}</div></section>`;
}
const allItems = full => { const s = new Map(); full.forEach(v => v.marks.forEach(m => s.has(m.item) || s.set(m.item, m))); return [...s.values()]; };

/* ---------- الأنشطة ---------- */
async function pageLessons(c) {
  const prog = await get('progress'), me = S.d.me;
  if (!c && prog.length === 1) c = prog[0].class;
  if (!c) {
    const f = S.view.lkg || '', kgs = [...new Set(prog.map(x => x.kg))], l = prog.filter(x => !f || x.kg === f);
    return h`<h1>${L('progress')}</h1>${kgs.length > 1 && chips('lKg', [['', 'كل الروضات'], ...kgs.map(k => [k, name('kgs', k)])], f, D('kg'))}
    ${l.length ? h`<div class="list">${l.map(x => h`<a class="row" href="#/lessons/${x.class}"><span class="grow"><b>${x.name}</b><small>${[kgs.length > 1 && name('kgs', x.kg), name('levels', x.level), teacherName(x)].filter(Boolean).join('، ')}</small><span class="bar"><i style="width:${x.total ? x.done / x.total * 100 : 0}%"></i></span></span><span class="score"><b class="num ltr">${x.done}/${x.total}</b>${x.late > 0 && h`<span class="late">متأخر ${x.late}</span>`}</span>${ico('go')}</a>`)}</div>` : empty(me.teacher ? 'لم يُسند إليك قسم بعد' : 'لا توجد أقسام بعد', me.teacher ? 'تظهر أنشطتك هنا عندما تُسند إليك المديرة قسمًا.' : 'تظهر السيرورة عندما تُضاف الأقسام مع مربياتها.', may('class.manage') && h`<a class="btn" href="#/manage/classes">إضافة قسم</a>`)}`;
  }
  const d = await get('class_lessons', { p_class: c }), info = prog.find(x => x.class === c) || by('classes', c); Q.filter(o => o.fn === 'lesson_set' && o.a.p_class === c).forEach(o => { const l = d.lessons.find(x => x.code === o.a.p_lesson); if (l) { l.done_on = o.a.p_date; if (l.done_on) l.late = false; } });
  S.cl = { c, d, info }; const ms = MONTHS.filter(m => d.lessons.some(l => l.month === m)), now = new Date().getMonth() + 1; if (S.view.lc !== c) { S.view.lc = c; S.view.act = ''; S.view.month = ms.includes(now) ? now : ms.at(-1); }
  return h`${prog.length > 1 && crumbs('#/lessons', L('progress'))}<h1>${info.name || ''}</h1><p class="muted">${[name('kgs', info.kg || info.kg_code), name('levels', info.level || info.level_code), !onlyTeacher() && teacherName(info)].filter(Boolean).join('، ')}</p><div id="lessons">${lessonsBody()}</div>`;
}
const teacherName = x => [x.teacher1, x.teacher2].filter(Boolean).map(t => short(name('staff', t))).join(' و');
function lessonsBody() {
  const { d, c } = S.cl, w = S.view, acts = S.d.activities.filter(a => d.lessons.some(l => l.activity === a.code)), ms = MONTHS.filter(m => d.lessons.some(l => l.month === m)), l = d.lessons.filter(x => x.month === w.month && (!w.act || x.activity === w.act));
  return h`${abacus('c' + c, acts.map(a => { const x = d.lessons.filter(y => y.activity === a.code); return { key: a.code, name: a.name, color: a.color, total: x.length, done: x.filter(y => y.done_on).length, late: x.filter(y => y.late && !y.done_on).length, act: 'fAct', on: !w.act || w.act === a.code }; }), { tight: true })}
  <div class="months" role="group" aria-label="الشهر">${ms.map(m => { const x = d.lessons.filter(y => y.month === m), n = x.filter(y => y.done_on).length; return h`<button data-a="month" data-v="${m}" aria-pressed="${String(m === w.month)}"><b>${monthName(m)}</b><small class="ltr">${n}/${x.length}</small></button>`; })}</div>
  ${w.act && h`<p class="lead">${name('activities', w.act)} فقط. <button class="link" data-a="fAct" data-v="${w.act}">إظهار الكل</button></p>`}
  ${acts.filter(a => l.some(x => x.activity === a.code)).map(a => h`<section class="act" style="--c:${a.color}"><h2>${a.name}</h2>${l.filter(x => x.activity === a.code).map(x => { const inner = h`<span class="bead ${x.done_on && 'd'}">${x.done_on && ico('check')}</span><span class="grow"><b>${x.title}</b>${x.done_on ? h`<small>أُنجز في ${dDay(x.done_on)}${!d.can_log && x.by ? '، ' + short(x.by) : ''}</small>` : x.late && h`<small class="late">متأخر</small>`}</span>${x.locked && ico('lock')}`; return d.can_log ? h`<button class="lesson" data-a="lesson" data-v="${x.code}">${inner}</button>` : h`<div class="lesson">${inner}</div>`; })}</section>`)}`;
}
function drawLessons() { const b = $('#lessons'); if (b) { b.innerHTML = out(lessonsBody()); play(b); } }
function sheetLesson(code) {
  const x = S.cl.d.lessons.find(l => l.code === code); if (x.locked) return toast(T('lesson.locked', { أيام: S.d.settings.edit_days }), true);
  sheet(x.title, h`<form id="f-lesson" data-v="${code}"><p class="muted">${name('activities', x.activity)}، ${monthName(x.month)}</p><label class="field"><span>تاريخ الإنجاز</span><input type="date" id="l-d" required max="${isoToday()}" min="${S.d.settings.season.slice(0, 4)}-09-01" value="${x.done_on || isoToday()}"></label><button class="btn big">${x.done_on ? 'حفظ التاريخ' : 'تسجيل الإنجاز'}</button>${x.done_on && h`<button type="button" class="link danger" data-a="undoLesson" data-v="${code}">لم يُنجز بعد، ألغِ التسجيل</button>`}</form>`);
}
function setLesson(code, date) {
  const x = S.cl.d.lessons.find(l => l.code === code), was = x.done_on; x.done_on = date; if (date) x.late = false;
  store.set('c:class_lessons:' + JSON.stringify({ p_class: S.cl.c }), S.cl.d); forget('progress'); push('lesson_set', { p_class: S.cl.c, p_lesson: code, p_date: date }); closeSheet(); drawLessons(); toast(date ? (was ? 'حُفظ التاريخ.' : T('lesson.done')) : 'أُلغي التسجيل.');
}

/* ---------- الإدارة ---------- */
const ROLES = [['gm', 'gm'], ['head', 'head'], ['sup', 'sup'], ['teacher', 'teacher']];
async function pageManage(tab, f) {
  const t = [['staff', 'الموظفون', ['staff.manage', 'teacher.manage', 'code.reset']], ['classes', D('class', 1), ['class.manage']], ['scopes', L('sup', 1), ['assign.manage']], ['kgs', D('kg', 1), ['kg.manage']]].filter(x => x[2].some(k => may(k))); tab = t.some(x => x[0] === tab) ? tab : t[0][0]; S.view.tab = tab;
  const body = { staff: mStaff, classes: mClasses, scopes: mScopes, kgs: mKgs }[tab](f);
  return h`<h1>الإدارة</h1><div class="seg" role="group">${t.map(x => h`<a href="#/manage/${x[0]}" aria-current="${x[0] === tab ? 'page' : 'false'}">${x[1]}</a>`)}</div>${body}`;
}
function mStaff(f) {
  const v = S.view.ms ||= { q: '', kg: '' }; if (f === 'nokg') v.kg = '-'; const list = S.d.staff.filter(s => s.code);
  const kgs = [...new Set(list.map(s => s.kg).filter(Boolean))], no = list.some(s => !s.kg && !s.gm);
  pageManage.after = () => { const q = $('#mq'); if (!q) return; const go = () => { v.q = q.value; const t = fold(q.value), l = list.filter(s => (!v.kg || (v.kg === '-' ? !s.kg && !s.gm : s.kg === v.kg)) && (!t || t.split(' ').every(w => fold(s.name).includes(w)))); $('#ml').innerHTML = out(l.length ? l.map(s => h`<button class="row ${!s.active && 'off'}" data-a="staff" data-v="${s.code}"><span class="face ${s.entered ? 's2' : 's0'}">${initials(s.name)}</span><span class="grow"><b>${s.name}</b><small>${[rolesOf(s), s.kg ? name('kgs', s.kg) : !s.gm && 'بلا روضة', !s.active && 'متوقفة', s.entered === false && 'لم تدخل بعد'].filter(Boolean).join('، ')}</small></span>${ico('go')}</button>`) : h`<p class="muted pad">لا يوجد اسم مطابق.</p>`); }; q.oninput = go; go(); };
  return h`<div class="head"><div class="search">${ico('search')}<input id="mq" type="search" placeholder="ابحث بالاسم" aria-label="ابحث بالاسم" value="${v.q}"></div><button class="btn" data-a="staff">${ico('plus')}إضافة</button></div>${(kgs.length > 1 || no) && chips('mKg', [['', 'الكل'], ...(no ? [['-', 'بلا روضة']] : []), ...kgs.sort().map(k => [k, name('kgs', k)])], v.kg, D('kg'))}<div class="list" id="ml"></div>`;
}
const rolesOf = s => ROLES.filter(r => s[r[0]]).map(r => L(r[1])).join(' و');
function sheetStaff(code) {
  const s = code ? by('staff', code) : { active: true, teacher: true, kg: S.d.me.gm ? '' : S.d.me.kg }, big = may('staff.manage', s.kg), can = big || (may('teacher.manage', s.kg || S.d.me.kg) && !(s.gm || s.head || s.sup)), reset = code && may('code.reset', s.kg) && (S.d.me.gm || (!s.gm && (!s.head || s.code === S.d.me.code)));
  const kgs = S.d.kgs.filter(k => k.active && (big || may('teacher.manage', k.code)));
  sheet(code ? s.name : 'إضافة موظف', h`${can ? h`<form id="f-staff" data-v="${code}"><label class="field"><span>اللقب والاسم</span><input id="m-n" required maxlength="80" value="${s.name}"></label><label class="field"><span>${D('kg')}</span><select id="m-k">${opts(kgs.map(k => [k.code, k.name]), s.kg, 'اختر')}</select></label>${big ? h`<fieldset class="field"><legend>الصفات</legend>${ROLES.filter(r => r[0] !== 'gm' || S.d.me.gm).map(r => h`<label class="check"><input type="checkbox" name="role" value="${r[0]}" ${{ html: s[r[0]] ? 'checked' : '' }}><span>${L(r[1])}</span></label>`)}</fieldset>` : h`<input type="hidden" name="only" value="teacher">`}
  <label class="field"><span>سنوات الخبرة (اختياري)</span><input id="m-y" type="number" min="0" max="60" inputmode="numeric" value="${s.years}"></label>${code && h`<label class="check"><input type="checkbox" id="m-a" ${{ html: s.active ? 'checked' : '' }}><span>تعمل الآن</span></label>`}<p class="err" id="err" role="alert"></p><button class="btn big">حفظ</button></form>` : h`<p class="muted">${rolesOf(s)}، ${name('kgs', s.kg)}</p>`}${reset && h`<button class="btn ghost big" data-a="resetCode" data-v="${code}">إعطاء رمز دخول جديد</button>`}`);
}
function showCode(n, c) { sheet('رمز الدخول الأول', h`<p>${n}</p><p class="new-code" dir="ltr">${c}</p><p class="muted">سلّمه يدًا بيد. يعمل لأول دخول فقط، ثم يُختار رمز خاص. ستجده أيضًا في ورقة «الموظفون» بعد المزامنة.</p><button class="btn big" data-a="closeSheet">تم</button>`); }
function mClasses() {
  const l = S.d.classes, g = [...new Set(l.map(c => c.kg_code))];
  return h`<div class="head"><p class="lead">${D('class', 1)}: <b>${l.filter(c => c.active).length}</b>، الأطفال: <b>${l.filter(c => c.active).reduce((a, c) => a + c.boys + c.girls, 0)}</b></p><button class="btn" data-a="class">${ico('plus')}إضافة</button></div>${l.length ? g.map(k => h`<section><h2>${name('kgs', k)}</h2><div class="list">${l.filter(c => c.kg_code === k).map(c => h`<button class="row ${!c.active && 'off'}" data-a="class" data-v="${c.code}"><span class="grow"><b>${c.name}</b><small>${[name('levels', c.level_code), teacherName(c) || 'بلا مربية', `ذكور ${c.boys}، إناث ${c.girls}`, !c.active && 'متوقف'].filter(Boolean).join('، ')}</small></span>${ico('go')}</button>`)}</div></section>`) : empty('لا توجد أقسام بعد', 'أضف كل قسم مع مستواه ومربيته وعدد أطفاله. ويمكنك إضافتها من الشيت أيضًا.')}`;
}
function sheetClass(code) {
  const c = code ? by('classes', code) : { active: true, kg_code: S.d.me.kg || '' }, kgs = S.d.kgs.filter(k => k.active && may('class.manage', k.code)); if (!code && kgs.length === 1) c.kg_code = kgs[0].code;
  const t = (k, cur, ph) => opts(S.d.staff.filter(s => s.teacher && s.kg === k && (s.active || s.code === cur)).map(s => [s.code, s.name]), cur, ph);
  sheet(code ? c.name : 'إضافة قسم', h`<form id="f-class" data-v="${code}"><label class="field"><span>اسم القسم</span><input id="c-n" required maxlength="60" value="${c.name}"></label><label class="field"><span>${D('kg')}</span><select id="c-k" required>${opts(kgs.map(k => [k.code, k.name]), c.kg_code, 'اختر')}</select></label><div class="field"><span>${D('level')}</span><div class="radios">${S.d.levels.map(l => h`<label class="check"><input type="radio" name="lv" required value="${l.code}" ${{ html: c.level_code === l.code ? 'checked' : '' }}><span>${l.name}<small>${l.age}</small></span></label>`)}</div></div>
  <label class="field"><span>${L('teacher')}</span><select id="c-1">${t(c.kg_code, c.teacher1, 'اختر')}</select></label><label class="field"><span>مربية ثانية (إن وجدت)</span><select id="c-2">${t(c.kg_code, c.teacher2, 'لا توجد')}</select></label><div class="two"><label class="field"><span>الذكور</span><input id="c-b" type="number" min="0" max="99" inputmode="numeric" value="${c.boys ?? 0}"></label><label class="field"><span>الإناث</span><input id="c-g" type="number" min="0" max="99" inputmode="numeric" value="${c.girls ?? 0}"></label></div>${code && h`<label class="check"><input type="checkbox" id="c-a" ${{ html: c.active ? 'checked' : '' }}><span>القسم مفتوح</span></label>`}<p class="err" id="err" role="alert"></p><button class="btn big">حفظ</button></form>`);
  $('#c-k').onchange = e => { $('#c-1').innerHTML = out(t(e.target.value, '', 'اختر')); $('#c-2').innerHTML = out(t(e.target.value, '', 'لا توجد')); };
}
function mScopes() {
  const l = S.d.staff.filter(s => s.sup && s.active && may('assign.manage', s.kg));
  return h`<p class="lead">الروضات التي تزور كل مشرفة مربياتها.</p><div class="list">${l.map(s => { const x = S.d.scopes.find(y => y.sup === s.code) || { kgs: [] }; return h`<button class="row" data-a="scope" data-v="${s.code}"><span class="face s2">${initials(s.name)}</span><span class="grow"><b>${s.name}</b><small>${x.all ? 'كل الروضات' : x.kgs.length ? x.kgs.map(k => name('kgs', k)).join('، ') : 'لم تُكلّف بعد'}</small></span>${ico('go')}</button>`; })}</div>${!l.length && empty('لا توجد مشرفات بعد')}`;
}
function sheetScope(code) {
  const x = S.d.scopes.find(y => y.sup === code) || { kgs: [] }, all = S.d.can['assign.manage'].includes('all');
  sheet(name('staff', code), h`<form id="f-scope" data-v="${code}"><fieldset class="field"><legend>تزور مربيات</legend>${all && h`<label class="check"><input type="checkbox" id="x-all" ${{ html: x.all ? 'checked' : '' }}><span>كل الروضات</span></label>`}<div id="x-k">${(all ? S.d.kgs.filter(k => k.active) : [...new Set([S.d.me.kg, ...x.kgs])].map(k => ({ code: k, name: name('kgs', k) }))).map(k => h`<label class="check"><input type="checkbox" name="kg" value="${k.code}" ${{ html: (x.kgs.includes(k.code) ? 'checked ' : '') + (all || k.code === S.d.me.kg ? '' : 'disabled') }}><span>${k.name}</span></label>`)}</div></fieldset><p class="err" id="err" role="alert"></p><button class="btn big">حفظ</button></form>`);
  const a = $('#x-all'); if (a) { const f = () => $('#x-k').classList.toggle('dim', a.checked); a.onchange = f; f(); }
}
const mKgs = () => h`<div class="head"><p class="lead">${D('kg', 1)}: <b>${S.d.kgs.filter(k => k.active).length}</b></p><button class="btn" data-a="kg">${ico('plus')}إضافة</button></div><div class="list">${S.d.kgs.map(k => h`<button class="row ${!k.active && 'off'}" data-a="kg" data-v="${k.code}"><span class="grow"><b>${k.name}</b><small>${[S.d.staff.filter(s => s.head && s.kg === k.code).map(s => 'المديرة: ' + short(s.name)).join('، '), !k.active && 'متوقفة'].filter(Boolean).join('، ')}</small></span>${ico('go')}</button>`)}</div>`;
function sheetKg(code) { const k = code ? by('kgs', code) : { active: true }; sheet(code ? k.name : 'إضافة روضة', h`<form id="f-kg" data-v="${code}"><label class="field"><span>اسم الروضة</span><input id="k-n" required maxlength="60" value="${k.name}"></label>${code && h`<label class="check"><input type="checkbox" id="k-a" ${{ html: k.active ? 'checked' : '' }}><span>تعمل</span></label>`}<p class="err" id="err" role="alert"></p><button class="btn big">حفظ</button></form>`); }
async function refresh() { S.d = await call('app_data'); store.set('data', S.d); forget('progress', 'round_results', 'visits_list'); route(true); }

/* ---------- حسابي ---------- */
async function pageMe() { const m = S.d.me; return h`<h1>حسابي</h1><section class="plain"><div class="picked"><span class="face">${initials(m.name)}</span><span><b>${m.name}</b><br><span class="muted">${[rolesOf(m), m.kg && name('kgs', m.kg)].filter(Boolean).join('، ')}</span></span></div></section><div class="stack"><button class="btn ghost big" data-a="changeCode">تغيير رمز الدخول</button>${S.install && h`<button class="btn ghost big" data-a="install">تثبيت التطبيق على الجهاز</button>`}<button class="btn ghost big danger" data-a="out">خروج</button></div>`; }
addEventListener('beforeinstallprompt', e => { e.preventDefault(); S.install = e; });

/* ---------- الطباعة ---------- */
function report(o) { // o: teacher, kg, cls, round, date, who[], score, items[{axis,text,mark}], max
  const g = groupAxes(o.items), s = S.d.settings;
  $('#print').innerHTML = out(h`<article class="paper"><header><div><h1>${s.org_name}</h1><p>${s.app_name}، الموسم ${s.season}</p></div><img src="icons/icon.svg" alt=""></header><h2>تقرير زيارة تربوية</h2>
  <dl><div><dt>${L('teacher')}</dt><dd>${o.teacher}</dd></div><div><dt>${D('kg')}</dt><dd>${o.kg}</dd></div><div><dt>${D('class')}</dt><dd>${o.cls}</dd></div><div><dt>${D('round')}</dt><dd>${o.round}</dd></div><div><dt>${o.who.length > 1 ? L('sup', 1) : L('sup')}</dt><dd>${o.who.join('، ')}</dd></div><div><dt>التاريخ</dt><dd>${o.date}</dd></div></dl>
  <table><thead><tr><th>${D('axis')}</th><th>${D('item')}</th><th>العلامة من ${o.max}</th></tr></thead><tbody>${g.map(a => a.l.map((x, i) => h`<tr>${i === 0 && { html: `<th rowspan="${a.l.length}">${esc(a.n)}</th>` }}<td>${x.text}</td><td>${x.mark == null ? '' : Math.round(x.mark * 100) / 100}</td></tr>`))}</tbody></table>
  <p class="total"><span>النتيجة${o.who.length > 1 && ' (متوسط المشرفات)'}</span><b>${pct(o.score)}</b><b>${gradeOf(o.score).name}</b></p><section class="notes"><h3>الملاحظات والتوجيهات</h3><div class="lines">${Array.from({ length: 30 }, () => h`<i></i>`)}</div></section>
  <footer><div>${s.sign1}</div><div>${s.sign2}</div></footer></article>`);
  const t = document.title; document.title = `تقرير ${o.teacher}`; document.fonts.ready.then(() => Promise.all($$('#print img').map(i => i.decode().catch(() => { })))).then(() => { print(); document.title = t; });
}
const clsName = c => c ? name('classes', c) : '';
const printV = v => report({ teacher: v.teacher_name, kg: name('kgs', v.kg), cls: clsName(v.class), round: name('rounds', v.round), who: [v.sup_name], date: dFull(v.closed_at), score: v.score, items: v.marks, max: v.max });
function printAvg(sup) {
  const { r, x, full } = S.res, sups = sup ? x.sups.filter(s => s.sup === sup) : x.sups, fs = full.filter(v => !sup || v.sup === sup), items = allItems(fs).map(i => { const a = sups.map(s => { const m = fs.filter(v => v.sup === s.sup).map(v => v.marks.find(k => k.item === i.item)?.mark).filter(n => n != null); return m.length ? m.reduce((p, n) => p + n, 0) / m.length : null; }).filter(n => n != null); return { ...i, mark: a.reduce((p, n) => p + n, 0) / a.length }; });
  const cl = [...new Set(fs.map(v => v.class).filter(Boolean))]; closeSheet(); report({ teacher: x.name, kg: name('kgs', x.kg), cls: cl.map(clsName).join('، '), round: name('rounds', r), who: sups.map(s => s.name), date: dFull(new Date().toISOString()), score: sup ? sups[0].avg : x.avg, items, max: fs[0].max });
}

/* ---------- الأفعال ---------- */
const ask = (t, sub, label, go) => { S.go = go; sheet(t, h`<p>${sub}</p><p class="err" id="err" role="alert"></p><button class="btn big" data-a="yes">${label}</button><button class="btn ghost big" data-a="closeSheet">تراجع</button>`); };
const A = {
  closeSheet, again: () => S.token && S.d ? route() : location.reload(), yes: () => S.go(),
  loginKg: d => stepName(S.login.g, d.v, $('#q').value), pick: d => stepCode(S.login.g, S.login.g.people.find(p => p.code === d.v)), notMe: () => { store.del('who'); stepName(S.login.g); },
  forgot: () => toast((S.login.g.forgot || '').replace('{المسؤول}', S.login.g.support || 'المدير العام')), peek: (d, b) => { const i = b.previousElementSibling; i.type = i.type === 'text' ? 'password' : 'text'; },
  setRound: d => { store.set('round', d.v); route(true); }, newVisit: d => sheetNew(d.v), openVisit: d => { location.hash = '#/visit/' + d.v; },
  nvRound: d => { S.nv.r = d.v; S.nv.draw(); }, nvClass: d => { S.nv.c = d.v; S.nv.draw(); },
  fRound: d => { S.view.visits.r = d.v; route(true); }, fKg: d => { S.view.visits.kg = d.v; route(true); }, fSt: d => { S.view.visits.st = d.v; route(true); },
  vRound: d => { S.v.round = d.v; saveVisit({ p_round: d.v }); press(d, 'vRound'); }, vClass: d => { S.v.class = d.v; saveVisit({ p_class: d.v }); press(d, 'vClass'); },
  mark: d => { const x = S.v.marks.find(m => m.item === d.i), n = +d.v; if (x.mark === n) return; x.mark = n; saveVisit({ p_marks: { [d.i]: n } });
    $$(`#i-${d.i} .marks button`).forEach(b => { b.setAttribute('aria-checked', +b.dataset.v === n); b.classList.toggle('f', +b.dataset.v <= n); }); $(`[data-b="${d.i}"]`).classList.add('f'); const a = S.v.marks.filter(m => m.axis === x.axis); $$('[data-axis]').find(e => e.dataset.axis === x.axis).textContent = `${a.filter(m => m.mark != null).length}/${a.length}`; left(); navigator.vibrate?.(8); },
  sess: d => sheetSess(d.v === undefined ? null : +d.v), delSess: d => { S.v.sessions.splice(+d.v, 1); afterSess(); },
  closeVisit: () => { const m = S.v.marks.filter(x => x.mark == null); if (m.length) { toast(T('visit.missing', { عدد: m.length }), true); const e = $('#i-' + m[0].item); e.scrollIntoView({ block: 'center', behavior: 'smooth' }); e.classList.add('need'); setTimeout(() => e.classList.remove('need'), 1600); return; } if (!S.v.sessions.length) { toast(T('visit.nosession'), true); return sheetSess(null); }
    ask('إغلاق الزيارة؟', 'تُحسب النتيجة وتظهر لمن يحق له الاطلاع.', 'إغلاق الزيارة', async () => { await settled(); await call('visit_close', { p_id: S.v.id }); store.del('draft:' + S.v.id); forget('visit', 'round_results'); closeSheet(); await route(); toast(T('visit.closed')); }); },
  reopen: () => ask('إعادة فتح الزيارة؟', 'تختفي النتيجة حتى تُغلق من جديد، ويُحفظ كل تعديل باسم صاحبه.', 'إعادة فتح', async () => { await call('visit_reopen', { p_id: S.v.id }); forget('visit', 'round_results'); closeSheet(); route(); }),
  cancelVisit: () => ask('حذف هذه الزيارة؟', 'لا توجد فيها علامات بعد.', 'حذف الزيارة', async () => { await settled(); await call('visit_cancel', { p_id: S.v.id }); store.del('draft:' + S.v.id); forget('visit'); closeSheet(); location.hash = '#/visits'; }),
  printVisit: () => printV(S.v), rRound: d => { store.set('round', d.v); location.hash = '#/results/' + d.v; }, rKg: d => { S.view.rkg = d.v; route(true); },
  sheetPrint: () => { const { x } = S.res; x.sups.length === 1 ? printAvg(x.sups[0].sup) : sheet('أي نتيجة تُطبع؟', h`<div class="list flat"><button class="row" data-a="pAvg"><span class="grow"><b>متوسط المشرفات</b></span><b class="num">${pct(x.avg)}</b></button>${x.sups.map(s => h`<button class="row" data-a="pAvg" data-v="${s.sup}"><span class="grow"><b>${s.name}</b></span><b class="num">${pct(s.avg)}</b></button>`)}</div>`); }, pAvg: d => printAvg(d.v),
  kgLessons: d => { S.view.lkg = d.v; location.hash = '#/lessons'; }, classGo: d => { location.hash = '#/lessons/' + d.v; }, lKg: d => { S.view.lkg = d.v; route(true); },
  fAct: d => { S.view.act = S.view.act === d.v ? '' : d.v; drawLessons(); }, month: d => { S.view.month = +d.v; drawLessons(); }, lesson: d => sheetLesson(d.v), undoLesson: d => setLesson(d.v, null),
  mKg: d => { S.view.ms.kg = d.v; if (location.hash.endsWith('nokg')) history.replaceState(null, '', '#/manage/staff'); route(true); }, staff: d => sheetStaff(d.v), class: d => sheetClass(d.v), scope: d => sheetScope(d.v), kg: d => sheetKg(d.v),
  resetCode: d => ask('إعطاء رمز جديد؟', `يتوقف الرمز الحالي لـ ${name('staff', d.v)} فورًا.`, 'إعطاء رمز جديد', async () => { const r = await call('code_reset', { p_staff: d.v }); const n = name('staff', d.v); await refresh(); showCode(n, r.first_code); }),
  changeCode: () => sheet('تغيير رمز الدخول', h`<form id="f-chg"><label class="field"><span>الرمز الجديد (6 أرقام أو أكثر)</span><input id="n1" type="password" inputmode="numeric" autocomplete="new-password" maxlength="12" required></label><label class="field"><span>أعد كتابته</span><input id="n2" type="password" inputmode="numeric" autocomplete="new-password" maxlength="12" required></label><p class="err" id="err" role="alert"></p><button class="btn big">حفظ الرمز</button></form>`),
  install: async () => { S.install.prompt(); await S.install.userChoice; S.install = null; route(true); },
  out: () => Q.length ? ask('لم يُرسل كل شيء بعد', 'ما كتبته دون اتصال سيُمحى إذا خرجت الآن.', 'خروج ومحو ما لم يُرسل', () => signOut()) : signOut()
};
const press = (d, a) => $$(`[data-a="${a}"]`).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === d.v));
function afterSess() { S.v.sessions.sort((a, b) => (a.date + (a.from || '')).localeCompare(b.date + (b.from || ''))); saveVisit({ p_sessions: S.v.sessions.map(({ date, from, to, activity, lesson }) => ({ date, from, to, activity, lesson })) }); closeSheet(); $('#sess').innerHTML = out(sessRows(S.v, true)); left(); }
async function newCode() { const a = $('#n1').value, b = $('#n2').value; if (a !== b) throw new Fail('same'); await call('set_code', { p_new: a }); }
MSG.same = 'الرمزان غير متطابقين.';
const F = {
  'f-login': async () => { const p = S.login.p, r = await rpc('login', { p_staff: p.code, p_code: $('#code').value.trim() }); if (!r.ok) { $('#code').select(); throw new Fail(r.error); } S.token = r.token; store.set('token', r.token); store.set('who', p.code); r.must_change ? screenNewCode(short(r.name)) : await enter(); },
  'f-new': async () => { await newCode(); toast('حُفظ رمزك.'); await enter(); }, 'f-chg': async () => { await newCode(); closeSheet(); toast('حُفظ رمزك الجديد.'); },
  'f-visit': async () => { const n = S.nv; if (!n.r) throw new Fail('visit.round'); if (!n.t) throw new Fail('bad.input'); const id = uuid(), t = by('staff', n.t), s = S.d.settings;
    store.set('draft:' + id, { id, round: n.r, kg: t.kg, teacher: t.code, teacher_name: t.name, sup: S.d.me.code, sup_name: S.d.me.name, class: n.c || null, closed: false, mine: true, min: +s.min, max: +s.max, sessions: [], log: [], code: '', marks: S.d.items.map(i => ({ item: i.code, axis: name('axes', i.axis_code), text: i.body, weight: i.weight, mark: null })) });
    push('visit_open', { p_id: id, p_teacher: n.t, p_round: n.r, p_class: n.c || null }); forget('visits_list'); location.hash = '#/visit/' + id; },
  'f-sess': f => { const s = { date: $('#s-d').value, from: $('#s-f').value || null, to: $('#s-t').value || null, activity: $('#s-a').value || null, lesson: $('#s-l')?.value || null }; if (!s.date || (s.from && s.to && s.to <= s.from)) throw new Fail('time'); s.title = s.lesson ? $('#s-l').selectedOptions[0].textContent : ''; f.dataset.i === '' ? S.v.sessions.push(s) : S.v.sessions[+f.dataset.i] = s; afterSess(); },
  'f-lesson': f => setLesson(f.dataset.v, $('#l-d').value),
  'f-staff': async f => { const roles = $('[name=only]', f) ? ['teacher'] : $$('[name=role]:checked', f).map(x => x.value), n = $('#m-n').value.trim(); if (!roles.length) throw new Fail('role'); if (!$('#m-k').value && !roles.includes('gm')) throw new Fail('kg'); const r = await call('staff_save', { p_code: f.dataset.v || null, p_name: n, p_kg: $('#m-k').value || null, p_roles: roles, p_years: $('#m-y').value === '' ? null : +$('#m-y').value, p_active: $('#m-a')?.checked ?? true }); closeSheet(); await refresh(); r.first_code ? showCode(n, r.first_code) : toast('حُفظ.'); },
  'f-class': async f => { await call('class_save', { p_code: f.dataset.v || null, p_name: $('#c-n').value.trim(), p_kg: $('#c-k').value, p_level: $('[name=lv]:checked').value, p_teacher1: $('#c-1').value || null, p_teacher2: $('#c-2').value || null, p_boys: +$('#c-b').value, p_girls: +$('#c-g').value, p_active: $('#c-a')?.checked ?? true }); closeSheet(); await refresh(); toast('حُفظ القسم.'); },
  'f-scope': async f => { await call('scope_save', { p_sup: f.dataset.v, p_all: $('#x-all')?.checked ?? (S.d.scopes.find(x => x.sup === f.dataset.v)?.all || false), p_kgs: $$('[name=kg]:checked', f).map(x => x.value) }); closeSheet(); await refresh(); toast('حُفظ التكليف.'); },
  'f-kg': async f => { await call('kg_save', { p_code: f.dataset.v || null, p_name: $('#k-n').value.trim(), p_active: $('#k-a')?.checked ?? true }); closeSheet(); await refresh(); toast('حُفظت الروضة.'); }
};
MSG.time = 'نهاية الحصة يجب أن تكون بعد بدايتها.'; MSG.role = 'اختر صفة واحدة على الأقل.'; MSG.kg = 'اختر الروضة.'; MSG.net = 'لا يوجد اتصال. أعد المحاولة عند عودته.';
async function guard(btn, fn) {
  if (btn?.disabled) return; if (btn) { btn.disabled = true; btn.classList.add('busy'); }
  try { await fn(); } catch (e) { if (!e.key) console.error(e); if (e.key?.startsWith('auth.')) return; const m = T(e.key, e.info), b = $('#err'); if (b) { b.textContent = m; b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); } else toast(m, true); }
  finally { if (btn) { btn.disabled = false; btn.classList.remove('busy'); } }
}
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && A[b.dataset.a]) guard(b.classList.contains('veil') ? null : b.dataset.a === 'yes' || b.dataset.a === 'sess' ? b : null, () => A[b.dataset.a](b.dataset, b)); });
document.addEventListener('submit', e => { e.preventDefault(); const f = e.target; if (F[f.id]) guard($('button.btn:not([type=button])', f), () => F[f.id](f)); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeSheet();
  if (e.key === 'Tab' && !$('#sheet').hidden) { const f = $$('#sheet button,#sheet input,#sheet select,#sheet a').filter(x => !x.disabled && x.type !== 'hidden'); if (!f.length) return; const i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f.at(e.shiftKey ? -1 : 0).focus(); } }
  const m = e.target.closest?.('.marks'); if (m && /^Arrow/.test(e.key)) { const l = $$('button', m), i = l.indexOf(e.target), n = l[i + (/Left|Down/.test(e.key) ? 1 : -1)]; if (n) { e.preventDefault(); n.focus(); n.click(); } }
});

if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
paint(S.d?.settings || store.get('people'));
if (S.token) { if (S.d) { shell(); route(); } enter0(); } else screenLogin();
async function enter0() { try { const d = await call('app_data'), same = JSON.stringify(d) === JSON.stringify(S.d); const first = !S.d; S.d = d; store.set('data', d); if (first) { store.set('owner', d.me.code); shell(); route(); } else if (!same && !S.busyView && $('#sheet').hidden) { shell(); route(true); } flush(); } catch (e) { if (e.key === 'net' && !S.d) screenLogin(); } }
