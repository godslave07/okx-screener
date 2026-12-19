// Service worker: потрібен, щоб скринер встановлювався як додаток
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
