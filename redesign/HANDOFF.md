# 단말기픽 보라색 리디자인 — 실제 사이트 반영 작업서

테스트 워커(danmalgi-pick-purple)에서 확인한 디자인을, 원본 코드(engine/, content/)에 옮겨 넣고 평소처럼 deploy.sh 로 배포한다.
주소 체계, 사이트맵, 글 내용, 통계(allcare_stats), 텔레그램 알림, 매일 IndexNow 예약은 그대로 둔다.

## 기준

- 원래 결과 파일: 커밋 `58f404f` 의 `danmalgi-pick_worker.js` (2026-09-21 빌드)
- 바뀐 결과 파일: 이 브랜치(`claude/purple-redesign`)의 `danmalgi-pick_worker.js`
- 전체 변경 보기: `git diff 58f404f claude/purple-redesign -- danmalgi-pick_worker.js`

원본 코드가 9월 21일 이후에 바뀌었다면, 이 결과 파일을 그대로 배포하지 말고 아래 조각만 원본에 옮긴다.

## 옮길 것 (5가지)

1. **테마 교체** — 원본 엔진의 단말기픽 테마 `const T = {...}` 를 `redesign/theme.js` 로 통째로 바꾼다.
   - 함수 이름과 인자(layout, crumb, hero, buttons, tabs, sec, p, links, more, cards, steps, table, faq, stats, bars, market, src)는 그대로라 페이지 빌더는 고칠 필요가 없다.
   - 새로 생긴 것: `T.sprite`(아이콘), `T.header()`, `T.footer()`.
2. **head() 두 줄**
   - 폰트: Google Fonts preconnect 두 줄을 `<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>` 로 바꾼다 (T.font 는 Pretendard).
   - body 시작: `<body class="${T.bodyClass}">` 뒤에 `${T.sprite}` 를 붙인다.
3. **홈 교체** — `homePage()` 를 `redesign/home.js` 의 것으로 바꾸고, 같은 파일의 상수(HOME_MAIN, HOME_JS, HOME_FAQ_LD, HOME_RECENT, IMG)도 넣는다.
   - 상담 폼은 기존 `/api/contact`(구글 시트)로 보낸다. 보내는 항목: name, phone, addr, product, biz, msg (+ site, page).
   - 지역 안내 링크는 기존 주소(`/{wired|wireless|bluetooth}/{시도}/{시군구}/`)로만 연결된다.
4. **장비 사진 경로** — `redesign/img-route.js` 를 라우터 `handle()` 안 `/og.png` 처리 바로 앞에 넣는다.
5. **사이트 설정(SITE)**
   - `"color":"#6D3FE0","colorDark":"#5326C2"`
   - `titles.home`: `단말기픽 | 카드단말기·포스기·키오스크 전국 설치, 평균 4일 · 설치비 0원`
   - `descs.home`: `전국 소상공인 카드단말기·포스기·키오스크·테이블오더를 평균 4일 이내 설치합니다. 설치비 0원, 모든 카드사 일괄 가맹, 기존 단말기 교체·가맹정보 이전, 24시간 A/S 접수. 무료 상담 010-9677-2356.`

## 사용자 결정 사항

- 무인매장은 다루지 않는다 (홈 업종 카드·태그에서 뺐다).
- 상담 폼에 사업자등록번호 칸은 두지 않는다.
- 설치 현장 사진은 아직 없어서 갤러리는 "설치 사진 자리"로 둔다.

## 배포 전 확인

1. 원본에서 빌드한 결과를 이 브랜치의 결과 파일과 비교한다. 빌드 날짜·9월 이후 원본 변경분 말고는 차이가 없어야 한다.
2. 로컬(`npx wrangler dev`)에서:
   - 사이트맵의 모든 주소가 200인지 (지금 16,056개)
   - 홈 링크가 모두 200인지
   - 390px 폭에서 가로 넘침이 없는지, 콘솔 오류가 없는지

## 배포 후 확인

1. danmalgi-pick.com 홈과 동 페이지 하나가 보라색으로 나오는지 (캐시 때문이면 `?v=2` 를 붙여 본다)
2. 상담 폼을 한 번 제출해 구글 시트에 들어오는지
3. 전화 버튼을 눌러 텔레그램 알림이 오는지
4. `/sitemap.xml`, `/robots.txt`, `/llms.txt`, IndexNow 키 파일이 그대로 나오는지
5. 테스트 워커 danmalgi-pick-purple 을 대시보드에서 지운다
