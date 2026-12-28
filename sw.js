const CACHE='mpb-estudo-v14';

const ASSETS=['./','./index.html','./ciclo.html','./harmonizador.html','./pentatonica.html','./curso.html','./curso-teoria-mpb.pdf','./gira.html','./campo-menor.html','./campo-maior.html','./campo-sem-decorar.html','./diminuto.html','./descida.html','./modelagem-fisica.html','./quatro-acordes.html','./sinais.html','./treino-do-dia.html','./desafio-ouvido.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./samples/C2.b64','./samples/Ds2.b64','./samples/Fs2.b64','./samples/A2.b64','./samples/C3.b64','./samples/Ds3.b64','./samples/Fs3.b64','./samples/A3.b64','./samples/C4.b64','./samples/Ds4.b64','./samples/Fs4.b64','./samples/A4.b64','./samples/C5.b64','./samples/Ds5.b64','./samples/Fs5.b64','./samples/A5.b64','./samples/C6.b64'];

self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});

self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});

self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const
copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return res;}).catch(()=>caches.match('./ciclo.html'))))});
