const C='inzo-v6',F=['./','index.html','app.css','app.js','manifest.json','bible.json','icon-192.png','icon-512.png'];
oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(skipWaiting));
onfetch=e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
onnotificationclick=e=>{e.notification.close();e.waitUntil(clients.openWindow('./'))};
