'use strict';
// Repository-relative scope makes the project work at both username.github.io/ballwerk/ and a custom domain.
const BUILD = '972ae9565148';
const ROOT = self.registration.scope;
const CACHE_PREFIX = 'ballwerk-pwa:' + ROOT + ':';
const CACHE = CACHE_PREFIX + BUILD;
const FILES = ['./', './index.html', './camera.html', './manifest.webmanifest', './pwa.js', './icons/ballwerk-192.png', './icons/ballwerk-512.png', './icons/ballwerk-maskable-512.png', './icons/apple-touch-icon.png'];
const ASSETS = new Set(FILES.map(path=>new URL(path,ROOT).href));
const SHELL = new URL('./index.html',ROOT).href;
const CAMERA = new URL('./camera.html',ROOT).href;

self.addEventListener('install', event => {
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    // A successful install guarantees the complete app shell, including both views.
    await cache.addAll(FILES.map(file=>new Request(new URL(file,ROOT),{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const name of await caches.keys())if(name.startsWith(CACHE_PREFIX)&&name!==CACHE)await caches.delete(name);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==new URL(ROOT).origin || !url.href.startsWith(ROOT))return;
  // Ignore non-project resources and never capture camera input (which isn't an HTTP fetch).
  const clean=new URL(url.href);clean.search='';clean.hash='';
  if(request.mode==='navigate'){
    const fallback=clean.href===CAMERA?CAMERA:(clean.href===SHELL||clean.href===ROOT?SHELL:null);
    if(!fallback)return;
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      try{
        const fresh=await fetch(request);
        if(fresh.ok)await cache.put(fallback,fresh.clone());
        return fresh;
      }catch(error){return await cache.match(fallback)||Response.error();}
    })());
    return;
  }
  if(!ASSETS.has(clean.href))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    try{const fresh=await fetch(request);if(fresh.ok)await cache.put(clean.href,fresh.clone());return fresh;}
    catch(error){return await cache.match(clean.href)||Response.error();}
  })());
});
