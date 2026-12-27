const C='voice-planner-3',F=['./','privacy.html','manifest.webmanifest','o400.woff2','o600.woff2','o800.woff2','x400.woff2','x600.woff2','x800.woff2','icon-192.png'];
addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));skipWaiting()});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('voice-planner-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode=='navigate'?caches.match('./'):Response.error()))))});
