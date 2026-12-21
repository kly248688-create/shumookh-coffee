self.addEventListener('push', function (event) {
  const data = event.data ? event.data.json() : {};
  const title = data.title || 'قهوة شموخ ☕';
  const options = {
    body: data.body || 'حياك تفضل يمنا بـ قهوة شموخ!',
    icon: data.icon || './1797870729443.jpg',
    badge: data.badge || './1797870729443.jpg',
    data: {
      url: data.url || './'
    }
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  event.waitUntil(
    clients.openWindow(event.notification.data.url || './')
  );
});
