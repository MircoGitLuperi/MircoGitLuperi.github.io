// Service worker minimo: serve solo perché telefono e PC offrano «Installa».
// Non salva niente: ogni pagina arriva sempre fresca dalla rete.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => e.respondWith(fetch(e.request)));
