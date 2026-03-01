importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyAQGnzaE1F_vumjybeQkUCc0KA9edRwp-0",
  authDomain: "unseenpost-60a33.firebaseapp.com",
  projectId: "unseenpost-60a33",
  messagingSenderId: "1024258794125",
  appId: "1:1024258794125:web:0c7c8f8c8f8c8f8c8f8c8f",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  self.registration.showNotification(payload.notification.title, {
    body: payload.notification.body,
    icon: 'https://res.cloudinary.com/dsb5aq7d2/image/upload/v1772290042/favicon_qfrjkc.png',
    data: {
      url: "/home" // 🔥 always home
    }
  });
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();

  const url = event.notification.data?.url || "/home";

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true })
      .then((clientList) => {
        for (const client of clientList) {
          if ("focus" in client) {
            client.navigate(url);
            return client.focus();
          }
        }
        return clients.openWindow(url);
      })
  );
});