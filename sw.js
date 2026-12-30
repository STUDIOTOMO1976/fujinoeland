/* STUDIOTOMO FUJINOE LAND v21.10. Install beside index.html.
 * Retain the offline shell and cache WebP artwork as it is viewed.
 * Movies, partial requests and other sites go straight to the browser.
 */
'use strict';
const APP='FUJINOE_LAND';
const BUILD='studiotomo-fujinoeland-21-10-coaster-20261231';
// Keep the previous cache name so existing users do not lose offline access
// during a service-worker update or need to redownload an unchanged shell.
const CACHE='studiotomo-fujinoeland-shell-v1';
const SHELL=new URL('./index.html',self.registration.scope).href;
const MENU=new URL('./land-menu.js?v=21.9',self.registration.scope).href;
const ROOT=new URL(self.registration.scope).pathname;
const ART_DIR=ROOT+'fl21/';
const ART_PREFIX='studiotomo-fujinoeland-webp:'+encodeURIComponent(ROOT)+':';
// The same fl21 WebP files are used for this release. Retain offline copies.
const ART_CACHE=ART_PREFIX+'studiotomo-fujinoeland-21-0-cinema-20261229';
const isShell=u=>u.origin===self.location.origin&&(u.pathname===ROOT||u.pathname===ROOT+'index.html');
const isArt=u=>u.origin===self.location.origin&&u.pathname.startsWith(ART_DIR)&&
  /^[A-Za-z0-9_-][A-Za-z0-9_.-]*\.webp$/i.test(u.pathname.slice(ART_DIR.length));
const usableArt=res=>res&&res.status===200&&!res.redirected&&!res.headers.has('Content-Range')&&
  /^image\/webp(?:\s*;|$)/i.test(res.headers.get('Content-Type')||'')&&
  !/\bno-store\b/i.test(res.headers.get('Cache-Control')||'');
