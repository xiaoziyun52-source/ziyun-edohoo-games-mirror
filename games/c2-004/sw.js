const prefix='pampa-truco:'+self.registration.scope+':'
const version=prefix+"df5c4c8540ca"
const files=['./','index.html','style.css','app.js','art.js','sky.js','truco.js','manifest.webmanifest','icon-192.png','icon-512.png','fonts/press-start-2p.woff2','fonts/pixelify-sans.woff2']
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
  await self.clients.claim()
})()))
const paths=files.map(f=>new URL(f,self.registration.scope).href)
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!paths.includes(e.request.url))return
  e.respondWith(fetch(e.request).catch(async()=> (await caches.open(version)).match(e.request)))
})
