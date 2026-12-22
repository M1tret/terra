const CACHE='terra-v4';
const CORE=['./','./index.html','./earth.png','./earth-hero.webp','./liquid-glass.css','./liquid-glass.js','./manifest.webmanifest','./icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('terra-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range'))return;
 const photo=/\.(webp|png)$/i.test(u.pathname);
 e.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(photo){const cached=await cache.match(r);if(cached)return cached}
  try{const response=await fetch(r);if(response.ok)await cache.put(r,response.clone());return response}
  catch{const cached=await cache.match(r);return cached||(r.mode==='navigate'?await cache.match('./index.html'):undefined)||Response.error()}
 })());
});
