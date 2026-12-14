/* 지니의 핫딜 — 홈 화면 추가(PWA)용 최소 서비스 워커
   - 설치 조건(서비스 워커 + fetch 핸들러)만 충족하고, 캐시는 하지 않는다.
   - 핫딜·가격이 자주 바뀌므로 항상 네트워크에서 최신 페이지를 받는다. */
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

/* respondWith 없이 두면 브라우저가 평소처럼 네트워크로 요청한다. */
self.addEventListener('fetch', () => {});
