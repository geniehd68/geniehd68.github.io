# 지니의 핫딜 — 링크모음 홈페이지

GitHub Pages 저장소(`geniehd68/geniehd68.github.io`, `main` 브랜치 루트)다.
`index.html` + `images/` + `data/` + `manifest.webmanifest` + `sw.js` 로 이루어진다.

## 자주 고치는 곳

| 바꿀 것 | 파일 |
|---|---|
| 상품 카드 추가·수정·삭제 (순서, `pinned`, `topAfterPinned` 대상 포함) | **`data/products.json`** — 상품 객체 배열 |
| 사이트 이름·부제·헤더 버튼·고정 6종/7번째 키·라운드 로빈 순서·GA4 ID·Supabase URL/anon 키·출석체크 문구·문의 이메일·푸터 고지 | **`data/config.json`** |

- `index.html`은 위 두 파일을 `fetch(..., { cache: 'no-store' })`로 읽어 화면을 그린다.
- `<title>`·`og:*`·`meta description`·헤더 HTML은 최초 렌더링·SEO용 **기본값**이 `index.html`에도 남아 있으니, 이름을 바꾸면 `data/config.json`과 함께 맞춰 준다. (GA4 스니펫 `G-HNPDRPNMMT`도 head에 기본값으로 남아 있고, `config.json`의 `ga4Id`가 다르면 추가로 초기화된다.)
- 찜 목록(`fav_ids_v1`)·최근 본 상품(`recent_ids_v1`)·보기 설정(`view_mode_v1`)은 방문자 브라우저 `localStorage`에만 저장된다.

## 운영자 전용 통계 대시보드 (4단계)

- **`admin.html`** — `https://geniehd68.github.io/admin.html` (검색엔진 `noindex, nofollow`). Supabase Auth 이메일+비밀번호로 로그인한 운영자만 `get_admin_stats` RPC로 클릭 통계·제휴사 비중·TOP 10·출석 현황을 본다. 비밀번호는 저장하지 않고 세션 토큰만 `sessionStorage`에 둔다. `?demo=1`로 열면 mock 데이터 미리보기.
- **클릭 수집** — `index.html`의 상품 카드 `실시간 특가 확인하기` 클릭 시 `data/config.json`의 `enableClickTracking: true`면 Supabase `log_click` RPC를 fire-and-forget(`fetch keepalive`)으로 호출한다. 실패해도 링크 이동·GA4·`recent_ids_v1`에는 영향 없음. 익명(상품 ID·제휴사·제목·기기 mobile/desktop)만 저장.
- **DB 스키마** — `work/analytics/click_stats.sql` (테이블 `click_logs`, RPC `log_click`(anon만 EXECUTE), `get_admin_stats`(authenticated+운영자 이메일 화이트리스트 `admin_allowlist`만)). 기존 출석체크 테이블은 읽기만 하며 건드리지 않는다.

## 나중에 템플릿화할 때 바꿀 파일 2개

1. **`data/config.json`**
2. **`data/products.json`**

그 밖에 함께 손봐야 하는 것: `index.html` head의 `<title>`/`og:*` 기본값, 로고·이미지(`images/`), `manifest.webmanifest` 이름, `sw.js`(수정 거의 없음).
