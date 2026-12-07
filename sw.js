/* SocialPost phone – keeps the app's own files on the phone so it opens fast and works with a bad signal.
   GitHub and Gemini are never cached. A new version is fetched in the background and used next time. */
const CACHE = 'socialpost-phone-v17';
const FILES = ['./', 'index.html', 'phone.css', 'phone.js', 'imaging.js', 'scheduler.js', 'text.js', 'merge.js',
  'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;   // GitHub, Gemini, photos: always live
  if (url.pathname.includes('/music/') || e.request.headers.has('range')) return;   // songs: the browser streams them itself
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const fresh = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || fresh;
  }));
});
