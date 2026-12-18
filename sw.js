// يفتح التطبيق دون إنترنت. البيانات نفسها لا تُحفظ هنا.
const V = 'rawdat-2';
const SHELL = ['./', 'app.css', 'fonts.css', 'app.js', 'art.js', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png',
  ...['baloo-arabic-600', 'baloo-arabic-700', 'baloo-arabic-800', 'baloo-latin-600', 'baloo-latin-700', 'baloo-latin-800', 'plex-arabic-400', 'plex-arabic-500', 'plex-arabic-600', 'plex-latin-400', 'plex-latin-500', 'plex-latin-600'].map(f => `fonts/${f}.woff2`)];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('rawdat-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const hit = () => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : Response.error()));
  if (u.pathname.includes('/fonts/') || u.pathname.includes('/icons/')) { e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))); return; }
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(k => k.put(e.request, c)); } return r; }).catch(hit));
});
