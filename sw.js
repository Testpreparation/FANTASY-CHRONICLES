const CACHE="fantasy-chronicles-v8";
const ASSETS=["./","./index.html","./assets/css/styles.css","./assets/js/main.js","./assets/js/data.js","./assets/js/storage.js","./assets/js/economy.js","./assets/js/progression.js","./assets/js/battle-rules.js","./assets/js/character-art.js","./assets/js/enemy-art.js","./manifest.webmanifest"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS))));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key))))));
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET")return;
  event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
    const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));return response;
  }).catch(()=>caches.match("./index.html"))));
});