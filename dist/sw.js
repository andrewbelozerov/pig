const CACHE='hryuk-0.1.29-l01-616083fa461e';const ASSETS=["./","./index.html","./base.css","./app.css","./layout.css","./app.js","./manifest.webmanifest","./assets/icon-192.png","./assets/icon-512.png","./assets/maskable-192.png","./assets/maskable-512.png","./assets/apple-touch-icon.png","./assets/favicon.svg","./assets/favicon.ico","./assets/logo-wordmark.svg","./assets/logo-wordmark-quiet.svg","./audio-credits.json","./short-pig-01.wav","./short-human-02.wav","./short-pig-03.wav","./long-pig-04.wav","./long-human-05.wav","./long-pig-06.wav","./long-human-07.wav","./series-pig-08.wav","./series-human-09.wav","./series-pig-10.wav","./series-human-11.wav","./short-cat-01.m4a","./short-cat-02.m4a","./short-human-01.m4a","./long-cat-01.m4a","./long-cat-02.m4a","./long-human-01.m4a","./series-cat-01.m4a","./series-cat-02.m4a","./series-human-01.m4a"];
const VERSION="0.1.29 L01", INTEGRITY=["sha256-7K65TSd3ATR0XzClZDU+Nx7+le8jfWIsqrShzR9tKwU=","sha256-7K65TSd3ATR0XzClZDU+Nx7+le8jfWIsqrShzR9tKwU=","sha256-QoKqJnRRpK1HsP3KGunF/YN/PrGVHCKPo05ufWedx+c=","sha256-HoYy+XXvRzXtLa31ko1Kk8feneXaCQ5xzIpWdz8EgG0=","sha256-nze93K7UXpaArpth3WNboQQYKUYXUJsGCRd7mOPy96c=","sha256-eWE+4ToMjrk55pxsCzE6+TDCDlzmoMHCnloW1f/H2LI=","sha256-DzI0oGgdcOOdiEyvKPKG6zM3puYyLe5/0aq8Rc6LOtA=","sha256-C4q0KdPNMHSskYjN3QksFMNk9EiVgzl8y5AwNxgb+N4=","sha256-3CXSGHBx/Pn34pGej8NBVxwkOICTdakyrAKt1Ozw4WQ=","sha256-SxUtsVdSF6REZY0hSJmh+INfw++7pTvhjPaop4esq0E=","sha256-gzTye4/Ilu/SKUdJxtvgoUlECMTL2SFvxuFumVVm+to=","sha256-fpVhcd4KZQh46d7daklwOe9uBPMjxLPo2+RyCwpeaWE=","sha256-t7s2zwnFZCJrU+pm8RBGJYYPnCPTZByNEdMgrsE2dKY=","sha256-YN8DGIY1WOeqKfxFjd+12mnsn9yXIDTTRqqaYkWnPrg=","sha256-g8up6gBDTSy9/uT53mqcN2ogDxFEomgeldMnUft6ItU=","sha256-eOFYGO2pFOxFHs3YgzZfmBfzV0fn0qscdD37hSzRzz4=","sha256-s/R0OcWvhNkuoTiA+boClMu6TqEIaWHrWBsFRyYgTL0=","sha256-hAK0crpa0w3tDGtE1LQ7Yo4FQjIcyLfXI+TJBC/SyIs=","sha256-nu7kRW9ZjUrYSYZMWh/bO7VSGEJmQIiIUE565bz3I+o=","sha256-GhgqijtFKjOwFS0SiNlfjtYYntLr53iEF1oUV06rAnc=","sha256-TFnBAJhtbpvmzoqyNlh506pRKMKLCJBfWDdl5KREVlw=","sha256-/CgVwFDj7jdEHJCkmMByxnaOQe89TNcerw+txvjpEjc=","sha256-IN1RQvd1gsDaytUq0BY9ivxgVdRQrc5+2+Pyz8l4/jE=","sha256-79zaldDpK6aeQ1y2h3i6+46z2rQpMdb8jet7+ws85Q4=","sha256-t6Sh8BICf3mvzVW1x6gpSI+SKgFnEXyrbyyRmCi+OsM=","sha256-Fef+vwuHOlSvLwI03KbEF8vdeqI3lKzt+nCdA/iIhic=","sha256-Qmtbu3qHmuUTrKDoIHm4/WSh1C69P69a+GEXth+KLjo=","sha256-xYmgsYZBVyXZJRwTmgFgT1HhCAsU+ADqdZSe425O4go=","sha256-IGzmAhQya5o83+dnmyx/wfDcSh0iX9y8PFBuNBC6nO4=","sha256-tKntdf4ogs9Roag+1WwwWUAWhAlXJqqe2ONvssPaNY4=","sha256-zdTDuYKAjfa/bp8kKjkAaSCxe1+EG5T2RVI181DocP8=","sha256-8afzAm0GVPPsxyZbs/mfOBRL/w0hUiJ8+MwqxVUeZjc=","sha256-pqUVNFAEhpLTjmUWA2hocdfNl8crJClDw6h3Iu29j2I=","sha256-AjQnYx1j1vI2jSnowquNqBwQYWqNLTuhntiFCOQyG60=","sha256-qvmmRzOetoaqJlSLQ7zYcVZnHRyAT4VhzA3d1TyVsC8=","sha256-RvH8ed0BTOEb+ba5/C9/oT4Iy+Eb0I5ycSSa8BDX38M=","sha256-AjQnYx1j1vI2jSnowquNqBwQYWqNLTuhntiFCOQyG60="];
const scope=self.registration.scope;
const key=CACHE+'|'+scope;
const url=p=>new URL(p,scope).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
  // Atomic addAll: partial or stale responses cannot replace a working release.
  const cache=await caches.open(key);
  await cache.addAll(ASSETS.map((p,i)=>new Request(url(p),{cache:'no-store',integrity:INTEGRITY[i]})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  await self.clients.claim();
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k.startsWith('hryuk-')&&k.endsWith('|'+scope)&&k!==key).map(k=>caches.delete(k)));
})()));
self.addEventListener('fetch',event=>{
  const r=event.request;
  if(r.method!=='GET'||!r.url.startsWith(scope)||new URL(r.url).pathname===new URL('sw.js',scope).pathname)return;
  event.respondWith((async()=>{
    const cache=await caches.open(key);
    const hit=await cache.match(r);
    if(hit)return hit;
    try{return await fetch(r)}catch(err){if(r.mode==='navigate')return cache.match(url('index.html'));throw err}
  })());
});
self.addEventListener('message',event=>{
  if(event.data?.type!=='HRYU_CACHE_STATUS'||!event.ports[0])return;
  event.waitUntil((async()=>{
    let ready=false;
    try{
      const cache=await caches.open(key);
      const entries=new Set((await cache.keys()).map(r=>r.url));
      ready=ASSETS.every(p=>entries.has(url(p)));
    }catch{}
    event.ports[0].postMessage({ready,version:VERSION,cache:CACHE});
  })());
});
