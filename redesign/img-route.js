/* 라우터 handle() 안, '/og.png' 처리 바로 앞에 넣는다 — 장비 사진 /img/<이름>.webp */
  const __im = path.match(/^\/img\/([a-z-]+)\.webp$/);
  if (__im && IMG[__im[1]]) {
    const bin = atob(IMG[__im[1]]); const buf = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
    return new Response(buf, { headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public,max-age=2592000' } });
  }
