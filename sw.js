// Bewaart de site op het toestel, zodat hij zonder internet werkt.
const C='fili-v1',KERN=['./','manifest.webmanifest','icoon-180.png','boekje/page-flip.js'].concat(Array.from({length:20},(_,i)=>'boekje/'+String(i+1).padStart(2,'0')+'.webp'));
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(KERN)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('fili-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.pathname.endsWith('.mp4'))return;
  const eigen=u.href.startsWith(self.registration.scope),font=/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!eigen&&!font)return;
  const key=e.request.mode==='navigate'?self.registration.scope:e.request;
  const net=()=>fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,k)))}return r});
  // eerst het net (altijd de nieuwste versie), lettertypes eerst uit de opslag
  e.respondWith(font?caches.match(key).then(r=>r||net()):net().catch(()=>caches.match(key).then(r=>r||Response.error())))});
