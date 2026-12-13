/* GOtown offline cache. Bump VERSION whenever any file changes so phones pick up the new copy. */
const VERSION="gotown-v10";
const FILES=["./","index.html","manifest.webmanifest","apple-touch-icon.png","icon-192.png","icon-512.png","icon-512-maskable.png","favicon-64.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
 const same=new URL(r.url).origin===location.origin;
 if(same){/* network first for the page so updates show, cache as fallback offline */
  e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match("index.html"))));return}
 /* Google Fonts: keep a copy once loaded, so text looks the same offline */
 if(/fonts\.(googleapis|gstatic)\.com/.test(r.url))e.respondWith(caches.open(VERSION).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{c.put(r,res.clone());return res}))));
});
