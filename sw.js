// يستقبل الإشعار ويعرضه حتى لو التطبيق مقفول
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(d.title || 'سودان دار', {
    body: d.body || 'عندك إشعار جديد', icon: 'icon-192.png', lang: 'ar', dir: 'rtl', vibrate: [200, 100, 200], data: d.url || '/'
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL(e.notification.data || '/', self.location.origin);
  if (url.origin !== self.location.origin) return;
  e.waitUntil((async () => {
    const [open] = await self.clients.matchAll({ type: 'window' });
    if (open) try { await open.focus(); await open.navigate(url.href); return; } catch {}
    await self.clients.openWindow(url.href);
  })());
});
