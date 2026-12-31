/* Staff alerts only. No caching, so the app always loads fresh. */
self.addEventListener('push', function (e) {
  var d = {}; try { d = e.data.json(); } catch (x) {}
  var shape = ['round', 'square', 'oval'].indexOf(d.shape) > -1 ? d.shape : '';
  var time = /^[0-9:. apmAPM–-]{1,20}$/.test(d.time || '') ? d.time + ' वाली बुकिंग के लिए ' : '';
  e.waitUntil(self.registration.showNotification('नया लुक सुझाव तैयार है 💛', {
    body: time + '3 लुक हैं। देखने के लिए यहाँ टैप करें।',
    data: { url: 'next-look.html' + (shape ? '?shape=' + shape : '') }
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.openWindow(e.notification.data.url));
});