const BUILD_PATTERN=/<meta\s+name=["']studiotomo-build["']\s+content=["']([^"']+)["']/i;
const rank=v=>{const m=String(v||'').match(/fujinoeland-(\d+)-(\d+)/);return m?Number(m[1])*1000+Number(m[2]):-1};
let checking=null,lastCheckAt=0,lastResult='';

async function readBuild(response){
  if(!response)return '';
  if(!response.body||!response.body.getReader)return '';
  const reader=response.body.getReader();const dec=new TextDecoder();let head='',bytes=0;
  try{
    for(let i=0;i<10&&bytes<32768;i++){
      const part=await reader.read();if(part.done)break;
      bytes+=part.value.byteLength;
      head+=dec.decode(part.value,{stream:true});
      const match=head.match(BUILD_PATTERN);
      if(match)return match[1];
    }
    return (head.match(BUILD_PATTERN)||[])[1]||'';
  }finally{
    // Some servers ignore Range and return the full HTML.
    // Stop the stream as soon as the version tag has been read.
    try{reader.cancel().catch(()=>{})}catch(_){}
  }
}
async function readCached(){const cache=await caches.open(CACHE);return {cache,shell:await cache.match(SHELL)};}
async function messageClients(type,build){
  const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  for(const client of clients){
    try{if(isShell(new URL(client.url)))client.postMessage({app:APP,type,build})}catch(_){}
  }
}
async function storeFull(cache,previous,requestedBuild,source=SHELL){
  // Full transfer is made only for the first install or after a newer build is seen.
  const response=await fetch(new Request(source,{cache:previous?'reload':'default',credentials:'same-origin'}));
  if(response.status!==200||response.type==='opaque'||response.headers.has('Content-Range'))return '';
  const fresh=await readBuild(response.clone());
  if(rank(fresh)<0||rank(fresh)<rank(previous)||
     (requestedBuild&&rank(fresh)<rank(requestedBuild)))return '';
  if(fresh===previous)return fresh;
  // Competing old/new workers share this cache during activation. Re-read just before
  // writing so a slower request never replaces a newer offline page.
  const latest=await cache.match(SHELL);
  const inCache=await readBuild(latest?.clone());
  if(rank(inCache)>rank(fresh))return inCache;
  if(fresh===inCache)return fresh;
  await cache.put(SHELL,response);
  if(inCache)await messageClients('UPDATED',fresh);
  return fresh;
}
async function probeRemoteBuild(){
  const url=new URL(SHELL);url.searchParams.set('_st_check',String(Date.now()));
  const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),6500);
  try{
    // Pages servers supporting HTTP Range send only the first ~8 KB.
    // Others are streamed only until the small build meta tag is found.
    const response=await fetch(url.href,{method:'GET',cache:'no-store',credentials:'same-origin',
      headers:{Range:'bytes=0-8191'},signal:ctrl.signal});
    if(!response.ok||response.type==='opaque')return '';
    const type=response.headers.get('content-type')||'';
    if(type&&!/html|octet-stream/i.test(type))return '';
    return await readBuild(response);
  }finally{clearTimeout(timer);ctrl.abort()}
}
function checkLatest(force=false){
  if(checking)return checking;
  // Merge a navigation and its page's follow-up check into one request.
  if(!force&&Date.now()-lastCheckAt<12000)return Promise.resolve(lastResult);
  lastCheckAt=Date.now();
  checking=(async()=>{
    const {cache,shell}=await readCached();
    const old=await readBuild(shell?.clone());
    let remote='';
    try{remote=await probeRemoteBuild()}catch(_){}
    if(rank(remote)>rank(old)){
      try{const got=await storeFull(cache,old,remote);if(got)lastResult=got;}
      catch(_){} // Keep previous offline shell if network or quota fails.
    }else if(old){lastResult=old;}
    return lastResult;
  })().finally(()=>{checking=null});
  return checking;
}
// Registration happens after page load. Recover artwork loaded before claim()
// from the HTTP cache only. Missing entries never trigger a network transfer.
async function recoverEarlyArt(){
  const {shell}=await readCached();
  if(!shell)return;
  const html=await shell.text();
  const urls=new Set();
  for(const match of html.matchAll(/(?:^|[\s"'(=])((?:\.\/)?fl21\/[A-Za-z0-9_.-]+\.webp(?:\?[\w.=&%-]+)?)/gi)){
    const u=new URL(match[1],SHELL);
    if(isArt(u))urls.add(u.href);
  }
  if(!urls.size)return;
  const cache=await caches.open(ART_CACHE);
  const next=urls.values();
  async function copy(){
    for(const url of next){
      try{
        if(await cache.match(url))continue;
        const request=new Request(url,{mode:'same-origin',cache:'only-if-cached',
          credentials:'include',redirect:'error',headers:{Accept:'image/webp,image/*,*/*;q=0.8'}});
        if(request.cache!=='only-if-cached')return;
        const response=await fetch(request);
        if(usableArt(response))await cache.put(url,response);
      }catch(_){} // Cache misses and unsupported cache modes are harmless.
    }
  }
  await Promise.all([copy(),copy()]);
}
async function serveArt(event){
  const req=event.request;
  let cache;
  try{
    cache=await caches.open(ART_CACHE);
    const hit=await cache.match(req);
    if(hit)return hit;
  }catch(_){} // Storage restrictions must not block online images.
  const response=await fetch(req);
  if(cache&&usableArt(response)){
    const copy=response.clone();
    event.waitUntil(cache.put(req,copy).catch(()=>{}));
  }
  return response;
}
self.addEventListener('install',event=>{
  self.skipWaiting();
  // The menu has its own versioned URL. Keep it available with the offline map.
  event.waitUntil(caches.open(CACHE).then(cache=>cache.add(MENU)).catch(()=>{}));
  event.waitUntil((async()=>{
    try{
      const {cache,shell}=await readCached();
      if(!shell){
        // Reuse the browser's just-downloaded HTML (often /fujinoeland/)
        // when its HTTP cache permits.
        let source=SHELL;
        try{
          const pages=await self.clients.matchAll({type:'window',includeUncontrolled:true});
          for(const page of pages){
            const url=new URL(page.url);
            if(url.origin===self.location.origin&&!url.search&&
               (url.pathname===ROOT||url.pathname===ROOT+'index.html')){
              source=url.href;break;
            }
          }
        }catch(_){}
        await storeFull(cache,'','',source);
      }else{
        const saved=await readBuild(shell);
        if(rank(saved)<rank(BUILD))await storeFull(cache,saved,BUILD);
      }
    }catch(_){} // An online first visit still works without a filled cache.
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    await self.clients.claim();
    try{await recoverEarlyArt()}catch(_){}
    // Keep the existing shell, other scopes and all player data.
    try{
      const {shell}=await readCached();
      if(await readBuild(shell)!==BUILD)return;
      for(const name of await caches.keys()){
        if(!name.startsWith(ART_PREFIX)||name===ART_CACHE)continue;
        const prior=rank(name.slice(ART_PREFIX.length));
        if(prior>=0&&prior<rank(BUILD))await caches.delete(name);
      }
    }catch(_){}
  })());
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||req.headers.has('Range')||req.headers.has('If-Range'))return;
  const u=new URL(req.url);
  if(req.destination==='script'&&u.href===MENU){
    event.respondWith((async()=>{
      try{
        const hit=await (await caches.open(CACHE)).match(req);
        if(hit)return hit;
      }catch(_){}
      return fetch(req);
    })());
    return;
  }
  if(req.destination==='image'&&isArt(u)){
    event.respondWith(serveArt(event));
    return;
  }
  if(req.mode!=='navigate'||!isShell(u))return;
  event.respondWith((async()=>{
    let info;
    try{info=await readCached()}catch(_){info=null}
    if(info?.shell){
      event.waitUntil(checkLatest().catch(()=>{}));
      return info.shell; // Readable immediately without network, including offline.
    }
    try{
      const response=await fetch(event.request);
      if(response.status===200&&!response.headers.has('Content-Range')){
        // Clone *before* returning to the browser, otherwise its body may be locked.
        const forCheck=response.clone(),forCache=response.clone();
        event.waitUntil((async()=>{
          const {cache}=await readCached();
          const version=await readBuild(forCheck);
          if(rank(version)>=0)try{await cache.put(SHELL,forCache)}catch(_){}
        })().catch(()=>{}));
        return response;
      }
    }catch(_){}
    return new Response('<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ふじのえランド</title><main style="font:18px sans-serif;padding:2em;text-align:center"><h1>ふじのえランド</h1><p>オフラインで開くには、オンラインのときに一度表示してください。</p></main></html>',
      {status:503,headers:{'Content-Type':'text/html; charset=utf-8'}});
  })());
});
self.addEventListener('message',event=>{
  const data=event.data||{};
  if(data.type!=='FUJINOE_CHECK_LATEST')return;
  event.waitUntil((async()=>{
    try{
      const {shell}=await readCached();const cached=await readBuild(shell?.clone());
      if(cached)event.source?.postMessage({app:APP,type:'VERSION',build:cached});
      // On an offline network, the probe fails quickly without losing the shell.
      await checkLatest();
    }catch(_){}
  })());
});
