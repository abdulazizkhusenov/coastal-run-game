/* Keeps the small files of the page, so that the game starts without internet too. The large ones are kept by the page itself (web.js). */
const BOX = 'coastal-run-page';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const { request: q } = e, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin || q.headers.has('range') || u.pathname.endsWith('.z') || u.pathname.endsWith('.mp4')) return;
  e.respondWith((async () => {
    const box = await caches.open(BOX), had = await box.match(q, { ignoreSearch: q.mode === 'navigate' }), page = q.mode === 'navigate', news = fetch(q).then((r) => { if (r.ok) box.put(q, r.clone()).catch(() => {}); return r; });
    if (!had) return news; if (u.pathname.includes('/code/')) { news.catch(() => {}); return had; }                /* their names change with their content */
    if (!page) { news.catch(() => {}); return had; } return Promise.race([news.catch(() => had), new Promise((r) => setTimeout(() => r(had), 4000))]);
  })());
});
