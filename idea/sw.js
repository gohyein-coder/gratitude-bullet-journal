/* 아이디어노트는 https://gohyein-coder.github.io/idea-note/ 로 옮겼어요. 예전 서비스 워커는 스스로 치우고 물러난다 */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const ks = await caches.keys();
    await Promise.all(ks.filter((k) => /^idea-v\d/.test(k)).map((k) => caches.delete(k)));
    await self.registration.unregister();
    const cs = await self.clients.matchAll({ type: 'window' });
    cs.forEach((c) => c.navigate('https://gohyein-coder.github.io/idea-note/').catch(() => {}));
  })());
});
