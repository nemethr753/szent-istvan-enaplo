// Nincs helyi adatmentés vagy gyorsítótárazás. Csak telepíthetőségi szolgáltatási munkás.
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));self.addEventListener('fetch',()=>{});
