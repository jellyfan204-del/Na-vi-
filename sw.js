// // 19.68: refreshed AFOP-inspired header shell. Media is cached only as requested.
const CACHE='navi-path-v19-68-mobile', ROOT=new URL('./',self.registration.scope), INDEX=new URL('index.html',ROOT).href;
const sameScope=u=>u.origin===ROOT.origin&&u.pathname.startsWith(ROOT.pathname);
async function getCache(){try{return await caches.open(CACHE)}catch{return null}}
async function read(key){try{const c=await getCache();const hit=c&&await c.match(key);if(hit)return hit;for(const name of (await caches.keys()).reverse()){if(!name.startsWith('navi-path-')||name===CACHE)continue;const old=await caches.open(name),r=await old.match(key);if(r)return r}}catch{}return null}
async function store(key,r){try{if(r.ok&&r.status===200){const c=await getCache();if(c)await c.put(key,r)}}catch{}}
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
function tryNetwork(req,timeout){if(!timeout)return fetch(req,{cache:'no-store'});const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),timeout);return fetch(req,{cache:'no-store',signal:ctl.signal}).finally(()=>clearTimeout(t))}
function isHome(u){return u.pathname===ROOT.pathname||u.pathname===new URL(INDEX).pathname}
function offlinePage(){return new Response('<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1"><title>Na’vi · recovery</title><h2>Hometree is offline</h2><p>Reconnect and reopen the app. Do not clear site storage.</p><a href="./recovery.html">Recovery tools</a> <button onclick="location.reload()">Retry</button>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8'}})}
self.addEventListener('fetch',e=>{const req=e.request,u=new URL(req.url);if(req.method!=='GET'||!sameScope(u))return;const nav=req.mode==='navigate',home=nav&&isHome(u),key=home?INDEX:req.url,range=req.headers.get('range');
 e.respondWith((async()=>{
  if(nav){const cached=read(key);const network=tryNetwork(req,0).then(r=>{if(!r.ok)return null;const copy=r.clone();try{e.waitUntil(store(key,copy))}catch{}return r}).catch(()=>null);const fallback=cached.then(old=>old?new Promise(resolve=>setTimeout(()=>resolve(old),10000)):network.then(()=>null));const winner=await Promise.race([network,fallback]);if(winner)return winner;return (await cached)||offlinePage()}
  // A retry for a source pack bypasses old caches and refreshes the canonical offline copy.
  if(/\/source1956-(culture|workbook)-\d+\.json$/.test(u.pathname)&&u.searchParams.has('retry')){
   const canonical=new URL(u.href);canonical.searchParams.delete('retry');
   try{const r=await fetch(req,{cache:'reload'});if(r.ok&&r.status===200){const copy=r.clone();e.waitUntil(store(canonical.href,copy))}return r}catch{return new Response('',{status:503})}
  }
  // A versioned bundle is immutable; reuse its exact cached URL, not an old script from another release.
  const old=await read(key);if(old){if(!range)return old;if(/\.mp4$/i.test(u.pathname)){const m=/^bytes=(\d+)-(\d*)$/.exec(range);if(m){const b=await old.blob(),start=+m[1],end=Math.min(m[2]?+m[2]:b.size-1,b.size-1);if(start<=end)return new Response(b.slice(start,end+1),{status:206,headers:{'Content-Type':'video/mp4','Content-Range':`bytes ${start}-${end}/${b.size}`,'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}})}}}
  try{const r=await fetch(req);if(!range&&r.ok&&r.status===200){const copy=r.clone();e.waitUntil(store(key,copy))}return r}catch{return new Response('',{status:503})}
 })())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.openWindow('./'))});
