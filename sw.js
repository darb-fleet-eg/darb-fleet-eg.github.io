const C='darb-v42',T='darb-tiles',A='darb-area',MAXT=1500;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(['./','index.html','data.js','rl-data.js','leaflet.js','leaflet.css','icon.svg','icon-192.png','icon-512.png','apple-touch-icon.png','manifest.json','cairo-arabic.woff2','cairo-latin.woff2'].map(u=>c.add(u).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==T&&x!==A).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
let puts=0;
async function trim(c){try{const k=await c.keys();if(k.length>MAXT)await Promise.all(k.slice(0,k.length-MAXT+100).map(x=>c.delete(x)))}catch(e){}}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method==='GET'&&u.hostname==='tile.openstreetmap.org'){e.respondWith(caches.open(T).then(async c=>{const hit=await c.match(e.request.url)||await caches.open(A).then(a=>a.match(e.request.url));if(hit)return hit;try{const r=await fetch(e.request.url,{mode:'cors',credentials:'omit'});if(r.ok){c.put(e.request.url,r.clone()).then(()=>{if(++puts%50===0)trim(c)}).catch(()=>{})}return r}catch(x){return fetch(e.request)}}));return}
 if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(nf(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html').then(x=>x||caches.match('./')):Response.error()))))});
function nf(req){return new Promise((res,rej)=>{let done=0;const t=setTimeout(()=>{if(!done){done=1;rej()}},4000);fetch(req).then(r=>{clearTimeout(t);if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(req,k)).catch(()=>{})}if(!done){done=1;res(r)}}).catch(x=>{clearTimeout(t);if(!done){done=1;rej(x)}})})}
