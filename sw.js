const C='nona-v37';
const A=['./','./index.html','./manifest.webmanifest','./firebase-config.js','./icon-192.png','./icon-512.png'];
// ملفات خارجية ثابتة يحتاجها الموقع بدون إنترنت. طلبات البيانات لا تُخزَّن.
const X=/^https:\/\/(www\.gstatic\.com\/firebasejs\/|fonts\.gstatic\.com\/|fonts\.googleapis\.com\/)/;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url),own=u.origin===self.location.origin;
  if(!own&&!X.test(u.href))return;
  const key=own?u.origin+u.pathname:e.request;
  e.respondWith(fetch(e.request).then(r=>{
    if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,cp)))}
    return r;
  }).catch(()=>caches.match(key).then(m=>m||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))));
});
