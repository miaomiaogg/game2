// Only store this game's HTML. The scope may share its origin with other sites.
const home=self.registration.scope, name='ember-grove:game2:8.2';
const version=new URL('index.html?v=82',home).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const response=await fetch(version,{cache:'force-cache',credentials:'omit'});
 if(!response.ok||response.redirected||!response.headers.get('content-type')?.includes('text/html'))throw Error('Offline copy unavailable');
 const page=await response.clone().text();
 if(!page.includes('守火之夜 V8.2</title>')||!page.trim().endsWith('</html>'))throw Error('Incomplete game');
 const cache=await caches.open(name);
 await cache.put(home,response);
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.mode!=='navigate'||e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 if(u.origin+u.pathname!==home&&u.origin+u.pathname!==home+'index.html')return;
 e.respondWith((async()=>{
  const copy=await caches.match(home,{cacheName:name});
  if(copy&&(!u.search||u.search==='?v=82')&&e.request.cache!=='reload')return copy;
  try{
   const page=await fetch(e.request);
   return page.ok||!copy?page:copy
  }catch(error){if(copy)return copy;throw error}
 })())
})
