// オフラインでも開けるように、アプリの入れ物だけをキャッシュする（データは localStorage）
const C = 'cycle-dia-v2';
const FILES = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png',
  'headmarks/hayabusa.png', 'headmarks/naha.jpg', 'headmarks/twilight.jpg', 'headmarks/hokutosei.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))));
// 新しい版を優先し、圏外のときだけキャッシュを使う
self.addEventListener('fetch', e => e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request))));
