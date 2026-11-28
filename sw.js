/* Service worker — إعمار. غيّر رقم الإصدار عند كل تحديث للموقع ليحصل المستخدمون على النسخة الجديدة. */
const VERSION = 'emaar-v3';
const ROOT = new URL('./', self.location).pathname;
const CORE = ['', 'en/', 'assets/site.css', 'assets/site.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'].map(p => ROOT + p);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // الصفحات: الشبكة أولاً ثم النسخة المحفوظة (تعمل بدون إنترنت)
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); } return r; })
      .catch(async () => (await caches.match(req)) || caches.match(ROOT)));
    return;
  }
  // الملفات والخطوط: من المحفوظ فوراً مع التحديث في الخلفية
  if (url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(VERSION).then(async cache => {
      const hit = await cache.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') cache.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
  }
});
