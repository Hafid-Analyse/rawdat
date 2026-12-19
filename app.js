import { town, arcade, grove, tree, archScore as arcScore, palmScore, face, facade, glyph, view, isWaha, IMG, KG_COLORS } from './art.js';
import { makeReports } from './reports.js';
const API = 'https://jdnjpedbsanzgeabtndu.supabase.co/rest/v1/rpc/';
const KEY = 'sb_publishable_tWAY_9j3LGaDR16W6u6YPQ_w479gPT4';
// الحساب التجريبي: قاعدة منفصلة بأشخاص وهميين، وذاكرة منفصلة على الجهاز
const raw = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { } } };
const DEMO = raw.get('rawdat-mode') === 'demo' && !!raw.get('rawdat-key'), NS = DEMO ? 'rawdat-demo:' : 'rawdat:';

/* ---------- أدوات ---------- */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const out = v => v == null || v === false || v === true ? '' : Array.isArray(v) ? v.map(out).join('') : typeof v === 'object' && 'html' in v ? v.html : esc(v);
const h = (s, ...v) => ({ html: s.reduce((o, x, i) => o + x + (i < v.length ? out(v[i]) : ''), '') });
const store = {
  get(k, d = null) { try { return JSON.parse(localStorage.getItem(NS + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(NS + k, JSON.stringify(v)); } catch { } },
  del(k) { try { localStorage.removeItem(NS + k); } catch { } },
  clear(p = '') { try { Object.keys(localStorage).filter(k => k.startsWith(NS + p)).forEach(k => localStorage.removeItem(k)); } catch { } }
};
const fold = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/\s+/g, ' ').trim();
const fmt = (o) => new Intl.DateTimeFormat('ar-DZ-u-nu-latn', o);
const dDay = d => d ? fmt({ day: 'numeric', month: 'long' }).format(new Date(String(d).length === 10 ? d + 'T12:00' : d)) : '';
const dFull = d => d ? fmt({ day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(String(d).length === 10 ? d + 'T12:00' : d)) : '';
const dTime = d => fmt({ weekday: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(d));
const MONTHS = [9, 10, 11, 12, 1, 2, 3, 4, 5, 6, 7, 8], monthName = m => fmt({ month: 'long' }).format(new Date(2027, m - 1, 10));
const pct = n => n == null ? '' : '\u2066' + (Math.round(n * 10) / 10) + '%\u2069';
const initials = n => n.split(' ').slice(0, 2).map(x => x[0]).join('\u200C ');
const short = n => n.replace(/ بنت .*$/, '');
const uuid = () => crypto.randomUUID ? crypto.randomUUID() : '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16));
const I = {
  home: '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>', visits: '<path d="M6 4h12v16H6zM9 9h6M9 13h6M9 17h3"/>', results: '<path d="M3 7h18M3 17h18"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/>',
  lessons: '<path d="M3 20h18M5 20v-5h6v5M13 20v-5h6v5M9 15v-5h6v5M12 10V5l4 1.500-4 1.500"/>', manage: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-4 2.5-6 6-6s6 2 6 6M17 8h4M19 6v4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', back: '<path d="m9 5 7 7-7 7"/>', go: '<path d="m15 5-7 7 7 7"/>', moon: '<path d="M20 14.5A8 8 0 0 1 9.500 4a8 8 0 1 0 10.500 10.500z"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v1.500M12 19.500V21M3 12h1.500M19.500 12H21M5.600 5.600l1.100 1.100M17.300 17.300l1.100 1.100M5.600 18.400l1.100-1.100M17.300 6.700l1.100-1.100"/>', auto: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>', reports: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 17v-3M12 17v-6M15 17v-4"/>', print: '<path d="M7 9V4h10v5M7 17H4v-8h16v8h-3M7 14h10v6H7z"/>', check: '<path d="m5 13 4 4L19 7"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', search: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>', alert: '<path d="M12 4 3 20h18zM12 10v4M12 17v.5"/>', lock: '<path d="M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3"/>', share: '<path d="M12 15V3M8 7l4-4 4 4M6 11H5v10h14V11h-1"/>', dots: '<path d="M12 5v.1M12 12v.1M12 19v.1" stroke-width="4"/>', eye: '<path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.5"/>', edit: '<path d="M5 19h3L19 8l-3-3L5 16zM13 8l3 3"/>'
};
const SOLID = { // أيقونات الواحة: أشكال ممتلئة
  home: 'M12 2.800 2.500 10.600V20A1.500 1.500 0 0 0 4 21.500h5V16a3 3 0 0 1 6 0v5.500h5a1.500 1.500 0 0 0 1.500-1.500v-9.400z', visits: 'M8 2.500h8V5h2.500A1.500 1.500 0 0 1 20 6.500V20a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 20V6.500A1.500 1.500 0 0 1 5.500 5H8zM8 10v2h8v-2zm0 4.500v2h5v-2z',
  lessons: 'M2.500 5.200C6 4 9 4.500 11.200 6.200v14.300C9 18.800 6 18.300 2.500 19.500zM21.500 5.200C18 4 15 4.500 12.800 6.200v14.300c2.200-1.700 5.200-2.200 8.700-1z', reports: 'M4.500 12.500h3.500A1 1 0 0 1 9 13.500V21H3.500v-7.500a1 1 0 0 1 1-1zM10.300 7h3.400a1 1 0 0 1 1 1v13H9.300V8a1 1 0 0 1 1-1zM16 2.500h3.500a1 1 0 0 1 1 1V21H15V3.500a1 1 0 0 1 1-1z',
  results: 'm12 2.500 2.800 5.900 6.400.8-4.700 4.400 1.200 6.400L12 16.900 6.300 20l1.200-6.400L2.800 9.200l6.400-.8z', manage: 'M9 3.500a4.200 4.200 0 1 1 0 8.400 4.200 4.200 0 0 1 0-8.400zM1.500 20.500c0-4.200 3-7 7.500-7s7.500 2.800 7.500 7zM17 5a3.200 3.200 0 1 1-.1 6.400A3.200 3.200 0 0 1 17 5zM18.300 20.500h4.200c0-3.900-2.100-6.500-5.600-6.700 1 1.700 1.500 4 1.400 6.700z',
  print: 'M7 2.500h10V7H7zM4 8.500h16a1.500 1.500 0 0 1 1.500 1.500v7.500H18V14H6v3.500H2.500V10A1.500 1.500 0 0 1 4 8.500zM7.500 15.500h9v6h-9z', alert: 'M12 2.800 1.800 20.800h20.400zM11 9.500h2v5.500h-2zM11 16.800h2v2h-2z', lock: 'M6.500 10V8a5.500 5.500 0 0 1 11 0v2H19v11.500H5V10zm2.200 0h6.600V8a3.300 3.300 0 0 0-6.600 0z', eye: 'M12 5C6 5 1.800 12 1.800 12S6 19 12 19s10.200-7 10.200-7S18 5 12 5zm0 3.500a3.500 3.500 0 1 1 0 7 3.500 3.500 0 0 1 0-7z',
  edit: 'm3.500 20.500 1.200-5.300L15.800 4.100l4.100 4.100L8.800 19.300z', moon: 'M20.800 14.700A9 9 0 1 1 9.300 3.200a7.300 7.300 0 0 0 11.500 11.500z', sun: 'M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zM10.900 1.500h2.200V5h-2.200zM10.900 19h2.200v3.500h-2.200zM1.500 10.900H5v2.200H1.500zM19 10.900h3.500v2.200H19zM4.200 5.800l1.600-1.600 2.400 2.400-1.600 1.600zM15.800 17.400l1.600-1.600 2.400 2.400-1.600 1.600zM18.200 4.200l1.600 1.600-2.400 2.400-1.600-1.600zM6.600 15.800l1.600 1.600-2.400 2.400-1.600-1.600z'
};
const ico = n => isWaha() && SOLID[n] ? ({ html: `<svg class="ico solid" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${SOLID[n]}"/></svg>` }) : ({ html: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>` });

/* ---------- المظهر: الوضع الليلي لكل جهاز، والثيم يختاره المدير العام للجميع ---------- */
const nightOS = matchMedia('(prefers-color-scheme:dark)'), modeNow = () => raw.get('rawdat-look') || 'auto';
function look(theme) {
  const r = document.documentElement, m = modeNow(), t = theme || S.d?.theme || store.get('people')?.theme || 'manar';
  r.dataset.mode = m === 'auto' ? (nightOS.matches ? 'dark' : 'light') : m; r.dataset.theme = t;
  $('meta[name=theme-color]').content = getComputedStyle(r).getPropertyValue('--card').trim() || '#fff';
}
nightOS.addEventListener('change', () => look());
const modeBtn = () => { const dark = document.documentElement.dataset.mode === 'dark'; return h`<button class="round-btn" data-a="flip" aria-label="${dark ? 'الوضع النهاري' : 'الوضع الليلي'}" title="${dark ? 'الوضع النهاري' : 'الوضع الليلي'}">${ico(dark ? 'sun' : 'moon')}</button>`; };

/* ---------- الحالة ---------- */
const S = { token: store.get('token'), d: store.get('data'), offline: false, view: {} };
const L = (k, many) => (S.d?.labels?.[k] || ['', ''])[many ? 1 : 0] || k;
const D = (k, many) => { const w = L(k, many); return /^ال/.test(w) ? w : 'ال' + w; }; // بأل التعريف
const T = (k, v = {}) => { let t = S.d?.texts?.[k] || MSG[k] || 'لم يتم ذلك. أعد المحاولة.'; Object.entries(v || {}).forEach(([a, b]) => t = t.replaceAll('{' + a + '}', b)); return t; };
const MSG = {
  'login.wrong': 'الرمز غير صحيح.', 'login.locked': 'محاولات خاطئة كثيرة. انتظري 15 دقيقة ثم أعيدي المحاولة.', 'code.short': 'اكتب 4 أرقام على الأقل.',
  'denied': 'لا تسمح صلاحيتك بهذا.', 'visit.is_closed': 'الزيارة مغلقة. أعيدي فتحها لتعديلها.', 'visit.hidden': 'تظهر نتيجة زميلتك بعد إغلاق زيارتك لهذه المربية في الجولة نفسها.', 'visit.reopen_late': 'انتهت مهلة التصحيح. اطلبي إعادة الفتح من المدير العام.', 'visit.reason': 'اكتب سبب إعادة الفتح.', 'visit.first': 'سجّلي حصة أولًا، ثم نقّطي البنود.', 'visit.last': 'في الزيارة علامات، فلا بد أن تبقى فيها حصة واحدة. يمكنك تعديل هذه الحصة.', 'visit.class': 'هذا القسم ليس من أقسام المربية.', 'visit.not_empty': 'في الزيارة علامات، فلا يمكن حذفها.',
  'date.future': 'لا يمكن اختيار تاريخ لم يأتِ بعد.', 'date.season': 'التاريخ قبل بداية الموسم.', 'bad.input': 'بقيت خانة ناقصة أو غير صحيحة.', 'bad.mark': 'العلامة خارج السلم.', 'class.full': 'في هذا القسم مربيتان، فلا مكان لثالثة.', 'class.teacher': 'اختر مربية من الروضة نفسها، ولا تكرر المربية.', 'staff.last_gm': 'يجب أن يبقى مدير عام واحد على الأقل.', 'offline': 'لا يوجد اتصال.'
};
const by = (list, c) => (S.d?.[list] || []).find(x => x.code === c) || {};
const name = (list, c) => by(list, c).name || c || '';
const may = (k, kg) => { const v = S.d.can[k] || [], me = S.d.me; return v.includes('all') || (v.includes('kg') && me.kg && (kg === undefined || kg === me.kg)) || (kg === undefined && v.length > 0); };
const gradeOf = s => [...(S.d.grades || [])].reverse().find(g => s >= g.from_pct) || {};
const onlyTeacher = () => { const m = S.d.me; return m.teacher && !m.gm && !m.head && !m.sup; };

/* ---------- الاتصال ---------- */
class Fail extends Error { constructor(k, d) { super(k); this.key = k; this.info = d; } }
async function rpc(fn, a = {}) {
  let r; try { r = await fetch(API + (DEMO ? 'demo_' : '') + fn, { method: 'POST', headers: { apikey: KEY, 'content-type': 'application/json' }, body: JSON.stringify(a), signal: AbortSignal.timeout?.(20000) }); }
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
  b.textContent = S.offline ? (Q.length ? 'دون اتصال، محفوظ' : 'دون اتصال') : Q.length ? 'جارٍ الحفظ' : 'محفوظ';
}

/* ---------- عناصر مشتركة ---------- */
let tt; function toast(m, bad) { const t = $('#toast'); t.textContent = m; t.className = 'on' + (bad ? ' bad' : ''); clearTimeout(tt); tt = setTimeout(() => t.className = '', bad ? 5000 : 2800); }
function sheet(title, body) {
  const s = $('#sheet'); S.focus = document.activeElement;
  s.innerHTML = out(h`<div class="veil" data-a="closeSheet"></div><section class="panel" role="dialog" aria-modal="true" aria-label="${title}"><header><h2>${title}</h2><button class="round-btn" data-a="closeSheet" aria-label="إغلاق">${ico('x')}</button></header><div class="panel-body">${body}</div></section>`);
  s.hidden = false; document.body.classList.add('locked'); requestAnimationFrame(() => s.classList.add('on')); $('.panel', s).tabIndex = -1; $('.panel', s).focus({ preventScroll: true });
}
function closeSheet() { const s = $('#sheet'); if (s.hidden) return; s.classList.remove('on'); s.hidden = true; s.innerHTML = ''; document.body.classList.remove('locked'); S.focus?.isConnected && S.focus.focus({ preventScroll: true }); }
const archScore = (...a) => (isWaha() ? palmScore : arcScore)(...a);
const empty = (t, sub, btn) => h`<div class="empty">${isWaha() ? h`<img class="facade" src="${IMG.empty}" alt="">` : facade()}<p class="et">${t}</p>${sub && h`<p>${sub}</p>`}${btn}</div>`;
const chips = (a, list, cur, label) => h`<div class="chips" role="group" aria-label="${label}">${list.map(([v, t]) => h`<button data-a="${a}" data-v="${v}" aria-pressed="${String(String(v) === String(cur ?? ''))}">${t}</button>`)}</div>`;
const opts = (list, cur, ph) => h`${ph !== undefined && h`<option value="">${ph}</option>`}${list.map(([v, t]) => ({ html: `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(t)}</option>` }))}`;
const gradeTag = s => s == null ? '' : h`<span class="grade" style="--g:${gradeOf(s).color}">${gradeOf(s).name}</span>`;

const page = (title, sub, more) => h`<header class="page"><div>${more?.back}<h1>${title}</h1>${sub && h`<p>${sub}</p>`}</div>${more?.act}</header>`;
const arches = ws => ({ html: (isWaha() ? grove : arcade)(ws) }), archKey = () => isWaha() ? h`<p class="key"><span>تكتمل النخلة عند 100%</span><span><i class="lt"></i>عدد المتأخر</span></p>` : h`<p class="key"><span><i></i>أُنجز</span><span><i class="l"></i>متأخر</span></p>`;
const sumActs = prog => S.d.activities.map(a => { const x = prog.flatMap(c => c.activities || []).filter(y => y.activity === a.code), f = k => x.reduce((n, y) => n + y[k], 0); return { key: a.code, name: a.name, color: a.color, total: f('total'), done: f('done'), late: f('late') }; }).filter(w => w.total);
function play(root = document) { $$('.months,.chips,.seg', root).forEach(m => { const on = $('[aria-pressed=true],[aria-current=page]', m); if (on) m.scrollLeft += on.getBoundingClientRect().left - m.getBoundingClientRect().left - (m.clientWidth - on.offsetWidth) / 2; }); }
/* سلك النقطة: الحدود من ورقة التقديرات، وحبة لكل مشرفة */
function gauge(beads, avg) {
  const g = S.d.grades;
  return h`<div class="gauge" role="img" aria-label="${beads.map(b => `${b.name}: ${pct(b.v)}`).join('، ')}"><div class="zones">${g.map((x, i) => ({ html: `<i style="flex:${(g[i + 1]?.from_pct ?? 100) - x.from_pct};--g:${esc(x.color)}"></i>` }))}</div>${beads.map(b => ({ html: `<span class="gb" style="--p:${b.v};--g:${esc(gradeOf(b.v).color)}">${b.tag ? `<b>${esc(b.tag)}</b>` : ''}</span>` }))}${avg != null && beads.length > 1 && ({ html: `<span class="ga" style="--p:${avg}"></span>` })}</div>`;
}

/* ---------- التثبيت على الهاتف ---------- */
const installed = () => matchMedia('(display-mode:standalone)').matches || navigator.standalone === true, isApple = /iphone|ipad|ipod/i.test(navigator.userAgent) || (/mac/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const installCard = shut => DEMO || installed() || (shut && store.get('noinstall')) ? '' : h`<div class="install"><img src="icons/atlas-192.png" alt=""><span class="grow"><b>ثبّت التطبيق</b><small>على شاشة هاتفك</small></span><button type="button" class="btn small" data-a="install">تثبيت</button>${shut && h`<button type="button" class="shut" data-a="noInstall" aria-label="إخفاء">${ico('x')}</button>`}</div>`;
async function install() {
  if (S.install) { S.install.prompt(); const c = await S.install.userChoice; S.install = null; if (c.outcome === 'accepted') $$('.install').forEach(e => e.remove()); return; }
  sheet('تثبيت التطبيق', isApple ? h`<p>من متصفح Safari:</p><ol class="how"><li><span>اضغط زر المشاركة ${ico('share')}</span></li><li>اختر «إضافة إلى الشاشة الرئيسية»</li><li>اضغط «إضافة»</li></ol>` : h`<p>من متصفح Chrome:</p><ol class="how"><li><span>اضغط النقاط الثلاث ${ico('dots')} في أعلى المتصفح</span></li><li>اختر «تثبيت التطبيق» أو «الإضافة إلى الشاشة الرئيسية»</li><li>اضغط «تثبيت»</li></ol><p class="muted">إن لم تجد الخيار، فقد يكون التطبيق مثبتًا من قبل. ابحث عنه بين تطبيقاتك.</p>`);
}
addEventListener('appinstalled', () => { S.install = null; $$('.install').forEach(e => e.remove()); toast('ثُبّت التطبيق. تجده بين تطبيقاتك.'); });

/* ---------- الدخول ---------- */
function paint(s) { // لون أساسي مخصّص من ورقة الإعدادات إن غيّرته هناك، وإلا فلون الثيم
  const r = document.documentElement.style, c = s?.color1 || ''; /^#[0-9a-f]{6}$/i.test(c) && c.toUpperCase() !== '#0F766E' ? r.setProperty('--c1', `light-dark(${c},color-mix(in oklab,${c} 60%,#fff))`) : r.removeProperty('--c1');
  look(s?.theme); if (s?.app_name) document.title = s.app_name;
}
async function screenLogin() {
  if (DEMO) return demoScreen();
  let g = store.get('people'); const draw = () => {
    paint(g); const who = store.get('who');
    $('#app').innerHTML = out(h`<main class="login">${scene(h`<div class="tl"><button data-a="flip" aria-label="تبديل الوضع الليلي">${ico(document.documentElement.dataset.mode === 'dark' ? 'sun' : 'moon')}</button><button data-a="demoAsk">${ico('eye')}تجربة</button></div><div class="title"><h1>${g.org_name || 'روضات المنار'}</h1><p>${g.app_name || ''}</p></div>${city(cityItems(g), 'loginKg')}`)}<div class="login-box">${installCard()}<div id="step"></div></div></main>`);
    const p = g.people.find(x => x.code === who); p ? stepCode(g, p) : stepName(g);
  };
  if (g) draw();
  try { const n = await rpc('login_list'); const same = JSON.stringify(n) === JSON.stringify(g); g = n; store.set('people', n); if (!same) draw(); }
  catch { if (!g) $('#app').innerHTML = out(h`<main class="login"><div class="login-box">${empty('لا يوجد اتصال', 'تحقق من الإنترنت ثم أعد المحاولة.', h`<button class="btn" data-a="again">إعادة المحاولة</button>`)}</div></main>`); }
}
const scene = inner => h`<div class="scene">${isWaha() && view()}${inner}</div>`;
const cityItems = g => g.kgs.map(k => ({ key: k.code, name: k.name, lit: 1 }));
const city = (items, act, cur) => { if (isWaha()) return act === 'none' ? '' : h`<div class="kgrow">${items.map((p, i) => h`<button class="pin" data-a="${act}" data-v="${p.key}" aria-pressed="${String(cur === p.key)}" style="--k:${KG_COLORS[i % 6]}">${p.name}</button>`)}</div>`; const t = town(items); return h`<div class="city">${{ html: t.html }}${t.pins.map((p, i) => h`<button class="pin" data-a="${act}" data-v="${p.key}" aria-pressed="${String(cur === p.key)}" style="left:${p.x}%;top:${p.y}%;--k:${KG_COLORS[p.i]}">${p.name}</button>`)}</div>`; };
function stepName(g, kg = '', q = '') {
  S.login = { g, kg };
  $$('.pin').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === kg)); const kn = g.kgs.find(k => k.code === kg)?.name;
  $('#step').innerHTML = out(h`<h2>${kn ? 'روضة ' + kn : 'من أنت؟'}</h2><div class="search">${ico('search')}<input id="q" type="search" autocomplete="off" value="${q}" placeholder="اكتب اللقب أو الاسم" aria-label="اكتب اللقب أو الاسم"></div>${kn ? h`<button class="link" data-a="loginKg" data-v="">كل الأسماء</button>` : h`<p class="muted hint">أو اضغط اسم روضتك في ${isWaha() ? 'الصورة' : 'المجسّم'}.</p>`}<div class="names" id="names"></div>`);
  const list = () => { const t = fold($('#q').value), r = g.people.filter(p => (!kg || p.kg === kg) && (!t || t.split(' ').every(w => fold(p.name).includes(w)))); $('#names').innerHTML = out(r.length ? r.map(p => h`<button data-a="pick" data-v="${p.code}">${face(p.code, p.name)}<span>${p.name}</span><small>${g.kgs.find(k => k.code === p.kg)?.name}</small></button>`) : h`<p class="muted">لا يوجد اسم مطابق. جرّب اللقب وحده.</p>`); };
  $('#q').oninput = list; list();
}
function stepCode(g, p) {
  S.login = { g, p };
  $('#step').innerHTML = out(h`<form id="f-login" autocomplete="on"><div class="picked">${face(p.code, p.name, 'xl')}<b>${p.name}</b><button type="button" class="link" data-a="notMe">تغيير الاسم</button></div>
  <label class="field"><span>رمز الدخول</span><div class="code"><input id="code" type="password" inputmode="numeric" autocomplete="current-password" maxlength="12" required><button type="button" class="round-btn" data-a="peek" aria-label="إظهار الرمز">${ico('eye')}</button></div></label>
  <p class="err" id="err" role="alert"></p><button class="btn big">دخول</button><button type="button" class="link" data-a="forgot">نسيت الرمز</button></form>`);
  if (matchMedia('(pointer:fine)').matches) $('#code').focus();
}
const codeForm = (keep) => h`<label class="field"><span>رمزي</span><div class="code"><input id="n1" type="text" inputmode="numeric" autocomplete="off" minlength="4" maxlength="20" pattern="[0-9]{4,20}" required></div></label><p class="err" id="err" role="alert"></p><button class="btn big">حفظ الرمز</button>${keep && h`<button type="button" class="btn ghost big" data-a="keepCode">أبقِ الرمز الحالي</button>`}`;
function screenNewCode(nm = '') {
  const g = store.get('people') || { kgs: [] }; paint(g);
  $('#app').innerHTML = out(h`<main class="login">${scene(h`<div class="title"><h1>${nm ? 'أهلًا ' + nm : 'أهلًا بك'}</h1><p>${g.org_name}</p></div>${city(cityItems(g), 'none')}`)}<div class="login-box"><h2>اختر رمزك</h2><p class="muted hint">أي رمز تريده، من 4 أرقام فأكثر.</p><form id="f-new">${codeForm((S.typed || '').length >= 4)}</form></div></main>`);
}
function signOut(expired) {
  if (!expired && S.token) rpc('logout', { p_token: S.token }).catch(() => { });
  S.token = null; S.d = null; store.del('token'); store.del('data'); store.clear('c:'); if (!expired) { store.clear('draft:'); Q = []; store.del('queue'); }
  closeSheet(); history.replaceState(null, '', '#/'); screenLogin(); if (expired && !DEMO) toast('انتهت جلستك. ادخل من جديد.');
}
async function enter() {
  try { S.d = await call('app_data'); store.set('data', S.d); } catch (e) { if (e.key !== 'net' || !S.d) { if (e.key === 'net') { store.get('people') ? screenLogin() : screenLogin(); toast(T('offline'), true); } return; } }
  const own = S.d.me.code; if (store.get('owner') !== own) { Q = []; store.del('queue'); store.clear('draft:'); store.clear('c:'); store.set('owner', own); }
  shell(); route(); flush();
}

/* ---------- الحساب التجريبي ---------- */
const DEMO_AS = [['teacher', g => g.teacher && !g.sup, 'تسجّل ما أنجزته من أنشطة قسمها'], ['sup', g => g.sup && !g.head, 'تزور المربيات وتنقّط وتغلق الزيارة'], ['head', g => g.head && !g.sup, 'تتابع روضتها وتدير مربياتها وأقسامها'], ['both', g => g.head && g.sup, 'تدير روضتها وتزور المربيات أيضًا'], ['gm', g => g.gm, 'يتابع الروضات كلها']];
const demoRole = (g, p) => p.head && p.sup ? g.labels.head + ' والمشرفة' : g.labels[['gm', 'head', 'sup', 'teacher'].find(k => p[k])];
const demoPick = g => h`<div class="cast">${DEMO_AS.map(([k, f, t], i) => { const p = g.people.find(f); return p && h`<button class="role" data-a="demoAs" data-v="${p.code}" style="--c:${KG_COLORS[[4, 1, 2, 3, 0][i]]}" aria-pressed="${String(S.d?.me.code === p.code)}">${face(p.code, p.name)}<span class="grow"><b>${demoRole(g, p)}</b><small>${t}</small></span>${ico('go')}</button>`; })}</div>
  <details class="all"><summary>شخص آخر بالاسم</summary><div class="names">${g.people.map(p => h`<button data-a="demoAs" data-v="${p.code}">${face(p.code, p.name)}<span>${p.name}</span><small>${[demoRole(g, p), g.kgs.find(k => k.code === p.kg)?.name].filter(Boolean).join('، ')}</small></button>`)}</div></details>`;
const demoEnd = h`<div class="demo-end"><button class="link" data-a="demoReset">إرجاع بيانات التجربة كما كانت</button><button class="link" data-a="demoExit">إنهاء التجربة</button></div>`;
async function demoPeople() { let g = store.get('people'); try { g = await rpc('login_list'); store.set('people', g); } catch (e) { if (!g) throw e; } return g; }
async function demoScreen() {
  history.scrollRestoration = 'manual'; scrollTo(0, 0);
  demoBar();
  try { const g = await demoPeople(); paint(g); $('#app').innerHTML = out(h`<main class="login">${scene(h`<div class="title"><h1>${g.org_name}</h1><p>تجربة بأشخاص وزيارات وهمية</p></div>${city(cityItems(g), 'none')}`)}<div class="login-box"><h2>جرّب التطبيق بصفة</h2>${demoPick(g)}${demoEnd}</div></main>`); }
  catch { $('#app').innerHTML = out(h`<main class="login"><div class="login-box">${empty('لا يوجد اتصال', 'تحقق من الإنترنت ثم أعد المحاولة.', h`<button class="btn" data-a="again">إعادة المحاولة</button>`)}${demoEnd}</div></main>`); }
}
function demoBar() {
  if (!DEMO) return; let b = $('#demo'); if (!b) { b = document.createElement('div'); b.id = 'demo'; document.body.prepend(b); document.body.classList.add('demo'); }
  const m = S.d?.me; b.innerHTML = out(h`<span class="grow"><b>تجربة</b>${m && h`<span>${rolesOf(m)}: ${short(m.name)}</span>`}</span>${m ? h`<button data-a="demoSwitch">تبديل</button>` : h`<button data-a="demoExit">إنهاء</button>`}`);
}
function demoLeave(drop) { store.clear(); raw.set('rawdat-mode', null); if (drop) raw.set('rawdat-key', null); history.replaceState(null, '', location.pathname); location.reload(); }
async function demoDo(fn, a) { try { return await rpc(fn, { p_key: raw.get('rawdat-key'), ...a }); } catch (e) { if (e.key === 'demo.key') demoLeave(true); throw e; } }
async function demoAs(code) {
  try { await settled(); } catch { } const r = await demoDo('as', { p_staff: code }), g = store.get('people');
  closeSheet(); seq++; Q = []; S.d = null; S.view = {}; S.v = S.cl = S.res = S.nv = null; store.clear(); store.set('people', g); S.token = r.token; store.set('token', r.token);
  history.replaceState(null, '', '#/'); $('#app').innerHTML = '<div class="boot"><i></i><i></i><i></i><i></i></div>'; await enter();
}

/* ---------- الهيكل والتنقل ---------- */
function tabs() {
  const t = []; if (!onlyTeacher()) t.push(['', 'الرئيسية', 'home']);
  if (S.d.me.sup || may('visit.view')) t.push(['visits', D('visit', 1), 'visits']);
  if (may('lesson.view')) t.push(['lessons', D('activity', 1), 'lessons']);
  if (canReports()) t.push(['reports', 'التقارير', 'reports']);
  if (['kg.manage', 'staff.manage', 'teacher.manage', 'class.manage', 'assign.manage', 'code.reset'].some(k => may(k))) t.push(['manage', 'الإدارة', 'manage']);
  return t;
}
const { pageReports, canReports } = makeReports({ S, h, get, name, by, L, D, may, ico, short, pct, gradeOf, page, crumbs: (a, b) => crumbs(a, b), empty, opts, monthName, dDay, kgColor: k => kgColor(k), gradeTag, esc, mayBlank: () => mayBlank() });
function shell() {
  paint({ ...S.d.settings, theme: S.d.theme }); const m = S.d.me;
  $('#app').innerHTML = out(h`<header class="appbar"><a class="brand" href="#/"><img src="icons/atlas.svg" alt="" width="40" height="40"><span>${S.d.settings.org_name}</span></a><span id="net" class="net ok" role="status"></span>${modeBtn()}<a class="meface" href="#/me" aria-label="حسابي: ${m.name}">${face(m.code, m.name)}</a></header>
  ${tabs().length > 1 && h`<nav class="tabs" aria-label="صفحات التطبيق">${tabs().map(([r, t, i]) => h`<a href="#/${r}" data-r="${r}" class="t-${i}"><i>${ico(i)}</i><span>${t}</span></a>`)}</nav>`}<main id="main" tabindex="-1"></main>`);
  document.body.dataset.p ||= 'home'; badge(); demoBar();
}
const PAGES = { '': pageHome, visits: pageVisits, visit: pageVisit, results: pageResults, reports: pageReports, lessons: pageLessons, manage: pageManage, me: pageMe };
let seq = 0;
async function route(soft) {
  if (!S.token || !S.d) return; if (!$('#main')) shell();
  let [p = '', a, b] = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  if (p === '' && onlyTeacher()) p = 'lessons'; if (!(p in PAGES)) p = '';
  if (!soft) { closeSheet(); S.busyView = false; }
  const n = ++seq, main = $('#main'), y = scrollY;
  $$('.tabs a').forEach(x => { const on = x.dataset.r === (p === 'visit' ? 'visits' : p === 'results' ? 'reports' : p); on ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'); });
  const slow = setTimeout(() => { if (n === seq && !soft) main.innerHTML = '<div class="boot"><i></i><i></i><i></i><i></i></div>'; }, 180);
  try { const r = await PAGES[p](a, b); if (n !== seq || !S.d) return; main.innerHTML = out(r); document.body.dataset.p = p || 'home'; play(main); PAGES[p].after?.(); if (soft) scrollTo(0, y); else { scrollTo(0, 0); main.focus({ preventScroll: true }); } }
  catch (e) { if (n !== seq || !S.d) return; if (!e.key) console.error(e); main.innerHTML = out(h`<div class="body">${empty(e.key === 'net' ? 'لا يوجد اتصال' : 'تعذّر فتح الصفحة', e.key === 'net' ? 'هذه الصفحة لم تُفتح من قبل على هذا الجهاز.' : T(e.key, e.info), h`<button class="btn" data-a="again">إعادة المحاولة</button>`)}</div>`); }
  finally { clearTimeout(slow); }
}
addEventListener('hashchange', () => { if (!S.token && !DEMO && location.hash === '#demo') A.demoAsk(); else route(); });

/* ---------- الرئيسية ---------- */
const roundsOpen = () => S.d.rounds.filter(r => r.active), curRound = () => { // آخر ما اختير، وإلا آخر جولة فيها زيارات، وإلا أول جولة مفتوحة
  const s = store.get('round'), seen = new Set((store.get('c:visits_list:{"p_round":null}') || []).map(v => v.round));
  return S.d.rounds.find(r => r.code === s)?.code || S.d.rounds.filter(r => seen.has(r.code)).at(-1)?.code || roundsOpen()[0]?.code || S.d.rounds[0]?.code;
};
async function pageHome() {
  const vis = await get('visits_list', { p_round: null }), m = S.d.me, r = curRound(), sup = m.sup, boss = m.gm || m.head, wide = may('lesson.view') || may('visit.compare');
  const [prog, res] = await Promise.all([wide ? get('progress') : [], may('visit.compare') && r ? get('round_results', { p_round: r }) : []]);
  const hour = new Date().getHours(), mine = vis.filter(v => v.mine && !v.closed), alerts = res.filter(x => x.alert), late = prog.filter(c => c.late > 0).sort((a, b) => b.late - a.late);
  const teachers = S.d.staff.filter(s => s.teacher && s.active), noKg = teachers.filter(s => !s.kg).length, noClass = teachers.filter(s => s.kg && !S.d.classes.some(c => c.active && (c.teacher1 === s.code || c.teacher2 === s.code))).length, tk = teachers.length;
  const ks = S.d.kgs.filter(k => k.active), of = (l, k) => l.reduce((n, x) => n + x[k], 0), share = l => of(l, 'total') ? of(l, 'done') / of(l, 'total') * 100 : null, mean = l => { const a = l.filter(x => x.avg != null); return a.length ? a.reduce((n, x) => n + x.avg, 0) / a.length : null; };
  const net = store.get('people')?.kgs || [], items = (net.length >= ks.length ? net : ks).slice(0, 6).map(k => ks.some(x => x.code === k.code) ? { key: k.code, name: k.name, lit: (share(prog.filter(x => x.kg === k.code)) || 0) / 100 } : { key: k.code, deco: true });
  const myT = S.d.staff.filter(s => s.visitable), myV = vis.filter(v => v.mine && v.closed && v.round === r), myS = myV.length ? myV.reduce((n, v) => n + v.score, 0) / myV.length : null, round = v => v == null ? '' : Math.round(v) + '%';
  const K = boss ? [[round(mean(res)) || '…', 'متوسط النتائج'], [`${res.length}/${tk}`, 'مربيات زُرن'], [round(share(prog)) || '…', 'أُنجز من البرنامج'], [of(prog, 'late'), 'أنشطة متأخرة']] : sup ? [[`${new Set(myV.map(v => v.teacher)).size}/${myT.length}`, 'مربيات زرتهن'], [myV.length, 'زيارات مغلقة'], [mine.length, 'زيارات مفتوحة'], [round(myS) || '…', 'متوسط النتائج']] : [];
  const step = (n, of, t, sub, href) => n < of && h`<a class="row" href="${href}"><span class="ring" style="--v:${of ? n / of * 100 : 0}">${n}/${of}</span><span class="grow"><b>${t}</b><small>${sub}</small></span>${ico('go')}</a>`;
  const setup = boss && tk > 0 && (noKg > 0 || noClass > 0 || !S.d.classes.length || (!vis.length && !sup)), acts = sumActs(prog), many = ks.length > 1 && boss;
  const hello = h`<p>${hour < 12 ? 'صباح الخير' : 'مساء الخير'}</p><h1>${short(m.name)}</h1><p>${[rolesOf(m), m.kg && name('kgs', m.kg), r && name('rounds', r)].filter(Boolean).join('، ')}</p>`, w = isWaha();
  const top = w && h`<section class="oasis">${view(true)}<div class="oasis-t">${hello}</div></section>`;
  return h`${top || ''}${!w && h`<section class="hero"><div class="hero-in"><div>${hello}</div>${city(items, 'none')}${K.length > 0 && h`<div class="kpis">${K.map(([v, t]) => h`<div><b><span class="ltr">${v}</span></b><small>${t}</small></div>`)}</div>`}</div></section>`}<div class="body ${w && 'over'}">${w && K.length > 0 && h`<div class="kcard">${K.map(([v, t]) => h`<div><b><span class="ltr">${v}</span></b><small>${t}</small></div>`)}</div>`}${installCard(true)}
  ${setup && h`<section class="steps"><h2>لإكمال الإعداد</h2><div class="list">${may('staff.manage') && step(tk - noKg, tk, 'روضة لكل مربية', 'حتى تزورها المشرفة', '#/manage/staff/nokg')}${step(tk - noKg - noClass, tk, 'قسم لكل مربية', 'حتى ترى أنشطتها', '#/manage/staff/nocls')}${step(new Set(vis.filter(v => v.closed).map(v => v.teacher)).size, tk, 'زيارة لكل مربية', 'في ' + name('rounds', r), '#/visits')}</div></section>`}
  ${sup && h`${mine.length > 0 && h`<section><h2>زيارات لم تُغلق</h2><div class="list">${mine.map(visitRow)}</div></section>`}${supList(vis, r)}`}
  ${boss && h`<div class="halves">${many && (prog.length > 0 || res.length > 0) && h`<section><div class="head"><h2>${D('kg', 1)}</h2>${canReports() && m.gm && h`<a class="link" href="#/reports/network">المقارنة الكاملة</a>`}</div><div class="${w ? 'courts' : 'list'}">${ks.map(k => { const p = prog.filter(x => x.kg === k.code), v = res.filter(x => x.kg === k.code), a = mean(v); return w ? h`<a class="court" href="#/reports/kg/${k.code}" style="--c:${kgColor(k.code)}"><span class="court-t"><b>${k.name}</b>${a != null ? h`<span class="score"><b class="num">${round(a)}</b>${gradeTag(a)}</span>` : h`<small>لا نتيجة</small>`}</span>${{ html: tree(share(p) || 0, kgColor(k.code)) }}<small>أُنجز <span class="ltr">${round(share(p) || 0)}</span></small><small>زُرن ${v.length} من ${teachers.filter(s => s.kg === k.code).length}</small>${of(p, 'late') > 0 && h`<small class="late">متأخر ${of(p, 'late')}</small>`}</a>` : h`<a class="row" href="#/reports/kg/${k.code}"><span class="tile" style="--c:${kgColor(k.code)}">${k.name.replace(/^ال/, '')[0]}</span><span class="grow"><b>${k.name}</b><small>زُرن ${v.length} من ${teachers.filter(s => s.kg === k.code).length}${of(p, 'late') > 0 && h`، <span class="late">متأخر ${of(p, 'late')}</span>`}</small><span class="bar"><i style="width:${share(p) || 0}%"></i></span></span><span class="score">${a != null ? h`<b class="num">${round(a)}</b>${gradeTag(a)}` : h`<small>لا نتيجة</small>`}</span>${ico('go')}</a>`; })}</div></section>`}
  ${(alerts.length > 0 || late.length > 0) && h`<section><h2>يحتاج متابعة</h2><div class="list">
   ${alerts.map(a => h`<a class="row" href="#/results/${r}/${a.teacher}">${face(a.teacher, a.name)}<span class="grow"><b>${short(a.name)}</b><small class="hot-t">الفرق بين المشرفات ${Math.round(a.gap)} نقطة</small></span>${ico('go')}</a>`)}
   ${late.slice(0, 5).map(c => h`<a class="row" href="#/lessons/${c.class}"><span class="tile" style="--c:${kgColor(c.kg)}">${c.name.slice(-1)}</span><span class="grow"><b>${c.name}</b><small>${name('kgs', c.kg)}. ${T('lesson.late', { عدد: c.late })}</small></span>${ico('go')}</a>`)}
   ${late.length > 5 && h`<a class="row" href="#/reports/progress"><span class="grow">كل الأقسام المتأخرة: <b>${late.length}</b></span>${ico('go')}</a>`}</div></section>`}</div>`}
  ${boss && acts.length > 0 && h`<section><h2>${L('progress')}</h2><div class="card">${arches(acts.map(a => ({ ...a, act: 'goLessons' })))}${archKey()}</div></section>`}</div>`;
}
const kgColor = k => KG_COLORS[((+String(k).slice(1) || 1) - 1) % 6];
function supList(vis, r) {
  const t = S.d.staff.filter(s => s.visitable), mine = vis.filter(v => v.mine && v.round === r), rank = s => { const v = mine.filter(x => x.teacher === s.code); return v.some(x => !x.closed) ? 1 : v.length ? 2 : 0; };
  return h`<section><div class="head"><h2>${L('teacher', 1)}</h2>${roundsOpen().length > 0 && t.length > 0 && h`<button class="btn small" data-a="newVisit">${ico('plus')}زيارة جديدة</button>`}</div>
  ${S.d.rounds.length > 1 && chips('setRound', S.d.rounds.map(x => [x.code, x.name]), r, D('round'))}
  ${t.length ? h`<div class="list">${t.sort((a, b) => rank(a) - rank(b)).map(s => { const v = mine.filter(x => x.teacher === s.code), o = v.find(x => !x.closed), c = v.filter(x => x.closed); return h`<button class="row" data-a="${o ? 'openVisit' : 'newVisit'}" data-v="${o ? o.id : s.code}">${face(s.code, s.name, 's' + rank(s))}<span class="grow"><b>${s.name}</b><small>${S.d.me.kg !== s.kg && name('kgs', s.kg) + '. '}${o ? 'زيارة مفتوحة' : c.length ? `زيارات مغلقة في هذه الجولة: ${c.length}` : 'لم تُزر في هذه الجولة'}</small></span>${c.length > 0 && h`<b class="num">${pct(c.reduce((a, x) => a + x.score, 0) / c.length)}</b>`}${ico('go')}</button>`; })}</div>` : empty('لا توجد مربيات لزيارتهن بعد', 'يظهرن هنا عندما تُحدَّد روضة كل مربية والروضات التي تزورينها.')}</section>`;
}

/* ---------- الزيارات ---------- */
const visitRow = v => h`<a class="row" href="#/visit/${v.id}">${face(v.teacher, v.teacher_name, v.closed ? 's2' : 's1')}<span class="grow"><b>${v.teacher_name}</b><small>${[!v.mine && 'المشرفة: ' + short(v.sup_name), name('kgs', v.kg), name('rounds', v.round), dDay(v.closed_at || v.opened_at)].filter(Boolean).join('، ')}</small></span>${v.hidden ? h`<span class="lockd" title="${MSG['visit.hidden']}">${ico('lock')}</span>` : v.closed ? h`<span class="score"><b class="num">${pct(v.score)}</b>${gradeTag(v.score)}</span>` : h`<span class="open">مفتوحة</span>`}</a>`;
async function pageVisits() {
  const f = S.view.visits ||= { r: '', kg: '', st: '' }, all = await get('visits_list', { p_round: null }), kgs = [...new Set(all.map(v => v.kg))], rs = [...new Set(all.map(v => v.round))];
  const l = all.filter(v => (!f.r || v.round === f.r) && (!f.kg || v.kg === f.kg) && (!f.st || (f.st === 'o') === !v.closed));
  const op = all.filter(v => !v.closed).length; return h`${page(D('visit', 1), all.length ? `المغلقة ${all.length - op}، المفتوحة ${op}` : '', { act: h`<div class="acts2">${blankBtn()}${S.d.me.sup && roundsOpen().length > 0 && h`<button class="btn" data-a="newVisit">${ico('plus')}زيارة جديدة</button>`}</div>` })}<div class="body">
  ${all.length > 0 && h`<div class="filters">${rs.length > 1 && chips('fRound', [['', 'كل الجولات'], ...S.d.rounds.filter(r => rs.includes(r.code)).map(r => [r.code, r.name])], f.r, D('round'))}${kgs.length > 1 && chips('fKg', [['', 'كل الروضات'], ...kgs.map(k => [k, name('kgs', k)])], f.kg, D('kg'))}${chips('fSt', [['', 'الكل'], ['o', 'المفتوحة'], ['c', 'المغلقة']], f.st, 'الحالة')}</div>`}
  ${l.length ? h`<div class="list">${l.map(visitRow)}</div>` : all.length ? empty('لا توجد زيارات بهذا الاختيار') : empty('لم تبدأ الزيارات بعد', S.d.me.sup ? 'ابدئي بزيارة أول مربية.' : 'تظهر الزيارات هنا عندما تبدأ المشرفات.')}</div>`;
}
async function sheetNew(teacher) { // الجولة أولًا، ثم من لم تُزر فيها بعد
  const rs = roundsOpen(), t = S.d.staff.filter(s => s.visitable), vis = (await get('visits_list', { p_round: null }).catch(() => [])).filter(v => v.mine);
  Q.filter(o => o.fn === 'visit_open' && !vis.some(v => v.id === o.a.p_id)).forEach(o => vis.push({ id: o.a.p_id, teacher: o.a.p_teacher, round: o.a.p_round, closed: false, mine: true }));
  const nv = S.nv = { t: teacher || '', r: rs.length === 1 ? rs[0].code : '', all: false, q: '' }, one = new Set(t.map(s => s.kg)).size < 2;
  const mineOf = c => vis.filter(v => v.teacher === c && v.round === nv.r), openOf = c => mineOf(c).find(v => !v.closed);
  const row = s => { const o = openOf(s.code), n = mineOf(s.code).length, sub = [!one && name('kgs', s.kg), n > 0 && !o && `زيارات سابقة: ${n}`].filter(Boolean).join('، '); return o ? h`<button type="button" class="row" data-a="openVisit" data-v="${o.id}">${face(s.code, s.name, 's1')}<span class="grow"><b>${s.name}</b><small>${sub}</small></span><span class="open">أكملي المفتوحة</span></button>` : h`<button type="button" class="row opt" data-a="nvTeacher" data-v="${s.code}" aria-pressed="${String(nv.t === s.code)}">${face(s.code, s.name, n ? 's2' : '')}<span class="grow"><b>${s.name}</b>${sub && h`<small>${sub}</small>`}</span><i class="dot"></i></button>`; };
  const names = () => {
    const q = fold(nv.q), rest = t.filter(s => !mineOf(s.code).length), seen = t.filter(s => mineOf(s.code).length), hit = s => !q || q.split(' ').every(w => fold(s.name + ' ' + name('kgs', s.kg)).includes(w)), sort = l => l.filter(hit).sort((a, b) => (a.kg || '').localeCompare(b.kg || '') || a.name.localeCompare(b.name, 'ar')), a = sort(rest), b = sort(seen), show = nv.all || (nv.t && mineOf(nv.t).length) || (q && !a.length);
    return h`${rest.length ? a.length > 0 && h`<div class="list flat">${a.map(row)}</div>` : h`<p class="muted pad">زرتِ كل المربيات في هذه الجولة.</p>`}${!a.length && !b.length && h`<p class="muted pad">لا يوجد اسم مطابق.</p>`}${b.length > 0 && (show ? h`<p class="lead" style="margin:12px 0 0">زرتهن في هذه الجولة</p><div class="list flat">${b.map(row)}</div>` : h`<button type="button" class="link" data-a="nvAll">إظهار من زرتهن في هذه الجولة (${seen.length})</button>`)}`;
  };
  const body = () => {
    const c = S.d.classes.filter(c => c.active && (c.teacher1 === nv.t || c.teacher2 === nv.t)); if (!c.some(x => x.code === nv.c)) nv.c = c.length === 1 ? c[0].code : ''; const left = t.filter(s => !mineOf(s.code).length).length;
    return h`<form id="f-visit"><div class="field"><span>${D('round')}</span>${chips('nvRound', rs.map(r => [r.code, r.name]), nv.r, D('round'))}</div>
    ${nv.r ? h`<div class="field"><span>${L('teacher')}<small class="cnt">لم تُزر بعد: ${left} من ${t.length}</small></span>${t.length > 7 && h`<div class="search">${ico('search')}<input id="nv-q" type="search" autocomplete="off" placeholder="ابحث بالاسم أو الروضة" aria-label="ابحث بالاسم أو الروضة" value="${nv.q}"></div>`}<div id="nv-l" class="pick">${names()}</div></div>
    ${c.length > 1 && h`<div class="field"><span>${D('class')}</span>${chips('nvClass', c.map(x => [x.code, x.name]), nv.c, D('class'))}</div>`}<p class="err" id="err" role="alert"></p><button class="btn big" ${{ html: nv.t ? '' : 'disabled' }}>بدء الزيارة</button>` : h`<p class="muted">اختاري الجولة أولًا، فتظهر المربيات اللاتي لم تزوريهن فيها بعد.</p>`}</form>`;
  };
  nv.draw = () => {
    if (nv.t && nv.r && openOf(nv.t)) nv.t = ''; const y = $('#nv-l')?.scrollTop || 0; $('.panel-body').innerHTML = out(body()); if ($('#nv-l')) $('#nv-l').scrollTop = y;
    if ($('#nv-q')) $('#nv-q').oninput = e => { nv.q = e.target.value; $('#nv-l').innerHTML = out(names()); };
  };
  sheet('زيارة جديدة', ''); nv.draw(); if (nv.t) $('#nv-l [aria-pressed=true]')?.scrollIntoView({ block: 'nearest' });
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
const visitHead = v => page(v.teacher_name, [name('kgs', v.kg), v.class && name('classes', v.class), !v.mine && 'المشرفة: ' + short(v.sup_name)].filter(Boolean).join('، '), { back: crumbs('#/visits', D('visit', 1)) });
const STEP = ['#B8392F', '#C8701F', '#A88414', '#5F8F35', '#22804F'], markVars = (m, v) => { const k = (m ?? v.min) - v.min, n = v.max - v.min; return `--k:${k};--n:${n + 1};--m:${STEP[Math.round(k / n * 4)]}`; };
const groupAxes = m => { const g = []; m.forEach(x => { let a = g.find(y => y.n === x.axis); if (!a) g.push(a = { n: x.axis, l: [] }); a.l.push(x); }); return g; };
function visitEdit(v) {
  const rs = S.d.rounds.filter(r => r.active || r.code === v.round), scale = Array.from({ length: v.max - v.min + 1 }, (_, i) => v.min + i), cs = S.d.classes.filter(c => c.active && (c.teacher1 === v.teacher || c.teacher2 === v.teacher));
  return h`${visitHead(v)}<div class="body visit"><section class="plain"><h2>${D('round')}</h2>${chips('vRound', rs.map(r => [r.code, r.name]), v.round, D('round'))}${cs.length > 1 && h`<h2>${D('class')}</h2>${chips('vClass', cs.map(c => [c.code, c.name]), v.class, D('class'))}`}</section>
  <section><div class="head"><h2>${D('session', 1)}</h2><button class="btn small ghost" id="more" data-a="sess" ${{ html: v.sessions.length ? '' : 'hidden' }}>${ico('plus')}إضافة حصة</button></div><div id="sess">${sessRows(v, true)}</div></section>
  <div id="grid" ${{ html: v.sessions.length ? '' : 'class="shut-in" inert' }}>${groupAxes(v.marks).map(a => h`<section class="axis"><div class="head"><h2>${a.n}</h2><span class="muted" data-axis="${a.n}">${a.l.filter(x => x.mark != null).length}/${a.l.length}</span></div>${a.l.map(x => h`<div class="item" id="i-${x.item}"><p id="t-${x.item}">${x.text}${x.weight === 3 && h` <span class="key-item">أساسي</span>`}</p><div class="marks ${x.mark != null && 'has'}" role="radiogroup" aria-labelledby="t-${x.item}" style="${markVars(x.mark, v)}">${scale.map((n, i) => h`<button role="radio" aria-checked="${String(x.mark === n)}" class="${x.mark != null && n <= x.mark ? 'f' : ''}" data-a="mark" data-i="${x.item}" data-v="${n}" style="--h:${i}">${n}</button>`)}</div></div>`)}</section>`)}</div>
  ${v.marks.every(x => x.mark == null) && !v.log?.length && h`<button class="link danger" data-a="cancelVisit">حذف هذه الزيارة</button>`}
  <div class="dock"><div class="dock-beads" aria-hidden="true">${v.marks.map(x => h`<i data-b="${x.item}" class="${x.mark != null && 'f'}"></i>`)}</div><span id="left"></span><button class="btn" data-a="closeVisit">إغلاق الزيارة</button></div></div>`;
}
const sessRows = (v, ed) => v.sessions.length ? h`<div class="list">${v.sessions.map((s, i) => h`<${{ html: ed ? `button data-a="sess" data-v="${i}"` : 'div' }} class="row"><span class="dchip"><b>${new Date(s.date + 'T12:00').getDate()}</b>${fmt({ month: 'short' }).format(new Date(s.date + 'T12:00'))}</span><span class="grow"><b>${s.activity ? name('activities', s.activity) : L('session') + ' ' + (i + 1)}</b><small>${[s.from && `${s.from.slice(0, 5)}${s.to ? ' إلى ' + s.to.slice(0, 5) : ''}`, s.title].filter(Boolean).join('، ')}</small></span>${ed && ico('edit')}</${{ html: ed ? 'button' : 'div' }}>`)}</div>` : ed ? h`<div class="first"><span class="first-n">1</span><span class="grow"><b>سجّلي الحصة الأولى</b><small>تُفتح البنود للتنقيط بعدها.</small></span><button class="btn" data-a="sess">${ico('plus')}إضافة حصة</button></div>` : '';
pageVisit.after = () => { if (S.v && S.v.mine && !S.v.closed) left(); };
function left() { const v = S.v, n = v.marks.filter(x => x.mark == null).length; $('#left').textContent = !v.sessions.length ? 'ابدئي بالحصة' : n ? `بقي ${n}` : 'اكتمل التنقيط'; }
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
  if (!v.marks) return h`${visitHead(v)}<div class="body">${empty('الزيارة ما زالت مفتوحة', 'تظهر النتيجة بعد أن تغلقها المشرفة.')}</div>`;
  const re = (v.log || []).filter(x => x.action !== 'open' && x.action !== 'close'), act = { mark: x => `${v.marks.find(m => m.item === x.item)?.text}: من ${x.old} إلى ${x.new ?? 'فارغ'}`, reopen: x => 'أعاد فتح الزيارة' + (x.new ? '، والسبب: ' + x.new : ''), round: x => `غيّر الجولة من ${name('rounds', x.old)} إلى ${name('rounds', x.new)}` };
  return h`${visitHead(v)}<div class="body"><section class="result">${archScore(v.score, S.d.grades, [], { text: pct(v.score) })}<p class="muted">${name('rounds', v.round)}، أُغلقت في ${dFull(v.closed_at)}</p>
  <div class="acts">${v.can_print && h`<button class="btn" data-a="printVisit">${ico('print')}طباعة التقرير</button>`}${v.can_reopen && h`<button class="btn ghost" data-a="reopen">إعادة فتح</button>`}</div>${v.mine && v.reopen_until && !S.d.me.gm && h`<p class="muted" style="margin-top:8px;font-size:.84rem">${v.can_reopen ? `يمكنك تصحيحها حتى ${dTime(v.reopen_until)}.` : 'انتهت مهلة التصحيح. اطلبي إعادة الفتح من المدير العام.'}</p>`}</section>
  ${groupAxes(v.marks).map(a => h`<section class="axis"><div class="head"><h2>${a.n}</h2><b class="num">${pct(axisScore(a.l, v))}</b></div>${a.l.map(x => h`<div class="item ro"><p>${x.text}</p><span class="pips" role="img" aria-label="${x.mark} من ${v.max}" style="${markVars(x.mark, v)}">${Array.from({ length: v.max - v.min + 1 }, (_, i) => h`<i class="${v.min + i <= x.mark && 'f'}"></i>`)}<b>${x.mark}</b></span></div>`)}</section>`)}
  <section><h2>${D('session', 1)}</h2>${sessRows(v)}</section>${re.length > 0 && h`<section><h2>التعديلات</h2><ul class="log">${re.map(x => h`<li><b>${short(x.by)}</b> ${act[x.action]?.(x) || x.action}<small>${dFull(x.at)}</small></li>`)}</ul></section>`}</div>`;
}

/* ---------- نتائج الجولة ---------- */
async function pageResults(r, t) {
  r ||= curRound(); if (!r) return h`${page('نتائج الجولة', '', { back: crumbs('#/reports', 'التقارير') })}<div class="body">${empty('لا توجد جولات', 'تُضاف الجولات من ورقة «الجولات» في ملف الإعدادات.')}</div>`;
  const all = await get('round_results', { p_round: r }); if (t) return resultOne(r, all.find(x => x.teacher === t));
  const f = S.view.rkg || '', kgs = [...new Set(all.map(x => x.kg))], l = all.filter(x => !f || x.kg === f).sort((a, b) => (b.avg ?? -1) - (a.avg ?? -1)), seen = l.filter(x => !x.hidden);
  return h`${page('نتائج الجولة', name('rounds', r), { back: crumbs('#/reports', 'التقارير') })}<div class="body"><div class="filters">${S.d.rounds.length > 1 && chips('rRound', S.d.rounds.map(x => [x.code, x.name]), r, D('round'))}${kgs.length > 1 && chips('rKg', [['', 'كل الروضات'], ...kgs.map(k => [k, name('kgs', k)])], f, D('kg'))}</div>
  ${l.length ? h`${seen.length > 1 && h`<p class="lead">${L('teacher', 1)}: <b>${l.length}</b>، ومتوسطهن <b>${pct(seen.reduce((a, x) => a + x.avg, 0) / seen.length)}</b></p>`}<div class="list">${l.map(x => h`<a class="row tall" href="#/results/${r}/${x.teacher}">${face(x.teacher, x.name)}<span class="grow"><span class="head"><b>${x.name}</b>${x.hidden ? h`<span class="lockd">${ico('lock')}</span>` : h`<span class="score"><b class="num">${pct(x.avg)}</b>${gradeTag(x.avg)}</span>`}</span><small>${name('kgs', x.kg)}، ${x.sups.map(s => short(s.name)).join(' و')}</small>${x.hidden ? h`<small>${MSG['visit.hidden']}</small>` : gauge(x.sups.map(s => ({ v: s.avg, name: s.name, tag: s.name[0] })), x.avg)}${x.alert && h`<small class="hot-t">${ico('alert')}الفرق بين المشرفات ${Math.round(x.gap)} نقطة</small>`}</span></a>`)}</div>` : empty('لا توجد زيارات مغلقة في هذه الجولة', 'تظهر النتيجة والمقارنة بعد إغلاق أول زيارة.')}</div>`;
}
async function resultOne(r, x) {
  const back = crumbs('#/results/' + r, 'نتائج الجولة'); if (!x) return h`${page('النتائج', '', { back })}<div class="body">${empty('لا توجد نتيجة لهذه المربية في هذه الجولة')}</div>`; const head = page(x.name, name('kgs', x.kg) + '، ' + name('rounds', r), { back });
  if (x.hidden) return h`${head}<div class="body">${empty('النتيجة مخفية الآن', MSG['visit.hidden'])}</div>`;
  const vis = (await get('visits_list', { p_round: null })).filter(v => v.teacher === x.teacher && v.round === r && v.closed);
  const full = await Promise.all(vis.map(v => get('visit_get', { p_id: v.id }))); S.res = { r, x, full };
  const by = x.sups.map(s => ({ ...s, v: full.filter(v => v.sup === s.sup) })), m = (s, i) => { const a = s.v.map(v => v.marks.find(k => k.item === i)?.mark).filter(n => n != null); return a.length ? a.reduce((p, n) => p + n, 0) / a.length : null; }, base = allItems(full);
  const supC = ['#2C6FA8', '#C0563F', '#6E5A97', '#BF861F', '#1F8787']; return h`${head}<div class="body"><section class="result">${archScore(x.avg, S.d.grades, x.sups.length > 1 ? x.sups.map((s, i) => ({ v: s.avg, tag: s.name[0], color: supC[i % 5] })) : [], { text: pct(x.avg) })}
  ${x.alert && h`<p class="hot-t">${ico('alert')}${T('gap.alert', { المربية: short(x.name), المعلمة: short(x.name), فرق: Math.round(x.gap) })}</p>`}
  <div class="list flat">${x.sups.map((s, i) => h`<div class="row"><span class="tile round" style="--c:${supC[i % 5]}">${s.name[0]}</span><span class="grow"><b>${s.name}</b><small>زيارات مغلقة: ${s.visits}</small></span><b class="num">${pct(s.avg)}</b></div>`)}</div><div class="acts">${vis.some(v => v.can_print) && h`<button class="btn" data-a="sheetPrint">${ico('print')}طباعة التقرير</button>`}<a class="btn ghost" href="#/reports/teacher/${x.teacher}">ملخص المربية</a></div></section>
  ${groupAxes(base).map(a => h`<section class="axis"><h2>${a.n}</h2><table class="cmp"><thead><tr><th>${D('item')}</th>${by.map(s => h`<th title="${s.name}">${short(s.name)}</th>`)}</tr></thead><tbody>${a.l.map(i => { const c = by.map(s => m(s, i.item)), ok = c.filter(n => n != null), far = ok.length > 1 && Math.max(...ok) - Math.min(...ok) >= 2; return h`<tr class="${far && 'far'}"><td>${i.text}</td>${c.map(n => h`<td><b>${n == null ? '' : Math.round(n * 10) / 10}</b></td>`)}</tr>`; })}</tbody></table></section>`)}
  <section><h2>${D('visit', 1)}</h2><div class="list">${vis.map(visitRow)}</div></section></div>`;
}
const allItems = full => { const s = new Map(); full.forEach(v => v.marks.forEach(m => s.has(m.item) || s.set(m.item, m))); return [...s.values()]; };

/* ---------- الأنشطة ---------- */
async function pageLessons(c) {
  const prog = await get('progress'), me = S.d.me;
  if (!c && prog.length === 1) c = prog[0].class;
  if (!c) {
    const kgs = [...new Set(prog.map(x => x.kg))], f = kgs.includes(S.view.lkg) ? S.view.lkg : '', l = prog.filter(x => !f || x.kg === f);
    return h`${page(L('progress'), prog.length ? `الأقسام ${prog.length}` : '')}<div class="body">${kgs.length > 1 && chips('lKg', [['', 'كل الروضات'], ...kgs.map(k => [k, name('kgs', k)])], f, D('kg'))}
    ${l.length ? h`<div class="list">${l.map(x => h`<a class="row" href="#/lessons/${x.class}"><span class="tile" style="--c:${kgColor(x.kg)}">${x.name.slice(-1)}</span><span class="grow"><b>${x.name}</b><small>${[kgs.length > 1 && name('kgs', x.kg), name('levels', x.level), teacherName(x)].filter(Boolean).join('، ')}</small><span class="bar"><i style="width:${x.total ? x.done / x.total * 100 : 0}%"></i></span></span><span class="score"><b class="num ltr">${x.done}/${x.total}</b>${x.late > 0 && h`<span class="late">متأخر ${x.late}</span>`}</span>${ico('go')}</a>`)}</div>` : empty(me.teacher ? 'لم يُسند إليك قسم بعد' : 'لا توجد أقسام بعد', me.teacher ? 'تظهر أنشطتك هنا عندما تُسند إليك المديرة قسمًا.' : 'تظهر السيرورة عندما تُضاف الأقسام مع مربياتها.', may('class.manage') && h`<a class="btn" href="#/manage/classes">إضافة قسم</a>`)}</div>`;
  }
  const d = await get('class_lessons', { p_class: c }), info = prog.find(x => x.class === c) || by('classes', c); Q.filter(o => o.fn === 'lesson_set' && o.a.p_class === c).forEach(o => { const l = d.lessons.find(x => x.code === o.a.p_lesson); if (l) { l.done_on = o.a.p_date; if (l.done_on) l.late = false; } });
  S.cl = { c, d, info }; const ms = MONTHS.filter(m => d.lessons.some(l => l.month === m)), now = new Date().getMonth() + 1; if (S.view.lc !== c) { S.view.lc = c; S.view.act = ''; S.view.month = ms.includes(now) ? now : ms.at(-1); }
  return h`${page(info.name || '', [name('kgs', info.kg || info.kg_code), name('levels', info.level || info.level_code), !onlyTeacher() && teacherName(info)].filter(Boolean).join('، '), { back: prog.length > 1 && crumbs('#/lessons', L('progress')), act: onlyTeacher() && blankBtn() })}<div class="body">${onlyTeacher() && installCard(true)}<div class="card" id="street"></div><div id="lessons"></div></div>`;
}
pageLessons.after = () => { if ($('#street')) drawLessons(); };
const teacherName = x => [x.teacher1, x.teacher2].filter(Boolean).map(t => short(name('staff', t))).join(' و');
const wires = () => { const { d } = S.cl, w = S.view; return S.d.activities.filter(a => d.lessons.some(l => l.activity === a.code)).map(a => { const x = d.lessons.filter(y => y.activity === a.code); return { key: a.code, name: a.name, color: a.color, total: x.length, done: x.filter(y => y.done_on).length, late: x.filter(y => y.late && !y.done_on).length, act: 'fAct', on: !w.act || w.act === a.code, solo: w.act === a.code }; }); };
function lessonsBody() {
  const { d } = S.cl, w = S.view, acts = S.d.activities.filter(a => d.lessons.some(l => l.activity === a.code)), ms = MONTHS.filter(m => d.lessons.some(l => l.month === m)), l = d.lessons.filter(x => x.month === w.month && (!w.act || x.activity === w.act));
  return h`<div class="months" role="group" aria-label="الشهر">${ms.map(m => { const x = d.lessons.filter(y => y.month === m), n = x.filter(y => y.done_on).length; return h`<button data-a="month" data-v="${m}" aria-pressed="${String(m === w.month)}">${monthName(m)}<small>${n}/${x.length}</small><span class="bar"><i style="width:${x.length ? n / x.length * 100 : 0}%"></i></span></button>`; })}</div>
  ${w.act && h`<p class="lead">${name('activities', w.act)} فقط. <button class="link" data-a="fAct" data-v="${w.act}">إظهار كل الأنشطة</button></p>`}
  ${acts.filter(a => l.some(x => x.activity === a.code)).map(a => h`<section class="act" style="--c:${a.color}"><h2>${glyph(a.code, a.color, 'badge')}${a.name}</h2><div class="cards">${l.filter(x => x.activity === a.code).map(x => { const inner = h`<span class="cube">${x.done_on && ico('check')}</span><span class="grow"><b>${x.title}</b>${x.done_on ? h`<small>${dDay(x.done_on)}${!d.can_log && x.by ? '، ' + short(x.by) : ''}</small>` : x.late && h`<small class="late">متأخر</small>`}</span>${x.locked && ico('lock')}`, k = `lesson ${x.done_on ? 'd' : ''}`; return d.can_log ? h`<button class="${k}" data-a="lesson" data-v="${x.code}">${inner}</button>` : h`<div class="${k}">${inner}</div>`; })}</div></section>`)}`;
}
function drawLessons() { const b = $('#lessons'); if (!b || !$('#street')) return; $('#street').innerHTML = out(h`${arches(wires())}${archKey()}`); const y = $('.months', b)?.scrollLeft; b.innerHTML = out(lessonsBody()); if (y != null) $('.months', b).scrollLeft = y; else play(b); }
function sheetLesson(code) {
  const x = S.cl.d.lessons.find(l => l.code === code); if (x.locked) return toast(T('lesson.locked', { أيام: S.d.settings.edit_days }), true);
  sheet(x.title, h`<form id="f-lesson" data-v="${code}"><p class="muted">${name('activities', x.activity)}، ${monthName(x.month)}</p><label class="field"><span>تاريخ الإنجاز</span><input type="date" id="l-d" required max="${isoToday()}" min="${S.d.settings.season.slice(0, 4)}-09-01" value="${x.done_on || isoToday()}"></label><button class="btn big">${x.done_on ? 'حفظ التاريخ' : 'تسجيل الإنجاز'}</button>${x.done_on && h`<button type="button" class="link danger" data-a="undoLesson" data-v="${code}">لم يُنجز بعد، ألغِ التسجيل</button>`}</form>`);
}
function setLesson(code, date) {
  const x = S.cl.d.lessons.find(l => l.code === code), was = x.done_on; x.done_on = date; if (date) x.late = false;
  store.set('c:class_lessons:' + JSON.stringify({ p_class: S.cl.c }), S.cl.d); forget('progress', 'report_data'); push('lesson_set', { p_class: S.cl.c, p_lesson: code, p_date: date }); closeSheet(); drawLessons(); toast(date ? (was ? 'حُفظ التاريخ.' : T('lesson.done')) : 'أُلغي التسجيل.');
}

/* ---------- الإدارة ---------- */
const ROLES = [['gm', 'gm'], ['head', 'head'], ['sup', 'sup'], ['teacher', 'teacher']];
async function pageManage(tab, f) {
  const t = [['staff', may('staff.manage') ? 'الموظفون' : L('teacher', 1), ['staff.manage', 'teacher.manage', 'code.reset']], ['classes', D('class', 1), ['class.manage']], ['scopes', L('sup', 1), ['assign.manage']], ['kgs', D('kg', 1), ['kg.manage']]].filter(x => x[2].some(k => may(k))); tab = t.some(x => x[0] === tab) ? tab : t[0][0]; S.view.tab = tab;
  const body = { staff: mStaff, classes: mClasses, scopes: mScopes, kgs: mKgs }[tab](f);
  return h`${page('الإدارة', S.d.me.gm ? '' : name('kgs', S.d.me.kg))}<div class="body"><div class="seg" role="group">${t.map(x => h`<a href="#/manage/${x[0]}" aria-current="${x[0] === tab ? 'page' : 'false'}">${x[1]}</a>`)}</div>${body}</div>`;
}
const clsOf = c => S.d.classes.filter(x => x.active && (x.teacher1 === c || x.teacher2 === c));
function mStaff(f) {
  const v = S.view.ms ||= { q: '', kg: '' }; if (f === 'nokg') v.kg = '-'; if (f === 'nocls') v.kg = '+'; const big = may('staff.manage'), list = S.d.staff.filter(s => s.code && (big || s.teacher));
  const kgs = [...new Set(list.map(s => s.kg).filter(Boolean))], no = list.some(s => !s.kg && !s.gm), bare = s => s.teacher && s.active && s.kg && !clsOf(s.code).length;
  pageManage.after = () => { const q = $('#mq'); if (!q) return; const go = () => { v.q = q.value; const t = fold(q.value), l = list.filter(s => (!v.kg || (v.kg === '-' ? !s.kg && !s.gm : v.kg === '+' ? bare(s) : s.kg === v.kg)) && (!t || t.split(' ').every(w => fold(s.name).includes(w)))); $('#ml').innerHTML = out(l.length ? l.map(s => h`<button class="row ${!s.active && 'off'}" data-a="staff" data-v="${s.code}">${face(s.code, s.name)}<span class="grow"><b>${s.name}</b><small>${[big && rolesOf(s), big && (s.kg ? name('kgs', s.kg) : !s.gm && 'بلا روضة'), clsOf(s.code).map(c => c.name).join(' و'), !s.active && 'متوقفة', s.entered === false && 'لم تدخل بعد'].filter(Boolean).join('، ')}</small></span>${bare(s) && h`<span class="tag">بلا قسم</span>`}${ico('go')}</button>`) : h`<p class="muted" style="padding:14px">لا يوجد اسم مطابق.</p>`); }; q.oninput = go; go(); };
  const picks = [['', 'الكل'], ...(no ? [['-', 'بلا روضة']] : []), ...(list.some(bare) ? [['+', 'بلا قسم']] : []), ...(kgs.length > 1 ? kgs.sort().map(k => [k, name('kgs', k)]) : [])];
  return h`<div class="head">${may('teacher.manage') && h`<button class="btn" data-a="addTeacher">${ico('plus')}إضافة مربية</button>`}${big && h`<button class="btn ghost" data-a="addBoss">${ico('plus')}إضافة مديرة أو مشرفة</button>`}<div class="search"${{ html: ' style="flex-basis:220px"' }}>${ico('search')}<input id="mq" type="search" placeholder="ابحث بالاسم" aria-label="ابحث بالاسم" value="${v.q}"></div></div>${picks.length > 1 && chips('mKg', picks, v.kg, D('kg'))}<div class="list" id="ml"></div>`;
}
const rolesOf = s => ROLES.filter(r => s[r[0]]).map(r => L(r[1])).join(' و');
function sheetStaff(code, kind = 'teacher') {
  const s = code ? by('staff', code) : { active: true, teacher: kind === 'teacher', kg: S.d.me.gm ? '' : S.d.me.kg }, big = may('staff.manage', s.kg), can = big || (may('teacher.manage', s.kg || S.d.me.kg) && !(s.gm || s.head || s.sup)), reset = code && may('code.reset', s.kg) && (S.d.me.gm || (!s.gm && (!s.head || s.code === S.d.me.code)));
  const kgs = S.d.kgs.filter(k => k.active && (big || may('teacher.manage', k.code))), plain = kind === 'teacher' && (!code || (s.teacher && !s.gm && !s.head && !s.sup)), roles = big && !(plain && !code), own = kgs.length === 1 ? kgs[0] : null;
  sheet(code ? s.name : plain ? 'إضافة مربية' : 'إضافة مديرة أو مشرفة', h`${can ? h`<form id="f-staff" data-v="${code}"><label class="field"><span>اللقب والاسم</span><input id="m-n" required maxlength="80" autocomplete="off" value="${s.name}"></label>${own ? h`<input type="hidden" id="m-k" value="${own.code}">` : h`<label class="field"><span>${D('kg')}</span><select id="m-k">${opts(kgs.map(k => [k.code, k.name]), s.kg, 'اختر')}</select></label>`}
  ${roles ? h`<fieldset class="field"><legend>الصفات</legend><div class="boxed">${ROLES.filter(r => r[0] !== 'gm' || S.d.me.gm).map(r => h`<label class="check"><input type="checkbox" name="role" value="${r[0]}" ${{ html: s[r[0]] ? 'checked' : '' }}><span>${L(r[1])}</span></label>`)}</div></fieldset>` : h`<input type="hidden" name="only" value="teacher">`}<div id="m-c"></div>
  <label class="field"><span>سنوات الخبرة (اختياري)</span><input id="m-y" type="number" min="0" max="60" inputmode="numeric" value="${s.years}"></label>${code && h`<label class="check"><input type="checkbox" id="m-a" ${{ html: s.active ? 'checked' : '' }}><span>تعمل الآن</span></label>`}<p class="err" id="err" role="alert"></p><button class="btn big">${code ? 'حفظ' : plain ? 'إضافة المربية' : 'إضافة'}</button></form>` : h`<p class="muted">${rolesOf(s)}، ${name('kgs', s.kg)}</p>`}${reset && h`<button class="btn ghost big" data-a="resetCode" data-v="${code}">إعطاء رمز دخول جديد</button>`}`);
  if (!can) return; // أقسام المربية: تُربط بها هنا، أو يُفتح لها قسم جديد
  const kEl = $('#m-k'), draw = () => {
    const k = kEl.value, isT = $('#f-staff [name=only]') || $('#f-staff [name=role][value=teacher]')?.checked, box = $('#m-c'); if (!isT || !k || !may('class.manage', k)) { box.innerHTML = ''; return; }
    const l = S.d.classes.filter(c => c.active && c.kg_code === k);
    box.innerHTML = out(h`<fieldset class="field"><legend>قسمها</legend><div class="boxed">${l.map(c => { const on = code && (c.teacher1 === code || c.teacher2 === code), o = [c.teacher1, c.teacher2].filter(t => t && t !== code), full = !on && o.length > 1; return h`<label class="check"><input type="checkbox" name="cls" value="${c.code}" ${{ html: on ? 'checked' : full ? 'disabled' : '' }}><span>${c.name}<small>${full ? 'فيه مربيتان' : o.length ? 'مع ' + o.map(t => short(name('staff', t))).join(' و') : on ? name('levels', c.level_code) : 'بلا مربية'}</small></span></label>`; })}<label class="check"><input type="checkbox" id="nc"><span>قسم جديد لها</span></label></div></fieldset><div class="sub" id="nc-b" hidden><label class="field"><span>اسم القسم</span><input id="nc-n" maxlength="60" placeholder="مثال: البراعم أ"></label><div class="field"><span>${D('level')}</span><div class="radios">${S.d.levels.map((x, i) => h`<label class="check"><input type="radio" name="nlv" value="${x.code}" ${{ html: i ? '' : 'checked' }}><span>${x.name}<small>${x.age}</small></span></label>`)}</div></div><div class="two"><label class="field"><span>الذكور</span><input id="nc-b1" type="number" min="0" max="99" inputmode="numeric" value="0"></label><label class="field"><span>الإناث</span><input id="nc-g1" type="number" min="0" max="99" inputmode="numeric" value="0"></label></div></div>`);
    $('#nc').onchange = e => { $('#nc-b').hidden = !e.target.checked; $('#nc-n').required = e.target.checked; if (e.target.checked) $('#nc-n').focus(); };
  };
  if (kEl.tagName === 'SELECT') kEl.onchange = draw; $$('#f-staff [name=role]').forEach(x => x.onchange = draw); draw();
}
function showCode(n, c) { sheet('رمز الدخول الأول', h`<p>${n}</p><p class="new-code" dir="ltr">${c}</p><p class="muted">سلّمه يدًا بيد. يعمل لأول دخول فقط، ثم يُختار رمز خاص. ستجده أيضًا في ورقة «الموظفون» بعد المزامنة.</p><button class="btn big" data-a="closeSheet">تم</button>`); }
function mClasses() {
  const l = S.d.classes, g = [...new Set(l.map(c => c.kg_code))];
  return h`<div class="head"><p class="lead">${D('class', 1)}: <b>${l.filter(c => c.active).length}</b>، الأطفال: <b>${l.filter(c => c.active).reduce((a, c) => a + c.boys + c.girls, 0)}</b></p><button class="btn" data-a="class">${ico('plus')}إضافة</button></div>${l.length ? g.map(k => h`<section><h2>${name('kgs', k)}</h2><div class="list">${l.filter(c => c.kg_code === k).map(c => h`<button class="row ${!c.active && 'off'}" data-a="class" data-v="${c.code}"><span class="tile" style="--c:${kgColor(c.kg_code)}">${c.name.slice(-1)}</span><span class="grow"><b>${c.name}</b><small>${[name('levels', c.level_code), teacherName(c) || 'بلا مربية', `ذكور ${c.boys}، إناث ${c.girls}`, !c.active && 'متوقف'].filter(Boolean).join('، ')}</small></span>${ico('go')}</button>`)}</div></section>`) : empty('لا توجد أقسام بعد', 'أضف كل قسم مع مستواه ومربيته وعدد أطفاله. ويمكنك إضافتها من الشيت أيضًا.')}`;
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
  return h`<p class="lead">الروضات التي تزور كل مشرفة مربياتها.</p><div class="list">${l.map(s => { const x = S.d.scopes.find(y => y.sup === s.code) || { kgs: [] }; return h`<button class="row" data-a="scope" data-v="${s.code}">${face(s.code, s.name)}<span class="grow"><b>${s.name}</b><small>${x.all ? 'كل الروضات' : x.kgs.length ? x.kgs.map(k => name('kgs', k)).join('، ') : 'لم تُكلّف بعد'}</small></span>${ico('go')}</button>`; })}</div>${!l.length && empty('لا توجد مشرفات بعد')}`;
}
function sheetScope(code) {
  const x = S.d.scopes.find(y => y.sup === code) || { kgs: [] }, all = S.d.can['assign.manage'].includes('all');
  sheet(name('staff', code), h`<form id="f-scope" data-v="${code}"><fieldset class="field"><legend>تزور مربيات</legend>${all && h`<label class="check"><input type="checkbox" id="x-all" ${{ html: x.all ? 'checked' : '' }}><span>كل الروضات</span></label>`}<div id="x-k">${(all ? S.d.kgs.filter(k => k.active) : [...new Set([S.d.me.kg, ...x.kgs])].map(k => ({ code: k, name: name('kgs', k) }))).map(k => h`<label class="check"><input type="checkbox" name="kg" value="${k.code}" ${{ html: (x.kgs.includes(k.code) ? 'checked ' : '') + (all || k.code === S.d.me.kg ? '' : 'disabled') }}><span>${k.name}</span></label>`)}</div></fieldset><p class="err" id="err" role="alert"></p><button class="btn big">حفظ</button></form>`);
  const a = $('#x-all'); if (a) { const f = () => $('#x-k').classList.toggle('dim', a.checked); a.onchange = f; f(); }
}
const mKgs = () => h`<div class="head"><p class="lead">${D('kg', 1)}: <b>${S.d.kgs.filter(k => k.active).length}</b></p><button class="btn" data-a="kg">${ico('plus')}إضافة</button></div><div class="list">${S.d.kgs.map(k => h`<button class="row ${!k.active && 'off'}" data-a="kg" data-v="${k.code}"><span class="tile arch" style="--c:${kgColor(k.code)}"></span><span class="grow"><b>${k.name}</b><small>${[S.d.staff.filter(s => s.head && s.kg === k.code).map(s => 'المديرة: ' + short(s.name)).join('، '), !k.active && 'متوقفة'].filter(Boolean).join('، ')}</small></span>${ico('go')}</button>`)}</div>`;
function sheetKg(code) { const k = code ? by('kgs', code) : { active: true }; sheet(code ? k.name : 'إضافة روضة', h`<form id="f-kg" data-v="${code}"><label class="field"><span>اسم الروضة</span><input id="k-n" required maxlength="60" value="${k.name}"></label>${code && h`<label class="check"><input type="checkbox" id="k-a" ${{ html: k.active ? 'checked' : '' }}><span>تعمل</span></label>`}<p class="err" id="err" role="alert"></p><button class="btn big">حفظ</button></form>`); }
async function refresh() { S.d = await call('app_data'); store.set('data', S.d); forget('progress', 'round_results', 'report_data', 'visits_list'); route(true); }

/* ---------- حسابي ---------- */
const THEMES = [['manar', 'المنارة', 'مجسّم معماري'], ['waha', 'الواحة', 'قصر ونخيل']];
async function pageMe() {
  const m = S.d.me, cur = S.d.theme || 'manar', demo = S.d.kgs.slice(0, 6).map(k => ({ key: k.code, name: '', lit: .6 }));
  return h`${page(m.name, [rolesOf(m), m.kg && name('kgs', m.kg)].filter(Boolean).join('، '))}<div class="body stack"><section><h2>الإضاءة</h2><div class="trio" role="group" aria-label="الإضاءة">${[['auto', 'حسب الجهاز', 'auto'], ['light', 'نهاري', 'sun'], ['dark', 'ليلي', 'moon']].map(x => h`<button data-a="mode" data-v="${x[0]}" aria-pressed="${String(modeNow() === x[0])}">${ico(x[2])}${x[1]}</button>`)}</div></section>
  ${m.gm && h`<section><h2>ثيم التطبيق</h2><div class="themes">${THEMES.map(t => h`<button data-a="theme" data-v="${t[0]}" aria-pressed="${String(cur === t[0])}"><div class="${t[0] === 'waha' ? 'prev' : 'scene soft'}" data-theme="${t[0]}">${t[0] === 'waha' ? h`<img src="${IMG.scene}" alt="">` : { html: town(demo).html }}</div><span>${t[1]}${cur === t[0] ? ico('check') : h`<small>${t[2]}</small>`}</span></button>`)}</div><p class="muted" style="margin-top:8px;font-size:.86rem">يظهر الثيم الذي تختاره لكل الموظفين، وفي التقارير المطبوعة.</p></section>`}
  ${mayBlank() && h`<section><h2>المطبوعات</h2><div class="list"><button class="row" data-a="blank"><span class="grow"><b>نموذج زيارة فارغ</b><small>بنود التقييم كلها، للكتابة باليد</small></span>${ico('print')}</button></div></section>`}<section><h2>الحساب</h2><div class="list"><button class="row" data-a="changeCode"><span class="grow">تغيير رمز الدخول</span>${ico('go')}</button>${!installed() && !DEMO && h`<button class="row" data-a="install"><span class="grow">تثبيت التطبيق على الجهاز</span>${ico('go')}</button>`}<button class="row" data-a="out"><span class="grow danger">خروج</span></button></div></section></div>`;
}
addEventListener('beforeinstallprompt', e => { e.preventDefault(); S.install = e; });

/* ---------- الطباعة ---------- */
const signName = k => k === 'sup' ? L('sup') : S.d.settings[k];
const letter = right => h`${isWaha() && h`<div class="rib" style="background-image:url(${IMG.band})"></div>`}<header><img src="icons/atlas.svg" alt=""><div><b>${S.d.settings.org_name}</b><small>${S.d.settings.app_name}</small></div><div><small>الموسم</small><b style="font-size:10.5pt">${S.d.settings.season}</b>${DEMO && h`<small>نسخة تجريبية</small>`}</div></header>`;
const signs = k => h`<div class="sign">${k.map(x => h`<div>${signName(x)}</div>`)}</div>`;
function printNow(title, body) {
  $('#print').innerHTML = out(body); const t = document.title; document.title = title;
  const band = isWaha() ? [Object.assign(new Image(), { src: IMG.band })] : [];
  document.fonts.ready.then(() => Promise.all([...$$('#print img'), ...band].map(i => i.decode().catch(() => { })))).then(() => { print(); document.title = t; });
}
function printDoc(d) { printNow(d.title + (d.meta ? ' ' + d.meta.split('،')[0] : ''), h`<article class="paper">${letter()}<h1>${d.title}</h1><p class="meta">${d.meta}</p><div class="rep">${d.html}</div>${signs(d.signs)}<p class="issued">صدر في ${dFull(new Date().toISOString())}</p></article>`); }
function report(o) { // o: teacher, kg, cls, round, date, who[], sups[{name,avg}], score, items[{axis,text,mark,weight}], min, max
  const g = groupAxes(o.items), n = o.max - o.min + 1, ax = l => { const w = l.filter(x => x.mark != null).reduce((a, x) => a + x.weight, 0); return w ? l.reduce((a, x) => a + (x.mark == null ? 0 : (x.mark - o.min) / (o.max - o.min) * x.weight), 0) / w * 100 : null; };
  printNow(`تقرير ${o.teacher}`, h`<article class="paper one">${letter()}<h1>تقرير زيارة تربوية</h1>
  <div class="facts"><dl>${[[L('teacher'), o.teacher], [D('kg'), o.kg], [D('class'), o.cls], [D('round'), o.round], [o.who.length > 1 ? L('sup', 1) : L('sup'), o.who.join('، ')], ['التاريخ', o.date]].map(x => h`<div><dt>${x[0]}</dt><dd>${x[1] || 'غير محدد'}</dd></div>`)}</dl><div>${archScore(o.score, S.d.grades, [], { text: pct(o.score), h: 122 })}</div></div>
  ${o.sups?.length > 1 && h`<p class="sups"><span>متوسط المشرفات:</span>${o.sups.map(x => h`<span>${short(x.name)} <b>${pct(x.avg)}</b></span>`)}</p>`}
  <table class="grid"><tbody>${g.map(a => h`<tr class="ax"><td>${a.n}</td><td>${pct(Math.round(ax(a.l)))}</td></tr>${a.l.map(x => h`<tr class="it"><td>${x.text}</td><td>${x.mark != null && h`<span class="dots" style="${markVars(x.mark, o)}">${Array.from({ length: n }, (_, i) => h`<i class="${o.min + i <= Math.round(x.mark) && 'f'}"></i>`)}<b>${Math.round(x.mark * 10) / 10}</b></span>`}</td></tr>`)}`)}</tbody></table>
  <section class="hand"><h3>الملاحظات والتوجيهات</h3><div class="lines">${Array.from({ length: 24 }, () => h`<i></i>`)}</div></section>${signs(['sign1', 'sign2'])}</article>`);
}
const mayBlank = () => { const m = S.d.me; return m.gm || m.head || m.teacher; };
const blankBtn = () => mayBlank() && h`<button class="btn ghost" data-a="blank">${ico('print')}نموذج فارغ</button>`;
function printBlank() { // للكتابة باليد: البنود نفسها من ورقة «البنود»، بلا أي بيانات
  const st = S.d.settings, n = +st.max - +st.min + 1, sc = Array.from({ length: n }, (_, i) => +st.min + i), line = t => h`<div><dt>${t}</dt><dd class="wr"></dd></div>`;
  printNow('نموذج زيارة تربوية فارغ', h`<article class="paper one blank">${letter()}<h1>نموذج زيارة تربوية</h1>
  <div class="facts"><dl>${[L('teacher'), D('kg'), D('class'), L('sup'), D('round'), 'التاريخ'].map(line)}</dl><div class="res"><small>النتيجة</small><b>%</b><small>التقدير</small></div></div>
  <table class="ses"><thead><tr><th>${D('session')}</th><th>التاريخ</th><th>من</th><th>إلى</th><th>${D('activity')}</th></tr></thead><tbody>${[1, 2].map(i => h`<tr><td>${i}</td><td></td><td></td><td></td><td></td></tr>`)}</tbody></table>
  <table class="grid"><tbody>${S.d.axes.map(a => ({ a, l: S.d.items.filter(i => i.axis_code === a.code) })).filter(x => x.l.length).map(x => h`<tr class="ax"><td>${x.a.name}</td><td><span class="cir">${sc.map(k => h`<i>${k}</i>`)}</span></td></tr>${x.l.map(i => h`<tr class="it"><td>${i.body}${i.weight === 3 && h` <em>أساسي</em>`}</td><td><span class="cir o">${sc.map(() => h`<i></i>`)}</span></td></tr>`)}`)}</tbody></table>
  <p class="how-to">ضع علامة في دائرة واحدة أمام كل بند. ${st.min} أدنى علامة، و${st.max} أعلاها.</p>
  <section class="hand"><h3>الملاحظات والتوجيهات</h3><div class="lines">${Array.from({ length: 24 }, () => h`<i></i>`)}</div></section>${signs(['sign1', 'sign2'])}</article>`);
}
const clsName = c => c ? name('classes', c) : '';
const printV = v => report({ teacher: v.teacher_name, kg: name('kgs', v.kg), cls: clsName(v.class), round: name('rounds', v.round), who: [v.sup_name], date: dFull(v.closed_at), score: v.score, items: v.marks, min: v.min, max: v.max });
function printAvg(sup) {
  const { r, x, full } = S.res, sups = sup ? x.sups.filter(s => s.sup === sup) : x.sups, fs = full.filter(v => !sup || v.sup === sup), items = allItems(fs).map(i => { const a = sups.map(s => { const m = fs.filter(v => v.sup === s.sup).map(v => v.marks.find(k => k.item === i.item)?.mark).filter(n => n != null); return m.length ? m.reduce((p, n) => p + n, 0) / m.length : null; }).filter(n => n != null); return { ...i, mark: a.reduce((p, n) => p + n, 0) / a.length }; });
  const cl = [...new Set(fs.map(v => v.class).filter(Boolean))]; closeSheet(); report({ teacher: x.name, kg: name('kgs', x.kg), cls: cl.map(clsName).join('، '), round: name('rounds', r), who: sups.map(s => s.name), date: dFull(new Date().toISOString()), sups, score: sup ? sups[0].avg : x.avg, items, min: fs[0].min, max: fs[0].max });
}

/* ---------- الأفعال ---------- */
const ask = (t, sub, label, go) => { S.go = go; sheet(t, h`<p>${sub}</p><p class="err" id="err" role="alert"></p><button class="btn big" data-a="yes">${label}</button><button class="btn ghost big" data-a="closeSheet">تراجع</button>`); };
const A = {
  closeSheet, again: () => S.token && S.d ? route() : location.reload(), yes: () => S.go(),
  loginKg: d => stepName(S.login.g, d.v, $('#q').value), pick: d => stepCode(S.login.g, S.login.g.people.find(p => p.code === d.v)), notMe: () => { store.del('who'); stepName(S.login.g); },
  forgot: () => toast((S.login.g.forgot || '').replace('{المسؤول}', S.login.g.support || 'المدير العام')), peek: (d, b) => { const i = b.previousElementSibling; i.type = i.type === 'text' ? 'password' : 'text'; },
  setRound: d => { store.set('round', d.v); route(true); }, newVisit: d => sheetNew(d.v), openVisit: d => { location.hash = '#/visit/' + d.v; },
  nvRound: d => { S.nv.r = d.v; S.nv.all = false; S.nv.draw(); $('#nv-l [aria-pressed=true]')?.scrollIntoView({ block: 'nearest' }); }, nvTeacher: d => { S.nv.t = d.v; S.nv.draw(); }, nvAll: () => { S.nv.all = true; S.nv.draw(); }, nvClass: d => { S.nv.c = d.v; S.nv.draw(); },
  fRound: d => { S.view.visits.r = d.v; route(true); }, fKg: d => { S.view.visits.kg = d.v; route(true); }, fSt: d => { S.view.visits.st = d.v; route(true); },
  vRound: d => { S.v.round = d.v; saveVisit({ p_round: d.v }); press(d, 'vRound'); }, vClass: d => { S.v.class = d.v; saveVisit({ p_class: d.v }); press(d, 'vClass'); },
  mark: d => { if (!S.v.sessions.length) return toast(T('visit.first'), true); const x = S.v.marks.find(m => m.item === d.i), n = +d.v; if (x.mark === n) return; x.mark = n; saveVisit({ p_marks: { [d.i]: n } });
    $$(`#i-${d.i} .marks button`).forEach(b => { b.setAttribute('aria-checked', +b.dataset.v === n); b.classList.toggle('f', +b.dataset.v <= n); }); $(`[data-b="${d.i}"]`).classList.add('f'); const mk = $(`#i-${d.i} .marks`); mk.style.cssText = markVars(n, S.v); mk.classList.remove('has'); void mk.offsetWidth; mk.classList.add('has'); const a = S.v.marks.filter(m => m.axis === x.axis); $$('[data-axis]').find(e => e.dataset.axis === x.axis).textContent = `${a.filter(m => m.mark != null).length}/${a.length}`; left(); navigator.vibrate?.(8); },
  sess: d => sheetSess(d.v === undefined ? null : +d.v), delSess: d => { if (S.v.sessions.length === 1 && S.v.marks.some(x => x.mark != null)) throw new Fail('visit.last'); S.v.sessions.splice(+d.v, 1); afterSess(); },
  closeVisit: () => { if (!S.v.sessions.length) { toast(T('visit.first'), true); return sheetSess(null); } const m = S.v.marks.filter(x => x.mark == null); if (m.length) { toast(T('visit.missing', { عدد: m.length }), true); const e = $('#i-' + m[0].item); e.scrollIntoView({ block: 'center', behavior: 'smooth' }); e.classList.add('need'); setTimeout(() => e.classList.remove('need'), 1600); return; }
    ask('إغلاق الزيارة؟', 'تُحسب النتيجة وتظهر لمن يحق له الاطلاع.', 'إغلاق الزيارة', async () => { await settled(); await call('visit_close', { p_id: S.v.id }); store.del('draft:' + S.v.id); forget('visit', 'round_results', 'report_data'); closeSheet(); await route(); toast(T('visit.closed')); }); },
  reopen: () => { const own = S.v.mine && (!S.v.reopen_until || new Date() <= new Date(S.v.reopen_until)); sheet('إعادة فتح الزيارة؟', h`<form id="f-reopen"><p class="muted">تختفي النتيجة حتى تُغلق من جديد، ويُحفظ كل تعديل باسم صاحبه.${!own && ' إن كان التقرير قد طُبع ووُقّع، فأعد طباعته بعد الإغلاق.'}</p>${!own && h`<label class="field"><span>السبب</span><input id="re-w" required minlength="3" maxlength="300" autocomplete="off" placeholder="مثال: خطأ في علامة"></label>`}<p class="err" id="err" role="alert"></p><button class="btn big">إعادة فتح</button><button type="button" class="btn ghost big" data-a="closeSheet">تراجع</button></form>`); $('#re-w')?.focus(); },
  cancelVisit: () => ask('حذف هذه الزيارة؟', 'لا توجد فيها علامات بعد.', 'حذف الزيارة', async () => { await settled(); await call('visit_cancel', { p_id: S.v.id }); store.del('draft:' + S.v.id); forget('visit'); closeSheet(); location.hash = '#/visits'; }),
  printVisit: () => printV(S.v), rRound: d => { store.set('round', d.v); location.hash = '#/results/' + d.v; }, rKg: d => { S.view.rkg = d.v; route(true); },
  sheetPrint: () => { const { x } = S.res; x.sups.length === 1 ? printAvg(x.sups[0].sup) : sheet('أي نتيجة تُطبع؟', h`<div class="list flat"><button class="row" data-a="pAvg"><span class="grow"><b>متوسط المشرفات</b></span><b class="num">${pct(x.avg)}</b></button>${x.sups.map(s => h`<button class="row" data-a="pAvg" data-v="${s.sup}"><span class="grow"><b>${s.name}</b></span><b class="num">${pct(s.avg)}</b></button>`)}</div>`); }, pAvg: d => printAvg(d.v),
  kgGo: d => { S.view.lkg = d.v; S.view.rkg = d.v; if (S.view.visits) S.view.visits.kg = ''; location.hash = may('lesson.view') ? '#/lessons' : '#/visits'; }, goLessons: () => { location.hash = '#/lessons'; }, lKg: d => { S.view.lkg = d.v; route(true); },
  fAct: d => { S.view.act = S.view.act === d.v ? '' : d.v; drawLessons(); }, month: d => { S.view.month = +d.v; drawLessons(); }, lesson: d => sheetLesson(d.v), undoLesson: d => setLesson(d.v, null),
  mKg: d => { S.view.ms.kg = d.v; if (location.hash.endsWith('nokg')) history.replaceState(null, '', '#/manage/staff'); route(true); }, staff: d => sheetStaff(d.v), class: d => sheetClass(d.v), scope: d => sheetScope(d.v), kg: d => sheetKg(d.v),
  resetCode: d => ask('إعطاء رمز جديد؟', `يتوقف الرمز الحالي لـ ${name('staff', d.v)} فورًا.`, 'إعطاء رمز جديد', async () => { const r = await call('code_reset', { p_staff: d.v }); const n = name('staff', d.v); await refresh(); showCode(n, r.first_code); }),
  changeCode: () => sheet('تغيير رمز الدخول', h`<form id="f-chg"><p class="muted">أي رمز تريده، من 4 أرقام فأكثر.</p>${codeForm()}</form>`), keepCode: async () => { await newCode(S.typed); await enter(); }, none: () => { },
  blank: printBlank, flip: () => A.mode({ v: document.documentElement.dataset.mode === 'dark' ? 'light' : 'dark' }),
  mode: d => { raw.set('rawdat-look', d.v === 'auto' ? null : d.v); look(); $$('[data-a=mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === d.v))); $$('[data-a=flip]').forEach(b => { const k = document.documentElement.dataset.mode === 'dark'; b.innerHTML = out(ico(k ? 'sun' : 'moon')); b.setAttribute('aria-label', k ? 'الوضع النهاري' : 'الوضع الليلي'); }); },
  theme: async d => { if (d.v === S.d.theme) return; await call('theme_set', { p_theme: d.v }); S.d.theme = d.v; store.set('data', S.d); const g = store.get('people'); if (g) store.set('people', { ...g, theme: d.v }); shell(); await route(true); toast('تغيّر الثيم لكل الموظفين.'); },
  addTeacher: () => sheetStaff('', 'teacher'), addBoss: () => sheetStaff('', 'boss'),
  repGo: d => { const [k, v] = d.v.split('/'); if (k === 'kg' || k === 'teacher') location.hash = '#/reports/' + d.v; }, repPrint: () => printDoc(S.rep),
  demoAsk: () => { if (raw.get('rawdat-key')) { raw.set('rawdat-mode', 'demo'); return location.reload(); } sheet('الحساب التجريبي', h`<form id="f-demo"><p class="muted">تدخل بأي صفة وترى ما تراه صاحبتها، بأشخاص وزيارات وهمية. لا شيء تفعله هنا يمس بيانات الروضات.</p><label class="field"><span>رمز التجربة</span><div class="code"><input id="dc" type="password" inputmode="numeric" autocomplete="off" maxlength="12" required></div></label><p class="err" id="err" role="alert"></p><button class="btn big">دخول</button></form>`); $('#dc').focus(); },
  demoAs: d => demoAs(d.v), demoSwitch: async () => { const g = await demoPeople(); sheet('ادخل بصفة', h`${demoPick(g)}${demoEnd}`); }, demoExit: () => demoLeave(),
  demoReset: () => ask('إرجاع بيانات التجربة؟', 'يُمحى كل ما جرّبته، وتعود الزيارات والأقسام الوهمية كما كانت.', 'إرجاع البيانات', async () => { await demoDo('reset'); const c = S.d?.me.code; closeSheet(); if (c && (await demoPeople()).people.some(p => p.code === c)) { Q = []; await demoAs(c); } else { S.token = S.d = null; store.clear(); await demoScreen(); } toast('عادت بيانات التجربة كما كانت.'); }),
  install, noInstall: () => { store.set('noinstall', 1); $$('.install').forEach(e => e.remove()); },
  out: () => Q.length ? ask('لم يُرسل كل شيء بعد', 'ما كتبته دون اتصال سيُمحى إذا خرجت الآن.', 'خروج ومحو ما لم يُرسل', () => signOut()) : signOut()
};
const press = (d, a) => $$(`[data-a="${a}"]`).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === d.v));
function afterSess() { S.v.sessions.sort((a, b) => (a.date + (a.from || '')).localeCompare(b.date + (b.from || ''))); saveVisit({ p_sessions: S.v.sessions.map(({ date, from, to, activity, lesson }) => ({ date, from, to, activity, lesson })) }); closeSheet(); $('#sess').innerHTML = out(sessRows(S.v, true)); const g = $('#grid'), on = !!S.v.sessions.length, was = g.inert; g.inert = !on; g.classList.toggle('shut-in', !on); $('#more').hidden = !on; left(); if (on && was) { g.scrollIntoView({ block: 'start', behavior: 'smooth' }); toast('فُتحت البنود. ابدئي التنقيط.'); } }
async function newCode(v) { await call('set_code', { p_new: v || $('#n1').value.trim() }); S.typed = ''; }
const F = {
  'f-reopen': async () => { const a = { p_id: S.v.id }, w = $('#re-w')?.value.trim(); try { await call('visit_reopen', w ? { ...a, p_reason: w } : a); } catch (e) { if (!/Could not find the function/.test(e.key)) throw e; await call('visit_reopen', a); } forget('visit', 'round_results', 'report_data'); closeSheet(); route(); },
  'f-demo': async () => { const r = await rpc('demo_enter', { p_code: $('#dc').value.trim() }); if (!r.ok) { $('#dc').select(); throw new Fail(r.error); } raw.set('rawdat-key', r.key); raw.set('rawdat-mode', 'demo'); history.replaceState(null, '', location.pathname); location.reload(); },
  'f-login': async () => { const p = S.login.p, r = await rpc('login', { p_staff: p.code, p_code: $('#code').value.trim() }); if (!r.ok) { $('#code').select(); throw new Fail(r.error); } S.token = r.token; store.set('token', r.token); store.set('who', p.code); S.typed = $('#code').value.trim(); r.must_change ? screenNewCode(short(r.name)) : await enter(); },
  'f-new': async () => { await newCode(); toast('حُفظ رمزك.'); await enter(); }, 'f-chg': async () => { await newCode(); closeSheet(); toast('حُفظ رمزك الجديد.'); },
  'f-visit': async () => { const n = S.nv; if (!n.r) throw new Fail('visit.round'); if (!n.t) throw new Fail('bad.input'); const id = uuid(), t = by('staff', n.t), s = S.d.settings;
    store.set('draft:' + id, { id, round: n.r, kg: t.kg, teacher: t.code, teacher_name: t.name, sup: S.d.me.code, sup_name: S.d.me.name, class: n.c || null, closed: false, mine: true, min: +s.min, max: +s.max, sessions: [], log: [], code: '', marks: S.d.items.map(i => ({ item: i.code, axis: name('axes', i.axis_code), text: i.body, weight: i.weight, mark: null })) });
    push('visit_open', { p_id: id, p_teacher: n.t, p_round: n.r, p_class: n.c || null }); forget('visits_list'); location.hash = '#/visit/' + id; },
  'f-sess': f => { const s = { date: $('#s-d').value, from: $('#s-f').value || null, to: $('#s-t').value || null, activity: $('#s-a').value || null, lesson: $('#s-l')?.value || null }; if (!s.date || (s.from && s.to && s.to <= s.from)) throw new Fail('time'); s.title = s.lesson ? $('#s-l').selectedOptions[0].textContent : ''; f.dataset.i === '' ? S.v.sessions.push(s) : S.v.sessions[+f.dataset.i] = s; afterSess(); },
  'f-lesson': f => setLesson(f.dataset.v, $('#l-d').value),
  'f-staff': async f => {
    const roles = $('[name=only]', f) ? ['teacher'] : $$('[name=role]:checked', f).map(x => x.value), n = $('#m-n').value.trim(), k = $('#m-k').value || null; if (!roles.length) throw new Fail('role'); if (!k && !roles.includes('gm')) throw new Fail('kg');
    const nc = $('#nc')?.checked && { p_code: null, p_name: $('#nc-n').value.trim(), p_kg: k, p_level: $('[name=nlv]:checked').value, p_teacher2: null, p_boys: +$('#nc-b1').value, p_girls: +$('#nc-g1').value, p_active: true };
    const r = await call('staff_put', { p_code: f.dataset.v || null, p_name: n, p_kg: k, p_roles: roles, p_years: $('#m-y').value === '' ? null : +$('#m-y').value, p_active: $('#m-a')?.checked ?? true, p_classes: $('#m-c fieldset') ? $$('[name=cls]:checked', f).map(x => x.value) : null });
    if (nc) await call('class_save', { ...nc, p_teacher1: r.code }); closeSheet(); await refresh(); r.first_code ? showCode(n, r.first_code) : toast('حُفظ.'); },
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
document.addEventListener('change', e => { const c = e.target.dataset?.c; if (c === 'repR') { S.view.rep.r = e.target.value; route(true); } if (c === 'repK') location.hash = '#/reports/' + location.hash.split('/')[2] + (e.target.value ? '/' + e.target.value : ''); });
document.addEventListener('submit', e => { e.preventDefault(); const f = e.target; if (F[f.id]) guard($('button.btn:not([type=button])', f), () => F[f.id](f)); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeSheet();
  if (e.key === 'Tab' && !$('#sheet').hidden) { const f = $$('#sheet button,#sheet input,#sheet select,#sheet a').filter(x => !x.disabled && x.type !== 'hidden'); if (!f.length) return; const i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f.at(e.shiftKey ? -1 : 0).focus(); } }
  const m = e.target.closest?.('.marks'); if (m && /^Arrow/.test(e.key)) { const l = $$('button', m), i = l.indexOf(e.target), n = l[i + (/Left|Down/.test(e.key) ? 1 : -1)]; if (n) { e.preventDefault(); n.focus(); n.click(); } }
});

if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
paint(S.d ? { ...S.d.settings, theme: S.d.theme } : store.get('people'));
if (DEMO && location.hash === '#demo') history.replaceState(null, '', '#/');
if (S.token) { if (S.d) { shell(); route(); } enter0(); } else { await screenLogin(); if (!DEMO && location.hash === '#demo') A.demoAsk(); }
async function enter0() { try { const d = await call('app_data'), same = JSON.stringify(d) === JSON.stringify(S.d); const first = !S.d; S.d = d; store.set('data', d); if (first) { store.set('owner', d.me.code); shell(); route(); } else if (!same && !S.busyView && $('#sheet').hidden) { shell(); route(true); } flush(); } catch (e) { if (e.key === 'net' && !S.d) screenLogin(); } }
