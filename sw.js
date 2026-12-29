// A versão e a lista são escritas quando se constrói a app. Ver vite.config.ts.
const VERSAO = 'fioforma-my8bjsu8', PESADOS = 'fioforma-modelos-1'
const LISTA = ["assets/drag-measure-C2eejqOP.js","assets/familjen-grotesk-extra-wght-normal-mfF_rpT_.woff2","assets/familjen-grotesk-latin-ext-wght-normal-S8JT2P2k.woff2","assets/familjen-grotesk-latin-wght-normal-DlJLLT2R.woff2","assets/familjen-grotesk-vietnamese-wght-normal-BuBJdbPJ.woff2","assets/index-DOpgasEd.css","assets/index-nlZC9aPu.js","assets/layout-fetched-DBkpXGvW.js","assets/measure-Kv0Y_wz6.js","assets/recorte.worker-BuoA1Hgc.js","icones/apple-touch-icon.png","icones/icone-192.png","icones/icone-512.png","icones/simbolo.svg","./","manifest.webmanifest"]

self.addEventListener('install', (e) => { e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(LISTA)).then(() => self.skipWaiting())) })
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('fioforma-') && k !== VERSAO && k !== PESADOS).map((k) => caches.delete(k)))).then(() => self.clients.claim())) })
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url)
  // O tempo e os sítios vêm sempre da rede, e nada disso fica guardado aqui.
  if (e.request.method !== 'GET' || u.origin !== location.origin) return
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request).catch(() => caches.match('./'))); return }
  const pesado = /\.(wasm|onnx)$/.test(u.pathname)
  e.respondWith(caches.match(e.request).then((r) => r ?? fetch(e.request).then((n) => { if (pesado && n.ok) { const c = n.clone(); e.waitUntil(caches.open(PESADOS).then((x) => x.put(e.request, c))) } return n })))
})
