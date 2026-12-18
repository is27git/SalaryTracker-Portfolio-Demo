// Portfolio landing refresh 5: use fresh landing assets online; retain offline fallback.
const PREFIX='salarytracker-portfolio-demo-web:';
const CACHE=PREFIX+'video-v3:'+self.registration.scope;
const ASSETS=['./','./index.html','./app.html','./style.css','./demo-app.css','./redesign.css','./redesign.js','./tariff_patch.js','./month_archive.js','./night_patch.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(url=>new Request(new URL(url,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const scope=new URL(self.registration.scope);
  const path=new URL(e.request.url).pathname;
  const landing=[scope.pathname,scope.pathname+'index.html',scope.pathname+'style.css'].includes(path);
  if(landing){
    e.respondWith(caches.open(CACHE).then(async c=>{
      try {
        const response=await fetch(e.request,{cache:'no-cache'});
        if(response.ok){await c.put(e.request,response.clone()); return response;}
        return await c.match(e.request,{ignoreSearch:true}) || response;
      } catch(error){return await c.match(e.request,{ignoreSearch:true}) || Response.error();}
    }));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async c=>await c.match(e.request,{ignoreSearch:true}) || fetch(e.request)));
});
