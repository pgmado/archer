const prefix = `archer:${self.registration.scope}:`
const name = prefix + '80ddf76e825a2c59'
const files = new Set(["archive-DwG2gBx5.js","dm-sans-extra-wght-normal-DajbPUxc.woff2","dm-sans-latin-ext-wght-normal-CHYKTauU.woff2","dm-sans-latin-wght-normal-B-1ZcOuy.woff2","index-BG73AFuJ.js","index-CWqo7MRK.css","index.html","licenses.txt","manifest.webmanifest","mark.svg","source-serif-4-cyrillic-ext-wght-normal-DTSB1ANi.woff2","source-serif-4-cyrillic-wght-normal-D1hemxfx.woff2","source-serif-4-extra-wght-normal-pz0L8T_v.woff2","source-serif-4-greek-wght-normal-COp0qtbD.woff2","source-serif-4-latin-ext-wght-normal-DKJ-im7e.woff2","source-serif-4-latin-wght-normal-BbGkfEy-.woff2","source-serif-4-vietnamese-wght-normal-D1LMS7JB.woff2"].map(file => new URL(file, self.registration.scope).href))
const index = new URL('index.html', self.registration.scope).href
self.addEventListener('install', event => {
  event.waitUntil(caches.open(name).then(cache => cache.addAll([...files].map(url =>
    new Request(url, {cache: 'reload', credentials: 'omit'})))))
})
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(prefix) && k !== name)
    .map(k => caches.delete(k)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', event => {
  const r = event.request
  if (r.method !== 'GET' || r.headers.has('authorization')) return
  const requestUrl = new URL(r.url)
  requestUrl.hash = ''
  const url = requestUrl.href === self.registration.scope ? index : requestUrl.href
  if (files.has(url)) event.respondWith(caches.open(name).then(async cache => await cache.match(url) || fetch(r)))
})
