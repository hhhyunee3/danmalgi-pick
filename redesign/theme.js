/* 새 테마 T — 원본 엔진의 단말기픽 테마(const T = {...})를 이것으로 통째로 바꾼다. */
/* 테마: 단말기픽 — 보라 톤 랜딩형 (2026-12 리디자인). 주소 체계·데이터는 그대로 두고 화면만 바꿨다. */
const T = {
  k: 'pk',
  font: 'https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css',
  themeColor: '#6D3FE0',
  faviconRadius: 16,
  bodyClass: 'pk',
  formTitle: '무료 설치 상담 신청',
  regionH2: '{지역}에서 개업할 때 자주 나오는 이야기',
  compareH2: '{지역} 상가 수, 옆 동네와 비교하면',
  bizDeepH2: '{업종} 매장에서 결제는 이렇게 돌아갑니다',
  bizTipsH2: '{업종} 개업 전 점검표',
  marketH2: '{동} 상권 한눈에 — 어떤 가게가 많은지',
  css: `/* ───────── 디자인 토큰 ───────── */
:root{
  --ink:#1F1633;--ink-soft:#4A3F63;--muted:#7D7494;
  --brand:#6D3FE0;--brand-bright:#8B63F0;--brand-dark:#5326C2;
  --bg:#F8F5FF;--paper:#FFFFFF;--tint:#EDE5FF;--tint-line:#D6C7FF;--line:#E6DEF7;
  --shadow:0 18px 50px -28px rgba(31,22,51,.35);
  --kakao:#FEE500;--max:1140px;--r:12px;
  color-scheme:light;
}
*{box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth;scroll-padding-top:84px;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 "Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;word-break:keep-all;overflow-x:clip}
img{max-width:100%;display:block}
a{color:inherit}
h1,h2,h3{margin:0;letter-spacing:-.025em;line-height:1.2;text-wrap:balance}
p{margin:0}
ul{margin:0;padding:0;list-style:none}
button{font:inherit;cursor:pointer}
.wrap{max-width:var(--max);margin:0 auto;padding:0 20px}
section{padding:80px 0}
.sec-en{display:block;font-size:13px;font-weight:800;color:var(--brand);margin-bottom:10px}
.sec-title{font-size:clamp(26px,3.6vw,38px);font-weight:800}
.sec-desc{color:var(--ink-soft);margin-top:12px;font-size:17px}
.sec-head{margin-bottom:36px}
.sec-head.center{text-align:center}
.card{background:var(--paper);border:1px solid var(--line);border-radius:18px;box-shadow:var(--shadow)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:0 24px;border-radius:var(--r);font-weight:700;font-size:17px;text-decoration:none;border:0;white-space:nowrap}
.btn-main{background:var(--brand);color:#fff}
.btn-main:hover{background:var(--brand-dark)}
.btn-line{background:var(--paper);color:var(--ink);border:1.5px solid var(--tint-line)}
.btn-line:hover{border-color:var(--brand)}
.btn:focus-visible,a:focus-visible,button:focus-visible,input:focus-visible,textarea:focus-visible,select:focus-visible{outline:3px solid var(--brand-bright);outline-offset:2px}
.chip{display:inline-flex;align-items:center;min-height:38px;padding:0 14px;border-radius:999px;background:var(--paper);border:1px solid var(--line);font-size:15px;font-weight:600;color:var(--ink-soft)}
.ph{display:grid;place-items:center;background:repeating-linear-gradient(135deg,var(--tint) 0 12px,#F4EEFF 12px 24px);color:var(--muted);font-size:14px;font-weight:600;text-align:center;border-radius:14px;aspect-ratio:4/3}
.ph svg{width:42px;height:42px;margin:0 auto 6px;color:var(--brand)}
.num{font-variant-numeric:tabular-nums}

/* 1. 띠배너 */
.topbar{background:var(--ink);color:#fff;font-size:14px;font-weight:600;text-align:center;padding:9px 16px}
.topbar b{color:var(--brand-bright)}

/* 2. 헤더 */
.hd{position:sticky;top:0;z-index:40;background:rgba(248,245,255,.94);backdrop-filter:saturate(1.4) blur(10px);border-bottom:1px solid var(--line)}
.hd .wrap{display:flex;align-items:center;gap:20px;height:68px}
.logo{display:flex;align-items:center;gap:9px;font-weight:800;font-size:20px;text-decoration:none;margin-right:auto}
.logo i{width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,var(--brand-bright),var(--brand-dark));display:grid;place-items:center;color:#fff;font-style:normal;font-size:15px}
.menu{display:flex;gap:22px;font-size:15px;font-weight:600;color:var(--ink-soft)}
.menu a{text-decoration:none;padding:8px 0}
.menu a:hover{color:var(--brand)}
.hd .btn{min-height:44px;padding:0 18px;font-size:15px}

/* 3. 히어로 */
.hero{padding:64px 0 72px;background:radial-gradient(900px 420px at 85% 10%,var(--tint),transparent 70%)}
.hero .wrap{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:48px;align-items:center}
.badge{display:inline-flex;align-items:center;gap:8px;background:var(--paper);border:1px solid var(--tint-line);color:var(--brand-dark);font-weight:700;font-size:14px;padding:7px 14px;border-radius:999px}
.badge::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--brand)}
.hero h1{font-size:clamp(34px,5.2vw,52px);font-weight:800;margin:18px 0 18px}
.hero h1 em{font-style:normal;color:var(--brand)}
.hero .lead{font-size:18px;color:var(--ink-soft);max-width:32em}
.hero .cta{display:flex;flex-wrap:wrap;gap:10px;margin:28px 0 22px}
.checks{display:flex;flex-wrap:wrap;gap:8px 20px;font-weight:700;color:var(--ink-soft)}
.checks li{display:flex;align-items:center;gap:7px}
.checks li::before{content:"";width:20px;height:20px;border-radius:50%;background:var(--brand) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5.5 10.5l3 3 6-7' fill='none' stroke='%23fff' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/100% no-repeat}
.feed{padding:24px}
.feed-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.feed-head b{font-size:17px}
.live{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:var(--brand-dark)}
.live::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--brand);box-shadow:0 0 0 0 rgba(109,63,224,.5);animation:pulse 1.8s infinite}
@keyframes pulse{70%{box-shadow:0 0 0 9px rgba(109,63,224,0)}100%{box-shadow:0 0 0 0 rgba(109,63,224,0)}}
.feed ul{height:292px;overflow:hidden;position:relative}
.feed li{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line);transition:opacity .4s,transform .4s}
.feed li .ic{width:44px;height:44px;border-radius:12px;background:var(--tint);display:grid;place-items:center;color:var(--brand-dark)}
.feed li .ic svg{width:22px;height:22px}
.feed li b{display:block;font-size:15px}
.feed li span{font-size:14px;color:var(--muted)}
.feed li time{font-size:13px;color:var(--muted);white-space:nowrap}
.feed li.in{opacity:0;transform:translateY(-10px)}
.feed .note{font-size:12px;color:var(--muted);margin-top:10px}

/* 4. 신뢰 지표 */
.stats{padding:0 0 24px}
.stats ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));background:var(--paper);border:1px solid var(--line);border-radius:18px;box-shadow:var(--shadow)}
.stats li{padding:22px 16px;text-align:center;border-right:1px solid var(--line)}
.stats li:last-child{border-right:0}
.stats strong{display:block;font-size:clamp(26px,3vw,34px);font-weight:800;color:var(--brand);white-space:nowrap}
.stats span{font-size:14px;color:var(--ink-soft);font-weight:600}

/* 5. 서비스 안내 */
.two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px}
.box{padding:28px}
.box h3{font-size:20px;margin-bottom:16px}
.tbl{width:100%;border-collapse:collapse;font-size:15px}
.tbl th,.tbl td{text-align:left;padding:13px 10px;border-bottom:1px solid var(--line);vertical-align:top}
.tbl th{width:30%;color:var(--muted);font-weight:700;white-space:nowrap}
.tbl thead th{background:var(--tint);color:var(--ink);width:auto}
.tbl td b{color:var(--brand-dark)}
.logos{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}
.logos .chip{min-height:34px;font-size:14px;background:var(--bg)}

/* 6. 마퀴 */
.mq-sec{padding:56px 0;background:var(--ink);color:#fff;overflow:hidden}
.mq-sec .sec-en{color:var(--brand-bright)}
.mq{display:flex;gap:12px;width:max-content;animation:mq 38s linear infinite;margin-top:26px}
.mq:hover{animation-play-state:paused}
.mq span{display:inline-flex;align-items:center;gap:10px;padding:14px 22px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);font-weight:700;font-size:17px;white-space:nowrap}
.mq span::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--brand-bright)}
@keyframes mq{to{transform:translateX(-50%)}}

/* 7. 지역별 */
.region{background:var(--paper)}
.search{display:flex;gap:8px;max-width:560px}
.search input{flex:1;min-height:52px;padding:0 16px;border:1.5px solid var(--tint-line);border-radius:var(--r);font:inherit;font-size:16px;background:var(--bg)}
.tabs{display:flex;flex-wrap:wrap;gap:8px;margin:22px 0 18px}
.tabs button{min-height:42px;padding:0 16px;border-radius:999px;border:1.5px solid var(--line);background:var(--paper);font-weight:700;color:var(--ink-soft)}
.tabs button[aria-selected=true]{background:var(--brand);border-color:var(--brand);color:#fff}
.sido{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}
.sido button{min-height:48px;border-radius:var(--r);border:1px solid var(--line);background:var(--bg);font-weight:700}
.sido button[aria-pressed=true]{border-color:var(--brand);background:var(--tint);color:var(--brand-dark)}
.sgg{margin-top:20px;padding:22px;border-radius:16px;background:var(--bg);border:1px dashed var(--tint-line)}
.sgg h3{font-size:18px;margin-bottom:14px}
.sgg .list{display:flex;flex-wrap:wrap;gap:8px}
.sgg a{display:inline-flex;align-items:center;min-height:40px;padding:0 14px;border-radius:10px;background:var(--paper);border:1px solid var(--line);text-decoration:none;font-size:15px;font-weight:600}
.sgg a:hover{border-color:var(--brand);color:var(--brand-dark)}
.sgg .empty{color:var(--muted)}

/* 8. 왜 우리인가 */
.points{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}
.point{padding:28px 24px}
.point .ic{width:52px;height:52px;border-radius:14px;background:var(--tint);color:var(--brand-dark);display:grid;place-items:center;margin-bottom:18px}
.point .ic svg{width:26px;height:26px}
.point small{font-weight:800;color:var(--brand);font-size:13px}
.point h3{font-size:20px;margin:6px 0 10px}
.point p{color:var(--ink-soft);font-size:15px}

/* 9. 갤러리 */
.gal{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.gal figure{margin:0}
.gal figcaption{margin-top:10px;font-weight:700;font-size:15px}
.gal figcaption span{display:block;color:var(--muted);font-weight:500;font-size:13px}

/* 10. 업종별 */
.inds{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.ind{padding:26px 22px}
.ind h3{font-size:19px;margin-bottom:6px}
.ind .rec{font-size:14px;color:var(--brand-dark);font-weight:700;margin-bottom:14px}
.ind li{position:relative;padding-left:18px;font-size:15px;color:var(--ink-soft);margin-top:8px}
.ind li::before{content:"";position:absolute;left:0;top:.65em;width:7px;height:7px;border-radius:2px;background:var(--brand)}

/* 11. 상담 폼 */
.consult{background:linear-gradient(180deg,var(--tint),var(--bg))}
.consult .wrap{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:40px;align-items:start}
.steps3{display:grid;gap:14px;margin-top:28px}
.steps3 li{display:grid;grid-template-columns:52px minmax(0,1fr);gap:14px;align-items:center;background:var(--paper);border:1px solid var(--line);border-radius:16px;padding:16px}
.steps3 b{width:52px;height:52px;border-radius:14px;background:var(--brand);color:#fff;display:grid;place-items:center;font-size:18px}
.steps3 strong{display:block;font-size:17px}
.steps3 span{font-size:14px;color:var(--muted)}
.call-big{margin-top:24px;font-size:15px;color:var(--ink-soft)}
.call-big a{display:block;font-size:32px;font-weight:800;color:var(--ink);text-decoration:none;margin-top:4px}
form.card{padding:30px}
.f{display:grid;gap:8px;margin-bottom:18px}
.f>label,.f>.lb{font-size:15px;font-weight:700}
.f>label i,.f>.lb i{color:var(--brand);font-style:normal}
.f input[type=text],.f input[type=tel],.f textarea{width:100%;min-height:50px;padding:12px 14px;border:1.5px solid var(--line);border-radius:var(--r);font:inherit;font-size:16px;background:var(--bg);color:var(--ink)}
.f textarea{min-height:100px;resize:vertical}
.f input:focus,.f textarea:focus{border-color:var(--brand-bright);background:#fff}
.row2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}
.addr{display:flex;gap:8px}
.addr .btn{min-height:50px;padding:0 16px;font-size:15px}
.pick{display:flex;flex-wrap:wrap;gap:8px}
.pick label{position:relative;display:inline-flex;align-items:center;min-height:42px;padding:0 16px;border-radius:999px;border:1.5px solid var(--line);background:var(--bg);font-weight:600;font-size:15px;cursor:pointer}
.pick input{position:absolute;inset:0;opacity:0;margin:0;cursor:pointer}
.pick label:has(input:checked){background:var(--brand);border-color:var(--brand);color:#fff}
.pick label:has(input:focus-visible){outline:3px solid var(--brand-bright);outline-offset:2px}
.agree{display:flex;gap:10px;align-items:flex-start;font-size:14px;color:var(--ink-soft);margin:4px 0 18px}
.agree input{width:20px;height:20px;margin-top:2px;accent-color:var(--brand);flex:none}
.agree details{display:inline}
.agree summary{display:inline;color:var(--brand-dark);cursor:pointer;text-decoration:underline}
.agree .pol{font-size:13px;color:var(--muted);margin-top:6px}
.err{color:#C62828;font-size:14px;min-height:20px;margin-bottom:8px}
form .btn-main{width:100%;min-height:58px;font-size:18px}
.form-foot{text-align:center;font-size:14px;color:var(--muted);margin-top:14px;font-weight:600}
.done{display:none;padding:34px 30px;text-align:center}
.done.on{display:block}
.done h3{font-size:24px;margin:10px 0}
.done pre{text-align:left;white-space:pre-wrap;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:14px;font:14px/1.6 inherit;margin:16px 0}
.done .acts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}

/* 12. 요금표 */
.price .tbl{background:var(--paper)}
.price .tbl td:nth-child(2),.price .tbl td:nth-child(3),.price .tbl th:nth-child(2),.price .tbl th:nth-child(3){text-align:right;white-space:nowrap}
.price .tbl td:first-child{font-weight:700}
.price .tbl td strong{font-size:18px;color:var(--brand-dark)}
.price-wrap{overflow-x:auto;border-radius:18px;border:1px solid var(--line);box-shadow:var(--shadow)}
.price-note{display:flex;flex-wrap:wrap;gap:8px 24px;justify-content:space-between;margin-top:16px;font-size:14px;color:var(--muted)}
.price-note b{color:var(--ink)}

/* 13. 절차 */
.flow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;counter-reset:s}
.flow li{padding:26px 22px;position:relative}
.flow small{font-weight:800;color:var(--brand);font-size:13px}
.flow h3{font-size:20px;margin:6px 0 8px}
.flow p{font-size:15px;color:var(--ink-soft)}

/* 14. FAQ */
.faq{max-width:860px;margin:0 auto}
.faq details{background:var(--paper);border:1px solid var(--line);border-radius:14px;margin-bottom:10px}
.faq summary{list-style:none;display:flex;justify-content:space-between;gap:14px;align-items:center;padding:20px 22px;font-weight:700;font-size:17px;cursor:pointer}
.faq summary::-webkit-details-marker{display:none}
.faq summary::before{content:"Q";color:var(--brand);font-weight:800;margin-right:2px}
.faq summary span{flex:1}
.faq summary::after{content:"";width:12px;height:12px;border-right:2.5px solid var(--muted);border-bottom:2.5px solid var(--muted);transform:rotate(45deg);transition:transform .2s;flex:none}
.faq details[open] summary::after{transform:rotate(-135deg)}
.faq details p{padding:0 22px 20px 44px;color:var(--ink-soft)}

/* 15·16. 태그 */
.tags{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.tags .box{padding:22px}
.tags h3{font-size:17px;margin-bottom:12px}
.tagwrap{display:flex;flex-wrap:wrap;gap:8px}
.tagwrap .chip{min-height:34px;font-size:14px;background:var(--bg)}
.types{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.types .chip{min-height:44px;font-size:15px;border-color:var(--tint-line)}

/* 17. 인기 서비스 */
.pops{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.pop{padding:18px;display:grid;gap:14px;text-decoration:none;transition:transform .2s}
.pop:hover{transform:translateY(-3px)}
.pop h3{font-size:19px}
.pop p{color:var(--ink-soft);font-size:15px}
.pop .more{font-weight:700;color:var(--brand-dark);font-size:15px}

/* 18. 지역 SEO */
.seo{background:var(--paper)}
.seo .intro{color:var(--ink-soft);max-width:860px}
.seo details{border:1px solid var(--line);border-radius:12px;margin-top:10px;background:var(--bg)}
.seo summary{padding:14px 18px;font-weight:700;cursor:pointer}
.seo .in{padding:0 18px 16px;display:grid;gap:12px}
.seo .in h4{margin:6px 0 6px;font-size:15px}
.seo .in .links{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:14px}
.seo .in a{color:var(--ink-soft)}
.seo .in a:hover{color:var(--brand-dark)}

/* 19. 최종 CTA */
.final{padding:0 0 80px}
.final .card{background:linear-gradient(120deg,var(--brand-dark),var(--brand) 55%,var(--brand-bright));border:0;color:#fff;padding:48px 40px;display:flex;flex-wrap:wrap;gap:24px;align-items:center;justify-content:space-between}
.final h2{font-size:clamp(26px,3.4vw,36px);font-weight:800}
.final p{opacity:.92;margin-top:8px}
.final .acts{display:flex;flex-wrap:wrap;gap:10px}
.final .btn-w{background:#fff;color:var(--brand-dark)}
.final .btn-o{background:transparent;color:#fff;border:1.5px solid rgba(255,255,255,.7)}

/* 20. 푸터 */
footer{background:var(--ink);color:#D2CAE6;font-size:14px;padding:48px 0 110px}
footer .wrap{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:32px}
footer b{color:#fff;font-size:18px}
footer p{margin-top:10px;line-height:1.7}
footer .nospam{display:inline-block;margin-top:12px;padding:6px 12px;border-radius:8px;background:rgba(255,255,255,.08);font-weight:700;color:#fff}
footer nav{display:flex;flex-wrap:wrap;gap:10px 18px;align-content:start}
footer nav a{text-decoration:none}
footer nav a:hover{color:#fff}
footer .copy{grid-column:1/-1;border-top:1px solid rgba(255,255,255,.12);padding-top:18px;color:#A79DC0}

/* 플로팅 */
.kakao{position:fixed;right:20px;bottom:24px;z-index:50;display:grid;justify-items:end;gap:8px}
.kakao .st{background:var(--paper);border:1px solid var(--line);box-shadow:var(--shadow);border-radius:999px;padding:6px 12px;font-size:13px;font-weight:700;display:flex;align-items:center;gap:6px}
.kakao .st::before{content:"";width:8px;height:8px;border-radius:50%;background:#2EAD4B}
.kakao .st.off::before{background:var(--muted)}
.kakao a{width:62px;height:62px;border-radius:50%;background:var(--kakao);display:grid;place-items:center;box-shadow:0 10px 26px -8px rgba(0,0,0,.35)}
.kakao svg{width:32px;height:32px}
.mbar{display:none}

/* 반응형 */
@media(max-width:1024px){.menu{display:none}.points,.flow{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:860px){
  .hero .wrap,.two,.consult .wrap,footer .wrap{grid-template-columns:minmax(0,1fr)}
  .pops,.gal{grid-template-columns:repeat(2,minmax(0,1fr))}
  .stats li{border-right:0;border-bottom:1px solid var(--line)}
}
@media(max-width:600px){
  section{padding:60px 0}
  .hd .btn{display:none}
  .hero{padding:40px 0 56px}
  .hero .cta .btn{flex:1 1 100%}
  .points,.inds,.flow,.tags,.row2{grid-template-columns:minmax(0,1fr)}
  .pops,.gal{grid-template-columns:minmax(0,1fr)}
  .stats ul{grid-template-columns:repeat(2,minmax(0,1fr))}
  .stats li:nth-child(odd){border-right:1px solid var(--line)}
  .feed ul{height:270px}
  form.card,.box{padding:22px 18px}
  .final .card{padding:34px 22px}
  .kakao{bottom:86px;right:14px}
  .kakao .st{display:none}
  .topbar{font-size:12.5px;padding:8px 10px}
  .kakao a{width:56px;height:56px}
  .mbar{display:grid;grid-template-columns:1fr 1.4fr;gap:8px;position:fixed;left:0;right:0;bottom:0;z-index:60;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:rgba(255,255,255,.97);border-top:1px solid var(--line);box-shadow:0 -10px 30px -18px rgba(31,22,51,.4)}
  .mbar .btn{min-height:50px;font-size:16px}
}
@media(prefers-reduced-motion:reduce){.mq,.live::before{animation:none}.feed li{transition:none}html{scroll-behavior:auto}}

/* 하위 페이지(지역·업종·가이드) */
.pk-hero{padding:44px 0 36px;background:radial-gradient(900px 380px at 85% 0%,var(--tint),transparent 70%)}
.pk-crumb{display:flex;flex-wrap:wrap;gap:6px;font-size:14px;color:var(--muted);margin-bottom:16px}
.pk-crumb a{text-decoration:none;color:var(--ink-soft)}
.pk-crumb a:hover{color:var(--brand-dark)}
.pk-crumb a::after{content:"›";margin-left:6px;color:var(--tint-line)}
.pk-crumb span{color:var(--brand-dark);font-weight:700}
.pk-hero h1{font-size:clamp(28px,4.4vw,44px);font-weight:800;max-width:22em}
.pk-hook{margin-top:14px;font-size:17px;color:var(--ink-soft);max-width:44em}
.pk-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}
.pk-chips li{display:flex;align-items:center;gap:7px;background:var(--paper);border:1px solid var(--tint-line);border-radius:999px;padding:6px 14px;font-size:14px;font-weight:700;color:var(--ink-soft)}
.pk-chips li::before{content:"";width:16px;height:16px;border-radius:50%;background:var(--brand) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5.5 10.5l3 3 6-7' fill='none' stroke='%23fff' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/100% no-repeat}
.pk-act{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}
.pk-seg{display:flex;flex-wrap:wrap;gap:8px;margin-top:22px}
.pk-seg a{display:inline-flex;align-items:center;min-height:42px;padding:0 16px;border-radius:999px;border:1.5px solid var(--line);background:var(--paper);font-weight:700;font-size:15px;color:var(--ink-soft);text-decoration:none}
.pk-seg a.on{background:var(--brand);border-color:var(--brand);color:#fff}
.pk-main{padding:12px 0 72px}
.pk-main .wrap>*{max-width:880px}
.pk-s{margin-top:18px;background:var(--paper);border:1px solid var(--line);border-radius:18px;box-shadow:var(--shadow);padding:30px 30px 26px}
.pk-s h2{font-size:clamp(21px,2.6vw,26px);font-weight:800;margin-bottom:14px;display:flex;gap:10px;align-items:baseline}
.pk-s h2::before{content:"";flex:none;width:6px;height:22px;border-radius:3px;background:var(--brand);transform:translateY(3px)}
.pk-s p{color:var(--ink-soft);margin-bottom:10px}
.pk-cl{display:grid;gap:10px;margin-top:14px}
.pk-cl li{background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:14px 16px 14px 48px;position:relative}
.pk-cl li::before{content:"";position:absolute;left:16px;top:17px;width:20px;height:20px;border-radius:6px;background:var(--brand) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5.5 10.5l3 3 6-7' fill='none' stroke='%23fff' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/100% no-repeat}
.pk-cl b{display:block;font-weight:700}
.pk-cl span{display:block;color:var(--muted);font-size:15px;margin-top:2px}
.pk-cl a{text-decoration:none;display:block}
.pk-cl a:hover b{color:var(--brand-dark)}
.pk-tl{counter-reset:st;display:grid;gap:12px;margin-top:14px}
.pk-tl li{counter-increment:st;display:grid;grid-template-columns:44px minmax(0,1fr);gap:14px;align-items:start}
.pk-tl li::before{content:counter(st,decimal-leading-zero);width:44px;height:44px;border-radius:12px;background:var(--tint);color:var(--brand-dark);display:grid;place-items:center;font-weight:800;font-size:15px}
.pk-tl b{display:block;margin-top:2px}
.pk-tl span{display:block;color:var(--muted);font-size:15px}
.pk-dl{margin-top:14px;display:grid;grid-template-columns:minmax(0,10em) minmax(0,1fr);border-top:1px solid var(--line)}
.pk-dl dt{font-weight:700;padding:12px 10px 12px 0;border-bottom:1px solid var(--line)}
.pk-dl dd{margin:0;color:var(--ink-soft);font-size:15px;padding:12px 0;border-bottom:1px solid var(--line)}
.pk-faq details{border:1px solid var(--line);border-radius:12px;background:var(--bg);margin-top:10px}
.pk-faq summary{list-style:none;display:flex;justify-content:space-between;gap:12px;align-items:center;padding:16px 18px;font-weight:700;cursor:pointer}
.pk-faq summary::-webkit-details-marker{display:none}
.pk-faq summary::after{content:"";width:10px;height:10px;border-right:2.5px solid var(--muted);border-bottom:2.5px solid var(--muted);transform:rotate(45deg);transition:transform .2s;flex:none}
.pk-faq details[open] summary::after{transform:rotate(-135deg)}
.pk-faq details p{padding:0 18px 16px;margin:0}
.pk-num{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin:14px 0}
.pk-num div{background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:14px 16px}
.pk-num b{display:block;font-size:24px;font-weight:800;color:var(--brand);white-space:nowrap}
.pk-num span{font-size:13px;color:var(--muted)}
.pk-bar{margin:6px 0 14px}
.pk-bar div{font-size:14px;margin:10px 0}
.pk-bar div span{display:flex;justify-content:space-between;gap:10px}
.pk-bar em{font-style:normal}
.pk-bar div i{display:block;height:8px;background:var(--tint);border-radius:4px;margin-top:4px;overflow:hidden}
.pk-bar div i u{display:block;height:100%;background:linear-gradient(90deg,var(--brand),var(--brand-bright));border-radius:4px}
.pk-src{font-size:13px;color:var(--muted);margin-top:18px}
.pk-links{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.pk-links a{display:inline-flex;align-items:center;min-height:38px;padding:0 13px;border-radius:10px;background:var(--bg);border:1px solid var(--line);text-decoration:none;font-size:14px;font-weight:600;color:var(--ink-soft)}
.pk-links a:hover{border-color:var(--brand);color:var(--brand-dark)}
.pk-more{display:inline-block;margin-top:14px;font-weight:700;color:var(--brand-dark);text-decoration:none}
.pk-cta{background:linear-gradient(120deg,var(--brand-dark),var(--brand) 55%,var(--brand-bright));border:0;color:#fff}
.pk-cta h2,.pk-cta p{color:#fff}
.pk-cta h2::before{background:#fff}
.pk-cta .btn-main{background:#fff;color:var(--brand-dark)}
.pk-cta .btn-line{background:transparent;color:#fff;border-color:rgba(255,255,255,.7)}
.pop-img{width:100%;aspect-ratio:4/3;object-fit:contain;background:#fff;border-radius:14px;border:1px solid var(--line);padding:10px}
.mq-list{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media(max-width:600px){.pk-s{padding:22px 18px 20px;border-radius:16px}.pk-dl{grid-template-columns:minmax(0,1fr)}.pk-dl dt{border-bottom:0;padding-bottom:2px}.pk-hero{padding:30px 0 26px}.pk-act .btn{flex:1 1 100%}}
`,
  sprite: "<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n  <symbol id=\"i-card\" viewBox=\"0 0 24 24\"><rect x=\"5\" y=\"2.5\" width=\"14\" height=\"19\" rx=\"2.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"8\" y=\"5.5\" width=\"8\" height=\"4\" rx=\"1\" fill=\"currentColor\"/><path d=\"M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\"/></symbol>\n  <symbol id=\"i-pos\" viewBox=\"0 0 24 24\"><rect x=\"2.5\" y=\"3.5\" width=\"19\" height=\"12.5\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"M12 16v3.5M7.5 20.5h9\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></symbol>\n  <symbol id=\"i-kiosk\" viewBox=\"0 0 24 24\"><rect x=\"6\" y=\"1.5\" width=\"12\" height=\"21\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"8.5\" y=\"4\" width=\"7\" height=\"9\" rx=\"1\" fill=\"currentColor\"/><path d=\"M9 17h6\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></symbol>\n  <symbol id=\"i-table\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"M7 20h10M12 16v4M7 8h6M7 11.5h4\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></symbol>\n  <symbol id=\"i-vend\" viewBox=\"0 0 24 24\"><rect x=\"4\" y=\"1.5\" width=\"16\" height=\"21\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"M7 5h7v10H7zM17 6v3M7 18.5h7\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></symbol>\n  <symbol id=\"i-bolt\" viewBox=\"0 0 24 24\"><path d=\"M13 2 4 14h7l-1 8 9-12h-7z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/></symbol>\n  <symbol id=\"i-won\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"m7 8 2 8 3-6 3 6 2-8M6.5 11.5h11\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></symbol>\n  <symbol id=\"i-pct\" viewBox=\"0 0 24 24\"><path d=\"M19 5 5 19\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"7\" cy=\"7\" r=\"2.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><circle cx=\"17\" cy=\"17\" r=\"2.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></symbol>\n  <symbol id=\"i-tool\" viewBox=\"0 0 24 24\"><path d=\"M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5a4 4 0 0 0-2-2Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><path d=\"M4 4l4 4\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></symbol>\n  <symbol id=\"i-cam\" viewBox=\"0 0 24 24\"><path d=\"M3 8a2 2 0 0 1 2-2h2.5L9 4h6l1.5 2H19a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><circle cx=\"12\" cy=\"13\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></symbol>\n</svg>",
  /* 모든 페이지 공통 상단 */
  header() {
    return `<div class="topbar">지금 상담하면 <b>설치비 0원</b> + 빠른 설치 · 모든 카드사 일괄 가맹</div>`
      + `<header class="hd"><div class="wrap"><a class="logo" href="/"><i>${esc(SITE.mark)}</i><span>${esc(SITE.brand)}</span></a>`
      + `<nav class="menu" aria-label="주 메뉴"><a href="/#products">제품</a><a href="/#industry">업종</a><a href="/#region">지역별</a><a href="/#gallery">설치사례</a><a href="/#pricing">요금 안내</a><a href="/guide/">가이드</a><a href="/#consult">상담 신청</a></nav>`
      + `<a class="btn btn-main" href="tel:${SITE.tel}" data-tk="tel">전화 상담</a></div></header>`;
  },
  /* 모든 페이지 공통 하단 + 플로팅 */
  footer() {
    const k = SITE.kakao ? `<a href="${SITE.kakao}" target="_blank" rel="noopener" data-tk="contact" aria-label="카카오톡 상담">` : `<a href="/#consult" aria-label="상담 신청">`;
    return `<footer><div class="wrap"><div><b>${esc(SITE.brand)}</b><p>전국 소상공인 카드단말기·포스기·키오스크·테이블오더 설치. 설치비 0원, 모든 카드사 일괄 가맹, 24시간 A/S 접수.</p>`
      + `<p>전화 <a href="tel:${SITE.tel}" data-tk="tel">${SITE.telView}</a><br>평일·주말 09:00~21:00 · A/S 24시간 접수</p><span class="nospam">광고·스팸 전화 사절</span></div>`
      + `<nav aria-label="하단 메뉴">${ACTIVE.map(p => `<a href="/${p.key}/">${esc(p.ko)}</a>`).join('')}<a href="/${SITE.mainProduct}/biz/">업종별 안내</a><a href="/guide/">가이드</a><a href="/list">전체 목록</a><a href="/#pricing">요금 안내</a><a href="/#faq">자주 묻는 질문</a><a href="/#consult">상담 신청</a></nav>`
      + `<p class="copy">© ${BUILD_DATE.slice(0, 4)} ${esc(SITE.brand)}. All rights reserved.</p></div></footer>`
      + `<div class="kakao"><span class="st" id="openState">지금 상담 가능</span>${k}<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 5C9.4 5 4 9.2 4 14.4c0 3.4 2.3 6.3 5.7 8L8.5 27l5.1-3.4c.8.1 1.6.2 2.4.2 6.6 0 12-4.2 12-9.4S22.6 5 16 5Z" fill="#3A1D1D"/></svg></a></div>`
      + `<div class="mbar"><a class="btn btn-line" href="tel:${SITE.tel}" data-tk="tel">전화 상담</a><a class="btn btn-main" href="/#consult">무료 상담 신청</a></div>`
      + `<script>(function(){var d=new Date(),k=new Date(d.getTime()+(d.getTimezoneOffset()+540)*60000).getHours(),s=document.getElementById("openState");if(s&&!(k>=9&&k<21)){s.textContent="A/S 24시간 접수 중";s.className="st off"}})()</script>`;
  },
  layout(o) {
    const tabs = o.nav.length > 1 ? `<div class="wrap"><nav class="pk-seg" aria-label="카드단말기 형태">${o.nav.map(n => `<a href="${n.href}"${n.on ? ' class="on"' : ''}>${esc(n.name)}</a>`).join('')}</nav></div>` : '';
    return T.header() + o.top + (o.top.includes('pk-seg') ? '' : tabs) + `<main class="pk-main"><div class="wrap">${o.body}</div></main>` + T.footer();
  },
  crumb: items => `<nav class="pk-crumb" aria-label="현재 위치">${items.map(i => i.last ? `<span>${i.name}</span>` : `<a href="${i.href}">${i.name}</a>`).join('')}</nav>`,
  hero: o => `<header class="pk-hero"><div class="wrap">${o.crumb}<h1>${o.h1}</h1><p class="pk-hook">${o.hook}</p><ul class="pk-chips">${o.price.map(x => `<li>${x}</li>`).join('')}</ul>${T.buttons()}</div></header>`,
  buttons: () => `<div class="pk-act"><a class="btn btn-main" href="/#consult">무료 상담 신청</a><a class="btn btn-line" href="tel:${SITE.tel}" data-tk="tel">전화 ${SITE.telView}</a></div>`,
  tabs: items => `<div class="wrap"><nav class="pk-seg" aria-label="카드단말기 형태">${items.map(i => `<a href="${i.href}"${i.on ? ' class="on"' : ''}>${i.name}</a>`).join('')}</nav></div>`,
  sec: (h2, inner, kind) => `<section class="pk-s${kind === 'cta' ? ' pk-cta' : kind === 'faq' ? ' pk-faq' : ''}"><h2>${h2}</h2>${inner}</section>`,
  p: h => `<p>${h}</p>`,
  links: arr => `<p class="pk-links">${arr.map(l => `<a href="${l.href}">${l.name}</a>`).join('')}</p>`,
  more: (href, label) => `<a class="pk-more" href="${href}">${label} →</a>`,
  cards: items => `<ul class="pk-cl">${items.map(x => `<li>${x.href ? `<a href="${x.href}">` : ''}<b>${x.t}</b><span>${x.d}</span>${x.href ? '</a>' : ''}</li>`).join('')}</ul>`,
  steps: rows => `<ol class="pk-tl">${rows.map(r => `<li><div><b>${r.t}</b><span>${r.d}</span></div></li>`).join('')}</ol>`,
  table: rows => `<dl class="pk-dl">${rows.map(r => `<dt>${r.t}</dt><dd>${r.d}</dd>`).join('')}</dl>`,
  faq: (h2, qa) => T.sec(h2, qa.map((x, i) => `<details${i === 0 ? ' open' : ''}><summary>${x.q}</summary><p>${x.a}</p></details>`).join(''), 'faq'),
  stats: arr => `<div class="pk-num">${arr.map(s => `<div><b>${s.v}</b><span>${s.l}</span></div>`).join('')}</div>`,
  bars: arr => `<div class="pk-bar">${arr.map(b => `<div><span><em>${b.l}</em><em>${b.v}</em></span><i><u style="width:${b.w}%"></u></i></div>`).join('')}</div>`,
  market: (stats, bars, text) => stats + bars + text,
  src: t => `<p class="pk-src">${t}</p>`,
};

