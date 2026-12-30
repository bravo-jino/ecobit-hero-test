// 이야기 섹션: 시계 → 버스 → 굴착 현장까지는 스스로 재생되고, 굴착 현장은 스크롤을 따라 줄어들다가 임계점을 넘으면 카드 세 장까지 스스로 펼쳐집니다.
// ECOBIT 섹션: 빈 노지에 폴형이 서고 → 스크롤을 더 하면 폴형을 중심으로 노지가 도심으로 바뀌고 → 더 하면 도심의 숲까지, 한 화면에서 스스로 이어집니다.
(() => {
  const $ = s => document.querySelector(s), story = $('.story'), ui = $('.ui');
  const tale = $('.tale .stage'), brand = $('.brand .stage'), filmA = $('.tale .film'), filmB = $('.brand .film'), gA = filmA.getContext('2d'), gB = filmB.getContext('2d');
  const copies = [...document.querySelectorAll('.copy')], cards = [...document.querySelectorAll('.card')], slot = $('.first .pic');
  const NAMES = ['기다림', '도착', '문제', '설치', 'ECOBIT', '도심의 숲'];
  const COUNT = {watch: 24, street: 110, city: 150, dig: 80, rural: 96, wire: 96, land: 1, plant: 60, morph: 72}, HALT = 37;
  // 제자리에서 계속 반복되는 움직임: 한 바퀴의 길이(초). 굴착기는 움직이는 부분만 따로 그림으로 받아 굴착 현장 위에 덧그립니다
  const LOOP = {dig: 5.6, rural: 4.8, wire: 4.8}, DIG = window.ECOBIT_DIG || {};
  // 스크롤 위치는 모두 화면 높이의 배수입니다
  const POS = [0, .95, 1.9], REACH = .3;                 // 시계, 버스 도착, 굴착 현장
  const CARD = [1.9, 2.2], HAND = .17;                   // 이 구간은 스크롤한 만큼만(HAND까지) 줄어들고, 끝(임계점)을 넘으면 세 장까지 스스로 펼쳐집니다
  const OPEN = 2.3, CLOSE = 1.3, LOOK = .6;              // 펼쳐지는 시간, 되돌아가는 시간, 급하게 넘겨도 굴착 현장을 보여 주는 시간(초)
  const FIELD = 4.2, UP = [-.3, .4, 1.0], DOWN = [-.9, .15, .7];   // ECOBIT 섹션이 시작하는 곳, 거기서부터 설치·도심·숲이 시작되는 거리와 되돌아가는 거리(style.css의 섹션 높이와 짝)
  const MARK = [0, .95, 2.75, FIELD, FIELD + .65, FIELD + 1.35], REST = .9;   // 아래 점을 눌렀을 때 가는 곳, 급하게 넘겨도 다 선 폴형과 제품 문구를 보여 주는 시간(초)
  const HOLD = [0, .95, 1.9, 2.75, FIELD, FIELD + .65, FIELD + 1.35], PAUSE = .6;   // 손가락으로 넘길 때 한 번에 한 곳씩 멈추는 자리, 장면이 끝나고 다음으로 가기 전 쉬는 시간(초)
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ramp = (v, a, b) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let bar = 0, g = gA, W = 0, H = 0, dpr = 1, kind = '', still = calm.matches, y = 0, P = 0, spot = 0, last = 0, slotRect = null, dirtyA = true, dirtyB = true, run = 0;
  let slow = 1 / 60, light = false, seen = -1;           // 최근 갱신 간격, 버거운 기기에서는 그림을 한 장 걸러 쓰기, 마지막으로 그린 숲 그림

  // ── 정해진 시간표(초)를 따라 스스로 재생되는 부분 ──
  function player(stops) {
    return {stops, T: 0, at: 0, tween: null, speed: 0, waited: 0,
      go(s, quick) {
        this.at = s; const a = this.T, b = stops[s], way = Math.abs(b - a); if (way < .001) { this.tween = null; this.speed = 0; return; }
        if (still) { this.T = b; this.tween = null; this.speed = 0; return; }
        const hops = quick || stops.some(v => v > Math.min(a, b) + .01 && v < Math.max(a, b) - .01), time = hops ? clamp(way * .5, 1, 4) : b < a ? clamp(way * .6, .5, 3.2) : Math.max(.5, way * (this.speed > 0 ? .9 : 1));
        run++; this.tween = {a, b, v: clamp(this.speed * time, -way * 3, way * 3), time, at: 0};
      },
      snap(s) { this.at = s; this.T = stops[s]; this.tween = null; this.speed = 0; },
      step(dt, need) {
        const w = this.tween; if (!w) return false;
        const u = clamp((w.at + dt) / w.time), u2 = u * u, u3 = u2 * u, n = clamp(w.a + w.v * (u3 - 2 * u2 + u) + (w.b - w.a) * (3 * u2 - 2 * u3), Math.min(w.a, w.b), Math.max(w.a, w.b)), ready = need(n, !w.at);
        if (!ready && this.waited < 2.5) { this.waited += dt; return true; }
        w.at += dt; this.speed = dt ? (n - this.T) / dt : this.speed; this.T = n; if (ready) this.waited = 0;
        if (u >= 1) { this.T = w.b; this.tween = null; this.speed = 0; }
        return true;
      }};
  }
  const A = player([0, 3.0, 7.4]), B = player([0, 5.4, 9.4, 16]);     // B: 빈 노지, 폴형이 다 섬, 도심이 됨, 숲이 됨
  const SET = [2.2, 5];                                  // 폴형이 내려오기 시작하는 때와 다 서는 때(초)

  // ── 프레임 ──
  const store = {}, wait = {}, busy = {}, reels = {}, center = {}, isLoop = n => n in LOOP, plain = location.protocol === 'file:' || !window.createImageBitmap || !window.fetch;
  // 내려받기와 그림 풀기는 별도 작업 공간에서 해서 재생을 방해하지 않습니다. 곧 나올 몇 장만 풀어 두고, 지나간 그림은 지웁니다
  let hands = [], turn = 0, ticket = 0; const orders = new Map();
  if (!plain) try {
    const code = URL.createObjectURL(new Blob(['onmessage=async e=>{const{id,b,u}=e.data;let m;try{if(u){const r=await fetch(u);m=r.ok?await r.blob():null;postMessage({id,m})}else{m=await createImageBitmap(b);postMessage({id,m},[m])}}catch(x){postMessage({id})}}'], {type: 'text/javascript'}));
    hands = [0, 1].map(() => { const w = new Worker(code); w.onmessage = e => { const f = orders.get(e.data.id); orders.delete(e.data.id); f && f(e.data.m); }; w.onerror = () => { hands = []; for (const f of orders.values()) f(); orders.clear(); }; return w; });
  } catch (e) { hands = []; }
  const byTag = b => new Promise((ok, no) => { const im = new Image(), u = URL.createObjectURL(b); im.onload = () => { URL.revokeObjectURL(u); ok(im); }; im.onerror = no; im.src = u; });
  const fetched = url => hands.length ? new Promise((ok, no) => { orders.set(++ticket, m => m ? ok(m) : no()); hands[turn++ % hands.length].postMessage({id: ticket, u: new URL(url, document.baseURI).href}); }) : fetch(url).then(r => { if (!r.ok) throw 0; return r.blob(); });
  const develop = b => (hands.length ? new Promise(ok => { orders.set(++ticket, ok); hands[turn++ % hands.length].postMessage({id: ticket, b}); }) : createImageBitmap(b).catch(() => null)).then(m => m || byTag(b));
  const apart = (n, a, b) => { const d = Math.abs(a - b); return isLoop(n) ? Math.min(d, COUNT[n] - d) : d; };
  function trim(n, r, keep) { while (r.map.size > keep) { let far = -1, w = -1; for (const j of r.map.keys()) { const v = apart(n, j, center[n] ?? j); if (v > w) { w = v; far = j; } } r.map.get(far).close?.(); r.map.delete(far); } }
  const used = {}; setInterval(() => { for (const [n, r] of Object.entries(reels[kind] || {})) if (performance.now() - (used[n] || 0) > 1500) trim(n, r, 1); }, 1000);     // 쓰지 않는 장면은 지금 그림 한 장만 남깁니다
  function ask(n, i) {                                   // i번 그림을 풀어 둡니다. 지금 위치에서 먼 그림은 지워 메모리를 아낍니다
    const k = kind, r = (reels[k] ||= {})[n] ||= {map: new Map(), busy: new Set()}, b = store[k][n][i]; if (!b || b.width || r.map.has(i) || r.busy.has(i)) return;
    r.busy.add(i); develop(b).then(m => {
      r.busy.delete(i); if (k !== kind) { m.close?.(); return; } r.map.set(i, m);
      trim(n, r, isLoop(n) ? 8 : 14);
      if (apart(n, i, center[n] ?? i) < 3) { if (n === 'watch' || n === 'street' || n === 'dig') dirtyA = true; else if (!isLoop(n)) dirtyB = true; }
    }).catch(() => r.busy.delete(i));
  }
  // 한 장 걸러 먼저 받아 두면, 느린 인터넷에서도 장면이 끊기지 않고 나머지는 뒤이어 채워집니다
  const half = (o, ...N) => N.flatMap(n => { const q = []; for (let i = o; i < COUNT[n]; i += 2) q.push([n, i]); return q; }), plan = (...N) => [...half(0, ...N), ...half(1, ...N)];
  function load() {
    kind = W / H < .9 ? 'mo' : 'pc';
    if (!store[kind]) { store[kind] = {}; for (const n in COUNT) store[kind][n] = []; busy[kind] = 0; wait[kind] = [...plan('watch'), ...plan('street')]; wait[kind].more = [['land', 0], ...half(0, 'dig', 'rural', 'wire', 'plant', 'morph', 'city'), ...half(1, 'plant', 'morph', 'city', 'dig', 'rural', 'wire')]; }
    if (y > .3 && wait[kind].more) { const m = wait[kind].more, a = wait[kind]; a.more = null; a.push(...m); }     // 숲 장면은 스크롤을 시작한 방문자에게만 보냅니다
    pump(kind);
  }
  function pump(k) {
    while (busy[k] < 24 && wait[k].length) {
      const [n, i] = wait[k].shift(), end = () => { busy[k]--; pump(k); }, url = `${'city land plant morph street dig rural wire'.includes(n) ? 'real/' : ''}frames/${isLoop(n) && n !== 'dig' ? n : n + '_' + k}/${String(i).padStart(3, '0')}.webp${n === 'watch' ? '?v=4' : 'city land plant morph street dig rural wire'.includes(n) ? '?v=8' : ''}`; busy[k]++;     // 바늘이 그려진 예전 시계 그림이 섞이지 않게 합니다
      const got = im => { store[k][n][i] = im; if (n === 'city' || n === 'land' || n === 'plant' || n === 'morph') dirtyB = true; else if (n === 'watch' || n === 'street') dirtyA = true; end(); }, tag = () => { const im = new Image(); im.onload = () => got(im); im.onerror = end; im.src = url; };
      if (plain) tag(); else fetched(url).then(got, tag);
    }
  }
  const pick = (n, i) => { i = clamp(Math.round(i), 0, COUNT[n] - 1); return light && i % 2 && i < COUNT[n] - 1 ? i - 1 : i; };
  const has = (n, i) => { const a = store[kind][n]; i = clamp(Math.round(i), 0, COUNT[n] - 1); return !!(a[i] || a[i - 1] || a[i + 1]); };
  function frame(n, i) {
    const a = store[kind][n]; i = pick(n, i); center[n] = i; used[n] = performance.now(); ask(n, i); const r = reels[kind]?.[n]; let best = null, w = 1e9;
    if (r) for (const [j, m] of r.map) { const v = apart(n, j, i); if (v < w) { w = v; best = m; } } if (best) return best;
    for (let d = 0; d < a.length; d++) { if (a[i - d]?.width) return a[i - d]; if (a[i + d]?.width) return a[i + d]; } }
  const near = (n, i) => { const a = store[kind][n], r = reels[kind]?.[n]; i = clamp(Math.round(i), 0, COUNT[n] - 1); if (a[i]?.width || a[i - 1]?.width) return true; center[n] = i; used[n] = performance.now(); for (let d = 0; d < 4; d++) { ask(n, i + d); ask(n, i - d); } return !!r && [...r.map.keys()].some(j => Math.abs(j - i) < 4); };
  // 곧 나올 그림을 미리 풀어 두어, 큰 그림이 이어질 때도 끊기지 않게 합니다
  function ahead(n, i, way) { for (let k = 1; k < (isLoop(n) ? 6 : 11); k++) { let j = Math.round(i) + k * way; if (isLoop(n)) j = (j + COUNT[n]) % COUNT[n]; if (light && j % 2) continue; const im = store[kind][n][j]; if (im && !im.width) ask(n, j); else if (im && im.run !== run) { im.run = run; im.decode().catch(() => {}); } } }
  function cover(im, x = 0, y = 0, w = W, h = H, fy = .5) { if (!im) return null; const s = Math.max(w / im.width, h / im.height), dw = im.width * s, dh = im.height * s, dx = x + (w - dw) / 2, dy = y + (h - dh) * fy; g.drawImage(im, dx, dy, dw, dh); return {dx, dy, dw, dh}; }
  const corner = (r, q) => [r * q, r * q, r * 4 * q * (1 - q), r * 4 * q * (1 - q)];
  // 버스가 화면을 가리는 동안은 천천히 지나가게 합니다
  const pass = u => { const K = [[0, 0], [.20, .20], [.52, .46], [1, 1]]; for (let i = 1; i < 4; i++) if (u <= K[i][0]) return mix(K[i - 1][1], K[i][1], (u - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return 1; };
  const streetAt = t => t < A.stops[1] ? clamp((t / A.stops[1] - .24) / .76) * HALT : HALT + pass(clamp((t - A.stops[1]) / (A.stops[2] - A.stops[1]))) * (COUNT.street - 1 - HALT), morphAt = t => (t - B.stops[1]) / (B.stops[2] - B.stops[1]) * (COUNT.morph - 1), cityAt = t => (t - B.stops[2]) / (B.stops[3] - B.stops[2]) * (COUNT.city - 1);
  const needA = (t, first) => (t > A.stops[1] || has('watch', 0)) && has('street', streetAt(t) + 6) && (!first || near('street', streetAt(t)));
  const plantAt = t => (t - SET[0]) / (SET[1] - SET[0]) * (COUNT.plant - 1), needB = t => t <= B.stops[1] ? has('land', 0) && (t < SET[0] - .3 || has('plant', plantAt(t) + 6)) : t < B.stops[2] ? has('morph', morphAt(t) + 6) : has('city', cityAt(t) + 8);
  const needBB = (t, first) => needB(t) && (!first || near(...reel(t)));
  const reel = t => t <= B.stops[1] ? ['plant', Math.max(0, plantAt(t))] : t < B.stops[2] ? ['morph', morphAt(t)] : ['city', cityAt(t)];

  // ── 그리기 ──
  // 보는 사람이 어디에 있든 시계는 한국 시간을 가리킵니다
  const seoul = () => { const t = new Date(Date.now() + 324e5); return {h: t.getUTCHours(), m: t.getUTCMinutes(), s: t.getUTCSeconds() + t.getUTCMilliseconds() / 1000}; };
  let minute = -1;
  function hand(i, at) {                                 // 바늘 세 개: 렌더한 시계판의 좌표에 맞춰 그립니다
    if (!window.ECOBIT_WATCH) return {c: [at.dx + at.dw / 2, at.dy + at.dh / 2], r: at.dh * .3};     // 좌표 파일을 못 받아도 이야기는 이어집니다
    const M = window.ECOBIT_WATCH[kind][clamp(Math.round(i), 0, COUNT.watch - 1)];
    const Q = (x, y) => { const q = M.map(r => r[0] * x + r[1] * y + r[2]); return [at.dx + (q[0] / q[2] + 1) / 2 * at.dw, at.dy + (1 - q[1] / q[2]) / 2 * at.dh]; };
    const K = seoul(), f = K.s % 1, k = Math.floor(K.s) + (still ? 0 : 1 - Math.exp(-f * 22) * Math.cos(f * 46) - 1);     // 초침은 한 칸씩 튕기며 갑니다
    const c = Q(0, 0), e = Q(1.86, 0), r = Math.hypot(e[0] - c[0], e[1] - c[1]);
    const bar = (turn, from, to, w0, w1, color, lift) => { const a = turn * 2 * Math.PI, sn = Math.sin(a), cs = Math.cos(a), pts = [[-w0, from], [-w1, to], [w1, to], [w0, from]].map(([u, v]) => Q(u * cs + v * sn, -u * sn + v * cs));
      for (const [tone, o] of [['#20304a2b', r * lift], [color, 0]]) { g.fillStyle = tone; g.beginPath(); pts.forEach((p, n) => g[n ? 'lineTo' : 'moveTo'](p[0] + o * .8, p[1] + o)); g.closePath(); g.fill(); } };
    bar((K.h % 12 + K.m / 60) / 12, -.37, .93, .075, .075, '#3f444e', .025); bar((K.m + K.s / 60) / 60, -.37, 1.41, .05, .05, '#3f444e', .035); bar(k / 60, -.42, 1.62, .028, .022, '#1d5fe6', .045);
    g.fillStyle = '#1d5fe6'; g.beginPath(); g.arc(c[0], c[1], r * .054, 0, 7); g.fill();
    return {c, r};
  }
  const digging = {t: 0, a: 0, i: -1};                    // 굴착기: 흐른 시간, 겹쳐 그리는 세기, 지금 그림 번호
  function dig(at) { const im = digging.a > 0 && at && frame('dig', digging.i), b = DIG[kind]; if (!im || !b) return; g.globalAlpha = digging.a; g.drawImage(im, at.dx + b[0] * at.dw, at.dy + b[1] * at.dh, b[2] * at.dw, b[3] * at.dh); g.globalAlpha = 1; }
  // 굴착하는 까닭: 구덩이 위에 '전력망 연결공사'를 띄우고, 화면이 카드로 줄어들면 그림의 왼쪽 위로 옮깁니다. 자리는 그림에 대한 비율입니다(이름표 아래쪽, 지시선 끝)
  const volt = $('.volt'), VOLT = {pc: [.150, .39, .485], mo: [.205, .475, .60]};
  function sign(at, q) {
    const on = !!at && streetAt(A.T) > COUNT.street * .84; volt.classList.toggle('on', on); if (!on) return;
    const [u, v, e] = VOLT[kind], w = volt.offsetWidth, h = volt.offsetHeight, s = slotRect, x = at.dx + u * at.dw, y = at.dy + v * at.dh, k = mix(1, clamp(s.w * .37 / w, .8, 1), q), l = clamp(x - w / 2, 16, W - w - 16);
    volt.style.transform = `translate(${mix(l, s.x + 10, q).toFixed(1)}px,${mix(y - h, s.y + 10, q).toFixed(1)}px) scale(${k.toFixed(3)})`;
    volt.style.setProperty('--x', clamp(x - l, 18, w - 18).toFixed(1) + 'px'); volt.style.setProperty('--l', ((e - v) * at.dh).toFixed(1) + 'px'); volt.style.setProperty('--a', clamp(1 - q * 5).toFixed(2));
  }
  const loops = [...document.querySelectorAll('.loop')].map(c => ({n: c.dataset.loop, g: c.getContext('2d'), i: -1}));
  function alive(dt, see) {
    const rest = A.at === 2 && !A.tween && A.T >= A.stops[2] - .001 && !still, half = has('dig', 0) && store[kind].dig.filter(Boolean).length > 39;
    if (rest && half) { digging.a = 1; if (see) digging.t += dt; const i = Math.floor(digging.t / LOOP.dig * COUNT.dig) % COUNT.dig; if (i !== digging.i) { digging.i = i; dirtyA = true; ahead('dig', i, 1); } }
    else if (digging.a > 0) { digging.a = still ? 0 : Math.max(0, digging.a - dt / .3); dirtyA = true; if (!digging.a) { digging.t = 0; digging.i = -1; } }     // 떠날 때는 원래 자세로 부드럽게 돌아갑니다
    if (!still && see && P > .4) { beat += dt; for (const l of loops) { const i = Math.floor(beat / LOOP[l.n] * COUNT[l.n]) % COUNT[l.n], im = i !== l.i && frame(l.n, i); if (i !== l.i) ahead(l.n, i, 1); if (im) { l.i = i; l.g.drawImage(im, 0, 0, 792, 528); } } }
  }
  let beat = 0, open = false, auto = null, looked = 0, pace = 0;     // 카드: 펼쳐졌는지, 스스로 움직이는 중인지, 굴착 현장을 본 시간, 지금 속도
  function paintA(now) {
    g = gA; g.setTransform(dpr, 0, 0, dpr, 0, 0); const u = A.T / A.stops[1], im = frame('street', streetAt(A.T)), i = clamp(u / .56) * (COUNT.watch - 1), face = u < .62 && frame('watch', i); if (u < .62 ? !face : !im) return; g.clearRect(0, 0, W, H); let at0 = null, q0 = 0;
    if (u < .62) {
      const at = cover(face); if (A.tween) ahead('watch', i, A.tween.b > A.tween.a ? 1 : -1);
      const d = hand(i, at), far = Math.hypot(Math.max(d.c[0], W - d.c[0]), Math.max(d.c[1], H - d.c[1])), r = ramp(u, .22, .52) * d.r * .93 + ramp(u, .44, .62) * far;
      if (r > .5) { g.save(); g.beginPath(); g.arc(d.c[0], d.c[1], r, 0, 7); g.clip(); cover(im); g.restore(); }   // 시계판 안에서 정류장이 열립니다
    } else if (P > .0005) {                              // 굴착 현장이 첫 카드로 줄어듭니다
      const q = ramp(P, 0, .42), s = slotRect, x = s.x * q, y0 = s.y * q, w = mix(W, s.w, q), h = mix(H, s.h, q);
      g.save(); g.beginPath(); g.roundRect(x, y0, w, h, corner(s.r, q)); g.clip(); dig(at0 = cover(im, x, y0, w, h, mix(.5, kind === 'mo' ? .605 : .5, q))); g.restore(); q0 = q;
    } else dig(at0 = cover(im));
    sign(at0, q0);
    [[.34, .46], [.44, .68], [.62, .9]].forEach(([a, b], n) => cards[n].style.setProperty('--p', ramp(P, a, b).toFixed(3)));
  }
  // 설치: 고정된 노지 그림 위에 움직이는 부분만 덧그리고, 필요 없는 전선과 굴착 자리는 점선으로 그립니다
  const PLANT = window.ECOBIT_PLANT || {}, tags = {wire: $('.tags .wire'), dig: $('.tags .dig')};
  const SIDE = {pc: .7, mo: .5};                         // 설치 장면에서 그림을 자르는 위치. 도심으로 바뀌는 동안 가운데로 옮겨 숲 장면과 맞춥니다
  function paintB() {
    const T = B.T, [n, i] = reel(T); seen = n + pick(n, i); g = gB; g.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const [k, a, b] of [['wire', 1.1, 4.5], ['dig', 1.5, 3.1]]) { tags[k].classList.toggle('on', T > a && T < B.stops[1] + .12); tags[k].classList.toggle('no', T > b); }
    if (n === 'plant') return paintField(T);
    const im = frame(n, i), k = n === 'city' ? 1 : ramp(T, B.stops[1], B.stops[2]); if (!im) return; g.clearRect(0, 0, W, H); const s = Math.max(W / im.width, H / im.height), dw = im.width * s, dh = im.height * s;
    g.drawImage(im, (W - dw) * mix(SIDE[kind], .5, k), (H - dh) * mix(.72, .5, k), dw, dh);
  }
  function paintField(T) {
    const at0 = PLANT[kind], land = frame('land', 0); if (!land || !at0) return; g.clearRect(0, 0, W, H);
    const s = Math.max(W / land.width, H / land.height), dw = land.width * s, dh = land.height * s, dx = (W - dw) * SIDE[kind], dy = (H - dh) * .72;
    const Q = (x, y, z) => { const q = at0.M.map(r => r[0] * x + r[1] * y + r[2] * z + r[3]); return [dx + (q[0] / q[2] + 1) / 2 * dw, dy + (1 - q[1] / q[2]) / 2 * dh]; };
    const foot = Q(0, 0, 0), zoom = 1 + .045 * ramp(T, 0, B.stops[1]); g.translate(foot[0], foot[1]); g.scale(zoom, zoom); g.translate(-foot[0], -foot[1]);
    g.drawImage(land, dx, dy, dw, dh); if (T > SET[0]) { const im = frame('plant', plantAt(T)), b = at0.box; if (im) g.drawImage(im, dx + b[0] * dw, dy + b[1] * dh, b[2] * dw, b[3] * dh); }
    // 점선: 처음부터 b까지 그려지고, a까지 지워집니다
    const u = Math.max(1, Math.min(W, H) / 800), line = (P3, a, b, color, w, dash) => { if (b <= a) return; const p = P3.map(v => Q(...v)), n = p.map((v, i) => i ? Math.hypot(v[0] - p[i - 1][0], v[1] - p[i - 1][1]) : 0), all = n.reduce((x, y) => x + y); let d = 0, on = false; g.beginPath();
      for (let i = 1; i < p.length; i++) { const f = clamp((a * all - d) / n[i]), e = clamp((b * all - d) / n[i]); if (e > f) { const m = k => [mix(p[i - 1][0], p[i][0], k), mix(p[i - 1][1], p[i][1], k)]; if (!on || f > 0) g.moveTo(...m(f)); g.lineTo(...m(e)); on = true; } d += n[i]; }
      g.strokeStyle = color; g.lineWidth = w * u; g.lineCap = 'round'; g.lineJoin = 'round'; g.setLineDash(dash ? dash.map(v => v * u) : []); g.stroke(); g.setLineDash([]); };
    if (T > .3 && T < 4.95) {                            // 전봇대와 가공전선
      const x = kind === 'pc' ? 1.55 : 1.02, h = kind === 'pc' ? 2.92 : 2.86, k = ramp(T, .3, .9), w = ramp(T, .7, 1.6), o = ramp(T, 4.2, 4.9), sag = (a, b, z0, z1, d) => Array.from({length: 25}, (_, i) => { const q = i / 24; return [mix(a, b, q), 0, mix(z0, z1, q) - 4 * q * (1 - q) * d]; });
      for (const [tone, wd] of [['#ffffffd0', 5.5], ['#c2410c', 2.5]]) {
        line([[x, 0, 0], [x, 0, h]], o, k, tone, wd, [9, 8]); line([[x - .3, 0, h - .16], [x + .3, 0, h - .16]], o, ramp(T, .7, 1), tone, wd, [9, 8]);
        for (const e of [-.24, .24]) { line(sag(x + e, 4.4, h - .1, h + .1, .3), 0, w * (1 - o), tone, wd, [9, 8]); line(sag(0, x + e, 2.46, h - .1, .22), o, w, tone, wd, [9, 8]); }
      }
    }
    if (T > .9 && T < 3.6) {                             // 굴착 자리와 땅속 전선관
      const y0 = -.97, a = -.2, e = .2, z = -.36, k = ramp(T, .9, 1.9), o = ramp(T, 2.85, 3.5), L = [[a, y0, 0], [a, y0, z], [5, y0, z]], R = [[e, y0, 0], [e, y0, -.12], [5, y0, -.12]];
      g.save(); g.globalAlpha = k * (1 - o) * .30; g.fillStyle = '#fff'; g.beginPath(); [...L, ...R.reverse()].forEach((v, i) => g[i ? 'lineTo' : 'moveTo'](...Q(...v))); g.fill(); g.restore(); R.reverse();
      line(L, o, k, '#fff', 2.5, [9, 8]); line(R, o, k, '#fff', 2.5, [9, 8]); line([[0, y0, 0], [0, y0, -.24], [5, y0, -.24]], o, k, '#ffb547', 4);
    }
    const low = kind === 'mo' ? H - bar - 98 : H, put = (el, p) => { const q = Q(...p); el.style.transform = `translate(${(foot[0] + (q[0] - foot[0]) * zoom).toFixed(1)}px,${Math.min(low, foot[1] + (q[1] - foot[1]) * zoom).toFixed(1)}px) translate(-50%,-50%)`; };
    put(tags.wire, kind === 'pc' ? [.86, 0, 2.02] : [.80, 0, 1.92]); put(tags.dig, kind === 'pc' ? [H < 480 ? -2.7 : -.72, -.97, -.24] : [-.70, -.97, -.24]);
  }
  function words() {
    const a = A.stops, b = B.stops, on = still ? [A.at === 0, A.at === 1, A.at === 2, B.at < 2, B.at === 2, B.at === 3]
      : [A.at === 0 && A.T < .5, A.at === 1 && A.T > a[1] - .9 && A.T < a[1] + .9, A.at === 2 && P > .36, B.at > 0 && B.T > .05 && B.T < b[1] + .12, B.at > 1 && B.T > b[2] - .9 && B.T < b[2] + .9, B.at === 3 && B.T > b[3] - 1.1];
    copies.forEach((c, i) => { if (c.classList.contains('on') !== on[i]) { c.classList.toggle('on', on[i]); c.toggleAttribute('inert', !on[i]); [tale, tale, tale, brand, brand, brand][i].classList.toggle('v' + '012f34'[i], on[i]); } });
    copies[3].classList.toggle('told', still || B.T > 3);     // 굴착 자리가 지워질 때 뒷문장이 나옵니다
  }

  // ── 매 순간 ──
  function step(now) {
    const gap = (now - last) / 1000 || 0, dt = Math.min(.15, gap); last = now;     // 화면 갱신이 밀리면 느려지는 대신 그림을 건너뜁니다
    if (gap < .5) slow += (gap - slow) * .06; if (slow > .027) light = true; else if (slow < .019) light = false;
    rate += ((B.at < aim || queued > 0 ? 1.8 : 1) - rate) * (1 - Math.exp(-dt * 4));     // 이미 다음으로 넘긴 방문자에게는 빠르게 보여 줍니다
    flick(dt, now);
    // 카드: 버스가 다 지나간 뒤에만 움직입니다. 임계점 전에는 스크롤을 따라가고, 넘으면 끝까지 스스로 갑니다
    const free = A.at === 2 && (still || A.T >= A.stops[2] - .001), was = open; looked = free ? looked + dt : 0;
    if (!free || y < CARD[1] - .2) open = false; else if (y > CARD[1] && (still || looked > LOOK)) open = true;
    const goal = !free ? 0 : still || open ? 1 : looked > LOOK ? clamp((y - CARD[0]) / (CARD[1] - CARD[0])) * HAND : 0, from = P;
    if (still || !free) auto = null; else if (open !== was) { const way = goal - P, time = Math.max(.3, (open ? OPEN : CLOSE) * Math.abs(way)); auto = Math.abs(way) < .002 ? null : {a: P, v: way > 0 ? clamp(pace * time, 0, way * 3) : clamp(pace * time, way * 3, 0), time, at: 0}; }
    if (auto) { const u = clamp((auto.at += dt * rate) / auto.time), u2 = u * u, u3 = u2 * u; P = clamp(auto.a + auto.v * (u3 - 2 * u2 + u) + (goal - auto.a) * (3 * u2 - 2 * u3)); if (u >= 1) { P = goal; auto = null; } }
    else if (P !== goal) { const n = still ? goal : P + clamp((goal - P) * (1 - Math.exp(-dt * 11)), -dt * 2.6, dt * 1.5); P = Math.abs(goal - n) < .0008 ? goal : n; }
    if (P !== from) dirtyA = true; pace = dt ? (P - from) / dt : 0;
    if (A.at === 2 || P < .01) { const shown = pick('street', streetAt(A.T)); if (A.step(dt * rate, needA)) { if (A.T < A.stops[1] * .64 || !A.tween || pick('street', streetAt(A.T)) !== shown) dirtyA = true; if (A.tween) ahead('street', streetAt(A.T), A.tween.b > A.tween.a ? 1 : -1); } }   // 되돌아갈 때는 카드가 먼저 펼쳐집니다
    if (B.step(dt * rate, needBB)) { const [n, i] = reel(B.T); if (n === 'plant' || n + pick(n, i) !== seen) dirtyB = true; if (B.tween) { const way = B.tween.b > B.tween.a ? 1 : -1, next = way > 0 ? {plant: 'morph', morph: 'city'}[n] : {city: 'morph', morph: 'plant'}[n]; ahead(n, i, way); if (next && COUNT[n] && (way > 0 ? COUNT[n] - i : i) < 12) ahead(next, way > 0 ? -1 : COUNT[next], way); } rested = 0; }
    else { rested += dt; if (B.at < aim && (!B.at || rested > REST)) { rested = 0; B.go(B.at + 1, hurry); hurry = false; } }     // 급하게 넘겨도 한 단계씩 차례로 보여 줍니다
    $('.load').hidden = !(Math.max(A.tween ? A.waited : 0, B.tween ? B.waited : 0) > .6);
    const seeA = y < FIELD + .02 && y > -1, seeB = y > FIELD - 1.02;
    alive(dt, seeA);
    if (still && seeA && seoul().m !== minute) { minute = seoul().m; dirtyA = true; }      // 움직임을 꺼도 시각은 맞춥니다
    if (seeA && (dirtyA || (!still && A.T < A.stops[1] * .62 && (A.tween || Date.now() % 1000 < 420)))) { dirtyA = false; paintA(now); }
    if (seeB && dirtyB) { dirtyB = false; paintB(); }
    words(); requestAnimationFrame(step);
  }

  // ── 스크롤 → 장면 ──
  const top = () => story.getBoundingClientRect().top + scrollY;
  let aim = 0, rested = 0, rate = 1, hurry = false;                               // ECOBIT 섹션에서 가야 할 단계, 한 단계가 끝나고 쉰 시간, 재생 빠르기, 건너뛰기를 눌렀는지
  function read(quick) {
    y = (scrollY - top()) / H; let s = A.at, b = aim;
    while (s < 2 && y > POS[s] + REACH) s++; while (s > 0 && y < POS[s - 1] + .17) s--;
    while (b < 3 && y > FIELD + UP[b]) b++; while (b > 0 && y < FIELD + DOWN[b - 1]) b--;
    if (s !== A.at) { if (y > FIELD - .02) A.snap(s); else A.go(s, quick); dirtyA = true; }
    if (b !== aim) {                                     // 앞으로는 한 단계씩(step에서), 되돌아갈 때는 바로 갑니다. 화면 밖에서는 처음으로 돌려 둡니다
      const from = aim; aim = b; if (!b || still) B.snap(b); else if (b < from && b < B.at) { if (b < 1) B.snap(b); else B.go(b, quick); } else if (B.at === 0) B.go(1); dirtyB = true;
    }
    const n = y > FIELD - .5 ? 2 + Math.max(1, aim) : A.at; if (n !== spot || !dots.some(d => d.hasAttribute('aria-current'))) { spot = n; dots.forEach((d, i) => i === n ? d.setAttribute('aria-current', 'step') : d.removeAttribute('aria-current')); }
    if (y > .3 && wait[kind].more) load();
    ui.classList.toggle('end', n === 5); ui.classList.toggle('off', y < -.5 || story.getBoundingClientRect().bottom < H * .6);
  }
  // ── 손가락으로 넘길 때: 한 번 밀면 한 장면씩. 장면이 재생되는 동안 밀면 빨리 끝낸 뒤 이어서 넘어갑니다 ──
  let queued = 0, idle = 0, glide = null, touching = false, moved = 0;     // 기다리는 방향, 장면이 끝나고 지난 시간, 섹션 사이를 옮기는 중, 손가락이 닿아 있는지, 마지막으로 스크롤된 때
  const LAST = HOLD[HOLD.length - 1], playing = () => !!(A.tween || auto || B.tween || B.at < aim || glide || (A.at === 2 && y > CARD[1] && y < FIELD - 1 && P < 1));
  const nextHold = d => d > 0 ? HOLD.find(v => v > y + .04) : HOLD.filter(v => v < y - .04).pop();
  const mine = d => !still && y > -.02 && y < LAST + .17 && (nextHold(d) !== undefined || (d > 0 && playing())) && !(window.visualViewport && visualViewport.scale > 1.01);
  function move(d) {
    const to = nextHold(d); queued = 0; if (to === undefined) return; idle = 0;
    if ((y < FIELD - 1 + .01) === (to < FIELD)) { scrollTo({top: top() + to * H, behavior: 'instant'}); read(); } else glide = {a: y, b: to, at: 0};     // 같은 섹션 안에서는 화면이 고정되어 있어 자리만 옮깁니다
  }
  function flick(dt, now) {
    if (glide) { const u = clamp((glide.at += dt) / .75), e = u < .5 ? 4 * u * u * u : 1 - (2 - 2 * u) ** 3 / 2; scrollTo({top: top() + mix(glide.a, glide.b, e) * H, behavior: 'instant'}); if (u >= 1) glide = null; }
    idle = playing() ? 0 : idle + dt; if (queued && idle > PAUSE) move(queued);
    if (coarse && !still && !touching && !glide && now - moved > 180 && y > .02 && y < LAST) { const to = HOLD.reduce((a, v) => Math.abs(v - y) < Math.abs(a - y) ? v : a); if (Math.abs(to - y) > .03) glide = {a: y, b: to, at: 0}; }     // 어중간한 곳에 멈추면 가까운 장면으로 맞춥니다
  }
  let coarse = false, sx = 0, sy = 0, way = '';
  story.addEventListener('touchstart', e => { coarse = touching = true; way = e.touches.length > 1 ? 'free' : ''; sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, {passive: true});
  story.addEventListener('touchmove', e => {
    const d = sy - e.touches[0].clientY, x = sx - e.touches[0].clientX; if (e.touches.length > 1) way ||= 'free'; if (!way && (d || x)) way = Math.abs(d) >= Math.abs(x) && mine(Math.sign(d)) ? 'step' : 'free';
    if (way === 'free') return; if (e.cancelable) e.preventDefault();
    if (way === 'step' && Math.abs(d) > 26) { way = 'done'; const s = Math.sign(d); if (!mine(s) || glide) return; if (s < 0 || (!playing() && idle > PAUSE * .5)) move(s); else queued = s; }
  }, {passive: false});
  for (const n of ['touchend', 'touchcancel']) story.addEventListener(n, e => { touching = e.touches.length > 0; moved = performance.now(); }, {passive: true});

  function jump(i) {
    glide = null; queued = 0;
    const far = i < 3 && y > FIELD - .5, skip = i > 2 && B.at < i - 2;   // 보이지 않던 섹션으로 갈 때는 되감기를 보여 주지 않습니다
    scrollTo({top: top() + MARK[i] * H, behavior: 'instant'});
    if (far && i < 3) { A.snap(i); P = i === 2 ? 1 : 0; open = i === 2; looked = 9; auto = null; pace = 0; dirtyA = true; } if (i === 3) { B.snap(0); aim = 0; } else if (skip) { B.snap(2); aim = 2; } hurry = i === 5; rested = hurry ? 9 : 0;
    dirtyB = true; read(true);
  }
  const dots = NAMES.map((n, i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', `${i + 1}. ${n}`); b.onclick = () => jump(i); $('.dots').append(b); return b; });
  function size() {
    const keep = y, first = !W, h = tale.clientHeight; if (W === tale.clientWidth && H === h) return;     // 휴대폰 주소창이 접히고 펴질 때는 다시 준비하지 않습니다
    W = tale.clientWidth; const turned = !first && Math.abs(h - H) > 90; H = h; dpr = Math.min(devicePixelRatio || 1, 2, W / H < .9 ? 2 : 1920 / W);     // 원본 그림보다 크게 그려도 선명해지지 않고 느려지기만 합니다
    bar = Math.max(0, H - ui.clientHeight);                // 주소창이 가리는 높이: 이름표가 아래 점과 겹치지 않게 합니다
    for (const f of [filmA, filmB]) { f.width = W * dpr; f.height = H * dpr; }
    const a = tale.getBoundingClientRect(), b = slot.getBoundingClientRect(); slotRect = {x: b.left - a.left, y: b.top - a.top, w: b.width, h: b.height, r: parseFloat(getComputedStyle(cards[0]).borderRadius)};
    const was = kind; load(); if (was && was !== kind) { for (const r of Object.values(reels[was] || {})) for (const m of r.map.values()) m.close?.(); delete reels[was]; } if (turned) scrollTo({top: top() + keep * H, behavior: 'instant'}); read(); if (first && aim) B.snap(aim); dirtyA = dirtyB = true;
  }
  $('.skip').onclick = () => jump(5);
  const mode = v => { still = v; story.classList.toggle('still', v); const b = $('.motion'); b.textContent = v ? '움직임 켜기' : '움직임 끄기'; b.setAttribute('aria-pressed', v); if (v) { A.snap(A.at); B.snap(aim); } dirtyA = dirtyB = true; };
  $('.motion').onclick = () => mode(!still); calm.addEventListener('change', () => mode(calm.matches));
  addEventListener('scroll', () => { moved = performance.now(); read(); }, {passive: true}); addEventListener('resize', size);
  document.querySelectorAll('.card img').forEach(im => im.decode().catch(() => {}));
  size(); mode(still); requestAnimationFrame(step);
  window.__v2 = {get light() { return light; }, get T() { return A.T; }, get P() { return P; }, get U() { return Math.max(0, B.T - 9.4); }, get F() { return Math.min(5.4, B.T); }, get M() { return Math.min(4, Math.max(0, B.T - 5.4)); }, get at() { return B.at; }, get y() { return y; }, get state() { return spot; }, get busy() { return !!(A.tween || B.tween || B.at < aim || auto || glide || queued); }, HOLD, get held() { return Object.fromEntries(Object.entries(reels[kind] || {}).map(([n, r]) => [n, r.map.size])); }, get workers() { return hands.length; }, MARK, jump, loaded: () => Object.values(store[kind]).reduce((n, a) => n + a.filter(Boolean).length, 0)};
})();
