const root = self.registration.scope
const cacheName = 'a-escot-shell-1'
const files = ['a-escot-qr.png', 'manifest.webmanifest?v=2', 'apple-touch-icon.png?v=2',
  'favicon.png?v=2', 'favicon.ico?v=2', 'icon-192.png?v=2', 'icon-512.png?v=2']
const assets = new Set(files.map(file => new URL(file, root).pathname))

async function refresh(request) {
  const response = await fetch(request)
  if (response.ok && response.headers.get('content-type')?.includes('text/html')) {
    const html = await response.clone().text()
    if (html.includes('id="appCode"') && html.trimEnd().endsWith('</html>')) {
      const cache = await caches.open(cacheName)
      await cache.put(root, response.clone())
    }
  }
  return response
}

self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(cacheName)
  await cache.addAll(files.map(file => new Request(new URL(file, root), {cache:'reload'})))
  await refresh(new Request(root + '?install=' + Date.now(), {cache:'no-store'}))
  if (!await cache.match(root)) throw Error('Missing app shell')
  await self.skipWaiting()
})()))
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()))

self.addEventListener('fetch', event => {
  const req = event.request
  const url = new URL(req.url)
  if (req.method !== 'GET' || url.origin !== self.location.origin) return
  const page = url.pathname === new URL(root).pathname || url.pathname === new URL('index.html',root).pathname
  if (page && req.mode !== 'navigate' && url.searchParams.has('update')) {
    event.respondWith(refresh(req))
  } else if (page && req.mode === 'navigate') {
    event.respondWith(caches.open(cacheName).then(async cache => await cache.match(root) || refresh(req)))
  } else if (assets.has(url.pathname)) {
    event.respondWith(caches.open(cacheName).then(async cache => await cache.match(req,{ignoreSearch:true}) || fetch(req)))
  }
})
