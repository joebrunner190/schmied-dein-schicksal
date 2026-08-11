/* Forge Service Worker
   VERSION bei jeder Änderung an index.html hochzählen – sonst bekommen
   installierte Geräte ewig die alte App aus dem Cache serviert. */
const VERSION='2026-08-11-6';
const CACHE=`forge-${VERSION}`;
const ASSETS=['./','./index.html','./manifest.json','./icon.svg','./icon-180.png','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];

self.addEventListener('install',event=>{
  event.waitUntil(
    caches.open(CACHE)
      // Einzeln laden: ein fehlendes Icon soll nicht die ganze Installation kippen
      .then(cache=>Promise.all(ASSETS.map(asset=>cache.add(asset).catch(()=>{}))))
      .then(()=>self.skipWaiting())
  );
});

self.addEventListener('activate',event=>{
  event.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key))))
      .then(()=>self.clients.claim())
  );
});

self.addEventListener('message',event=>{
  if(event.data==='skip-waiting') self.skipWaiting();
});

self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET') return;
  const url=new URL(event.request.url);
  if(url.origin!==self.location.origin) return;

  // Seitenaufrufe immer zuerst aus dem Netz: so kommen Updates sofort an,
  // offline greift die zuletzt gespeicherte Fassung.
  if(event.request.mode==='navigate'){
    event.respondWith(
      fetch(event.request).then(response=>{
        const copy=response.clone();
        caches.open(CACHE).then(cache=>cache.put('./index.html',copy));
        return response;
      }).catch(()=>caches.match('./index.html').then(cached=>cached||caches.match('./')))
    );
    return;
  }

  // Statisches Beiwerk aus dem Cache, im Hintergrund auffrischen
  event.respondWith(
    caches.match(event.request).then(cached=>{
      const network=fetch(event.request).then(response=>{
        if(response&&response.status===200){
          const copy=response.clone();
          caches.open(CACHE).then(cache=>cache.put(event.request,copy));
        }
        return response;
      }).catch(()=>cached);
      return cached||network;
    })
  );
});
