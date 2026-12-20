/* Becoming Her 2027 offline worker. Generated at build time; do not edit. */
const CACHE = 'becoming-her-sealed-5aee372f726f'
const ASSETS = ["./app-873248dcc8.enc","./assets/cormorant-garamond-latin-wght-italic-C-nL33vl.woff2","./assets/cormorant-garamond-latin-wght-normal-CUoBjw-S.woff2","./assets/gate-CpX8gxAl.js","./assets/index-CDbdByGQ.css","./assets/inter-latin-wght-normal-B-_oQOMI.woff2","./assets/playfair-display-latin-wght-italic-DmbndNpe.woff2","./assets/playfair-display-latin-wght-normal-BOwq7MWX.woff2","./check.html","./icons/apple-touch-icon.png","./icons/favicon.svg","./icons/icon-192.png","./icons/icon-512.png","./icons/maskable-512.png","./index.html","./manifest.webmanifest"]
const HOME = new URL('./', self.location).pathname
// Every file is fetched fresh from the host, never from the browser's ordinary cache, so one version is saved whole.
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())) })
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('becoming-her-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', (e) => {
  const req = e.request
  const url = new URL(req.url)
  if (req.method !== 'GET' || url.origin !== self.location.origin) return
  // Straight to the host, never the saved copy: the list of files, and anything the device check asks for afresh.
  if (url.pathname.endsWith('/files.json') || url.searchParams.has('from-host')) return
  if (req.mode === 'navigate') {
    // The app's own address and the device check open at once from the saved copy, with or without a connection.
    // Any other address under the app is left to the host, which answers "not found" for whatever is not a published file.
    const page = url.pathname === HOME || url.pathname === HOME + 'index.html' ? './index.html' : url.pathname === HOME + 'check.html' ? './check.html' : null
    if (!page) return
    e.respondWith(caches.open(CACHE).then((c) => c.match(page)).then((hit) => hit || fetch(req)))
    return
  }
  // Everything the app needs was saved when this version was installed, and nothing is added afterwards. So a page
  // sent by a hotel or airport sign-in screen in a file's place can never be kept as that file.
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req)))
})
