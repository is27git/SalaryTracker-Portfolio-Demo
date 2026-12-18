// Portfolio landing refresh 4: load the approved video section using the existing install handler.
const PREFIX='salarytracker-portfolio-demo-web:';
const CACHE=PREFIX+self.registration.scope;
const ASSETS=['./','./index.html','./app.html','./style.css','./demo-app.css','./redesign.css','./redesign.js','./tariff_patch.js','./month_archive.js','./night_patch.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(CACHE).then(async c=>await c.match(e.request,{ignoreSearch:true}) || fetch(e.request)));
});
