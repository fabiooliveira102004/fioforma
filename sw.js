// A versão e a lista são escritas quando se constrói a app. Ver vite.config.ts.
const VERSAO = 'fioforma-my93dy3m', PESADOS = 'fioforma-modelos-1'
const LISTA = ["assets/dist-R1OuBOnG.js","assets/drag-measure-DLzVIUkM.js","assets/index-BqLZiLXf.css","assets/index-CtfVSxAF.js","assets/layout-fetched-DtEQwDbI.js","assets/measure-DReEN9_0.js","assets/recorte.worker-D-tiHKRh.js","icones/apple-touch-icon.png","icones/icone-192.png","icones/icone-512.png","icones/simbolo.svg","./","manifest.webmanifest"]

self.addEventListener('install', (e) => { e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(LISTA)).then(() => self.skipWaiting())) })
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('fioforma-') && k !== VERSAO && k !== PESADOS).map((k) => caches.delete(k)))).then(() => self.clients.claim())) })
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url)
  // O tempo, os sítios e a conta vêm sempre da rede, e nada disso fica guardado aqui.
  if (e.request.method !== 'GET' || u.origin !== location.origin) return
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request).catch(() => caches.match('./'))); return }
  // O modelo e a roupa de exemplo só se guardam da primeira vez que fazem falta.
  const pesado = /\.(wasm|onnx)$|\/exemplo\//.test(u.pathname)
  e.respondWith(caches.match(e.request).then((r) => r ?? fetch(e.request).then((n) => { if (pesado && n.ok) { const c = n.clone(); e.waitUntil(caches.open(PESADOS).then((x) => x.put(e.request, c))) } return n })))
})
