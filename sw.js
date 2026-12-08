var V="fin-v1",CORE=["./","index.html","manifest.json","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V&&x!=="fin-fonts"}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url);
if(u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com"){e.respondWith(caches.open("fin-fonts").then(function(c){return c.match(r).then(function(h){return h||fetch(r).then(function(n){c.put(r,n.clone());return n}).catch(function(){return h})})}));return}
if(u.origin===location.origin){e.respondWith(caches.open(V).then(function(c){return c.match(r,{ignoreSearch:true}).then(function(h){var n=fetch(r).then(function(x){if(x&&x.ok)c.put(r,x.clone());return x}).catch(function(){return h||c.match("index.html")});return h||n})}))}});
