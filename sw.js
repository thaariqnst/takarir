/* Keeps a copy of the Takarir page, so the website and the installed app also open without internet.
   It only ever handles Takarir's own page. Movies and subtitles never pass through here.
   Online, the newest version is used. Offline, or when the network is slow, the kept copy is. */
const CACHE = 'takarir';
const PAGE = new URL('takarir.html', self.registration.scope).href;
const FRONT = self.registration.scope;
const WAIT = 3000;

async function newest(url) {
  const answer = await fetch(url, { cache: 'no-cache' });
  if (answer.ok) await (await caches.open(CACHE)).put(url, answer.clone());
  return answer;
}

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(Promise.all([PAGE, FRONT].map(async url => { if (!(await newest(url)).ok) throw new Error('Not kept: ' + url); })));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const url = e.request.url.replace(/[?#].*/, '');
  if (e.request.mode !== 'navigate' || (url !== PAGE && url !== FRONT)) return;
  const fresh = newest(url);
  e.waitUntil(fresh.catch(() => {}));   // a slow answer is still kept for next time
  e.respondWith((async () => {
    const kept = await caches.match(url);
    if (!kept) return fresh;
    return Promise.race([
      fresh.then(answer => answer.ok ? answer : kept, () => kept),
      new Promise(done => setTimeout(done, WAIT, kept))
    ]);
  })());
});
