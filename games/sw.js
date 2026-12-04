// Party Games offline cache. Bump VERSION when files change.
const VERSION='party-games-v3';
const FILES=['./','index.html','manifest.webmanifest',
 'moonlit-village/','moonlit-village/index.html','moonlit-village/manifest.webmanifest',
 'secret-quest/','secret-quest/index.html','secret-quest/manifest.webmanifest',
 'odd-word-out/','odd-word-out/index.html','odd-word-out/manifest.webmanifest',
 'icons/games-180.png','icons/games-192.png','icons/games-512.png',
 'icons/moon-180.png','icons/moon-192.png','icons/moon-512.png',
 'icons/odd-180.png','icons/odd-192.png','icons/odd-512.png',
 'icons/quest-180.png','icons/quest-192.png','icons/quest-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Serve from cache straight away (works offline), refresh the cache in the background when online.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(VERSION).then(async c=>{
    const hit=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>hit);
    return hit||net;
  }));
});
