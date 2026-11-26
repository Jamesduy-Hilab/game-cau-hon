// Lưu game (và bài nhạc) vào máy sau lần mở đầu tiên, để lúc sóng yếu vẫn chơi được.
// Ưu tiên tải bản mới từ mạng; nếu mạng chậm quá 3 giây hoặc mất mạng thì dùng bản đã lưu.
const CACHE = 'game-cau-hon-v1';

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c =>
    c.addAll(['./', './index.html']).then(() => c.add('./nhac-nen.m4a').catch(() => {}))
  ));
});
self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || e.request.headers.has('range')) return;
  const fromNet = fetch(e.request).then(r => {
    if (r && (r.status === 200 || r.type === 'opaque')) {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
    }
    return r;
  });
  const timeout = new Promise((_, rej) => setTimeout(rej, 3000));
  e.respondWith(
    Promise.race([fromNet, timeout])
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
      .then(r => r || fromNet)
  );
});
