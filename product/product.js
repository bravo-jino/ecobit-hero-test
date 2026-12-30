// ECOBIT 제품 특징 페이지: 첫 화면부터 라인업까지 옆으로 이어지는 하나의 무대입니다.
// 스크롤하거나 옆으로 밀면 글자와 노선은 가로로 흐르고, 카메라는 같은 제품을 따라 다음 특징으로 끊기지 않고 이동합니다.
(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ramp = (v, a, b) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const pad = i => String(i).padStart(3, '0'), calm = matchMedia('(prefers-reduced-motion: reduce)'), tall = matchMedia('(max-aspect-ratio: 9/10)');
  const dir = () => tall.matches ? 'mo/' : 'pc/', V = () => tall.matches ? 1 : 0;
  const ride = $('.ride'), stage = $('.stage'), film = $('.film'), g = film.getContext('2d'), sky = $('.sky'), sg = sky.getContext('2d');
  const panels = $$('.panel'), rail = $('.rail'), line = $('.stops'), stops = $$('.stops button'), bus = $('.bus'), grip = $('.grip'), point = $('.point'), hold = $('.hold');
  const LAST = panels.length - 1, STEP = .6;             // 한 특징을 넘기는 데 필요한 스크롤(화면 높이의 배수). product.css의 .ride 높이와 짝입니다
  const GO = .3, KEEP = .8;                              // 멈춘 자리에서 이만큼(GO) 움직이면 옆 특징으로 갑니다. 방금 온 쪽으로는 KEEP만큼 움직여야 되돌아가 떨림을 막습니다

  // ── 한 줄로 이은 그림 ── CUT: 특징마다 카메라가 멈추는 그림 번호, TIME: 다음 특징까지 가는 시간(초)
  const road = [], CUT = [], add = (n, a, b) => { for (let i = a; i <= b; i++) road.push(n + '_' + pad(i)); }, cut = () => CUT.push(road.length - 1), wind = (a, b, s) => { for (let i = a; i <= b; i += s) road.push(i % 6 ? 'm_' + pad(i) : 's_' + pad(i / 6)); };
  add('d', 0, 60); cut(); add('d', 61, 120); cut(); add('e', 0, 71); add('x', 41, 100); cut(); add('l', 1, 83); cut(); wind(3, 300, 3); cut(); wind(302, 450, 2); cut(); wind(452, 600, 2); cut();
  const TIME = [2.2, 3.4, 2.5, 2.9, 1.9, 1.9, 1.15], DUSK = .26;     // DUSK: 화면 → 구조에서 밤이 화면을 다 덮을 때까지의 비율
  const where = p => { const k = Math.min(LAST - 1, Math.floor(p)), u = p - k; if (!p) return intro; if (k === LAST - 1) return CUT[k]; if (k === 1) return u < DUSK ? CUT[1] : mix(CUT[1] + 1, CUT[2], (u - DUSK) / (1 - DUSK)); return mix(CUT[k], CUT[k + 1], u); };

  // 그림 한 장 받기: 받지 못하면 잠시 뒤 세 번까지 다시 받습니다
  const pull = (src, done, tries = 0) => { const im = new Image(); im.onload = () => done(im); im.onerror = () => { if (tries < 3) setTimeout(() => pull(src, done, tries + 1), 300 * 2 ** tries); else done(null); }; im.src = src; };
  let side = '', shots = [], asked = new Set(), queue = [], busy = 0, winds = {}, night = null, dirty = true, intro = 0;
  function pump() { while (busy < 8 && queue.length) { const i = queue.shift(), s = side; busy++; pull(s + road[i] + '.webp', im => { busy--; if (s === side && im) { shots[i] = im; dirty = true; } pump(); }); } }
  function want(k, first) {                              // k번 특징으로 가는 구간의 그림. 성긴 간격부터 받아 끊기지 않게 합니다
    if (k < 0 || k >= LAST) return; const a = k ? CUT[k - 1] + 1 : 0, b = CUT[k], q = [], ask = i => { if (!asked.has(i)) { asked.add(i); q.push(i); } else if (first && queue.includes(i)) { queue.splice(queue.indexOf(i), 1); q.push(i); } };
    ask(b); for (const s of [8, 4, 2, 1]) for (let i = a; i <= b; i += s) ask(i); if (first) queue.unshift(...q); else queue.push(...q); pump();
  }
  function gust(k) { const n = 'abc'[k - 4]; if (!n || winds[n]) return; const q = winds[n] = [], s = side; q.got = 0; for (let i = 0; i < 25; i++) pull(s + n + '_' + pad(i) + '.webp', im => { if (im) { q[i] = im; q.got++; } }); }
  function stock(k) {                                    // 지금 특징과 바로 다음 특징까지만 받습니다
    want(k, true); want(k + 1); gust(k); gust(k + 1); if (k < 3 && !night) { night = {}; const s = side; pull(s + 'n_000.webp', im => { if (s === side && im) { night = im; dirty = true; } }); } if (k > 3) put();
  }
  const near = i => { i = clamp(Math.round(i), 0, road.length - 1); for (let d = 0; d < 140; d++) { if (shots[i - d]) return [shots[i - d], d]; if (shots[i + d]) return [shots[i + d], d]; } return [null, 999]; };

  // ── 자리 계산과 그리기 ──
  let W = 0, H = 0, dpr = 1, y0 = 0, edge = 0, gap = 0;
  const place = im => { const s = Math.max(W / im.naturalWidth, H / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s; return [(W - w) * (tall.matches ? .5 : .6), (H - h) * .5, w, h]; };
  const paint = (im, a = 1) => { if (!im?.naturalWidth) return; g.globalAlpha = a; g.drawImage(im, ...place(im)); g.globalAlpha = 1; };
  const spot = ([x, y]) => { const im = near(CUT[2])[0] || near(0)[0]; if (!im) return null; const [l, t, w, h] = place(im); return [l + x * w, t + y * h]; };
  let split = null, fade = 0, stuck = 0; const old = document.createElement('canvas');     // split: 방문자가 옮긴 낮·밤 경계(화면 폭의 비율)
  const rest = () => (spot([[.675, .5], [.49, .3]][V()]) || [W * .675])[0] / W;
  const border = () => p < 1 ? mix(1.02, split ?? rest(), ramp(p, .8, 1)) : mix(split ?? rest(), -.02, ramp(p - 1, 0, DUSK));
  const snap = () => { old.width = film.width; old.height = film.height; old.getContext('2d').drawImage(film, 0, 0); fade = 1; stuck = 0; };   // 지금 화면을 찍어 두고 새 장면과 겹쳐 바꿉니다
  function draw(now, dt) {
    const i = where(p), windy = goal > 3 && goal < LAST && !tween && p === goal, q = winds['abc'[goal - 4]], full = q?.got === 25; sway = clamp(sway + (windy && full && !still ? dt / .3 : -dt / .2));
    const blow = windy && full && !still; if (!dirty && !blow && !fade) return; dirty = false;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); const slide = p > LAST - 1 ? (p - LAST + 1) * W * .4 : 0; if (slide) g.translate(-slide, 0);
    paint(near(i)[0]);
    if (p > .8 && p < 1 + DUSK && night?.naturalWidth) { const x = border() * W; if (x < W) { g.save(); g.beginPath(); g.rect(Math.max(0, x), 0, W, H); g.clip(); paint(night); g.restore(); } }
    if (windy && full && sway > 0) { if (blow) blown = (blown + dt * 8.5) % 25; const n = Math.floor(blown); paint(q[n], sway); paint(q[(n + 1) % 25], sway * (blown - n)); }
    if (fade > 0) { if (fade === 1 && near(i)[1] > 2 && stuck < 3) stuck += dt; else fade = Math.max(0, fade - dt / .5); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = fade; g.drawImage(old, 0, 0, film.width, film.height); g.globalAlpha = 1; dirty = true; }
  }
  // 비는 비스듬한 선, 눈은 점
  const drops = Array.from({length: 130}, () => [Math.random(), Math.random(), .5 + Math.random() * .5]); let still = calm.matches, sway = 0, blown = 0, wet = false;
  function weather(dt) {
    const rain = ramp(p, 3.2, 3.7) * (1 - ramp(p, 5.25, 5.7)), snow = ramp(p, 5.45, 5.95) * (1 - ramp(p, 6.1, 6.6)); if (!rain && !snow) { if (wet) { sg.clearRect(0, 0, W, H); wet = false; } return; } if (still && wet === p) return; wet = p;
    const n = W < 700 ? 70 : 130; sg.clearRect(0, 0, W, H);
    for (let i = 0; i < n; i++) {
      const d = drops[i], v = d[2], s = snow > rain ? 1 : 0; if (!still) { d[1] += dt * mix(1.9, .16, s) * v; d[0] += dt * mix(.5, .13, s) * v; } if (d[1] > 1.05) { d[1] = -.05; d[0] = Math.random() * 1.2 - .2; } if (d[0] > 1.05) d[0] = -.05; const x = d[0] * W, y = d[1] * H;
      if (rain) { sg.globalAlpha = rain * .34 * v; sg.strokeStyle = '#e6eef7'; sg.lineWidth = 1.1; sg.beginPath(); sg.moveTo(x, y); sg.lineTo(x - 7 * v, y - 26 * v); sg.stroke(); }
      if (snow) { sg.globalAlpha = snow * .85 * v; sg.fillStyle = '#fff'; sg.beginPath(); sg.arc(x, y, 1 + v * 2, 0, 7); sg.fill(); }
    }
    sg.globalAlpha = 1;
  }

  // ── 제품의 부위를 가리키는 선 ── 렌더한 그림 속 비율입니다
  const MARK = [[[.2777, .3129], [.4182, .5093], [.4735, .7987]], [[.2928, .2368], [.4917, .3250], [.5651, .4560]]], SPOT = [[[.6771, .6279], [.5474, .5772], [.5397, .6306]], [[.5005, .4541], [.2762, .3734], [.3038, .4143]]];
  const rows = $$('.parts li'), wires = $('.wires');
  function lead() {
    const wide = !tall.matches, q = MARK[V()].map(spot); if (!q[0]) return;
    const ys = wide ? q.map((a, i) => mix(a[1], H * [.22, .46, .7][i], .5)) : [.6, .67, .74].map(v => v * H);
    wires.innerHTML = q.map(([x, y], i) => {
      const r = rows[i], l = r.offsetLeft, w = r.offsetWidth, Y = ys[i]; r.style.top = Y + 'px';
      const d = wide ? `M${x} ${y}L${Math.min(l - 60, x + Math.abs(Y - y) + 40)} ${Y}H${l - 18}` : x > l + w + 24 ? `M${x} ${y}V${Y}H${l + w + 12}` : `M${x} ${y}V${Y - r.offsetHeight / 2 - 5}`;
      return `<g><path pathLength="1" d="${d}"/><circle cx="${x}" cy="${y}" r="5"/></g>`;
    }).join('');
  }
  function aim(k) {                                      // 내구성: 이름에서 제품의 그 자리까지
    const a = spot(SPOT[V()][k - 4]); if (!a) return; const [x, y] = a, h2 = $('h2', panels[k]), l = h2.offsetLeft + panels[k].firstElementChild.offsetLeft + h2.offsetWidth + 24, h = panels[k].firstElementChild.offsetTop - (wideShift(k)) + h2.offsetTop + h2.offsetHeight / 2;
    $('g', point).setAttribute('transform', `translate(${x} ${y})`); const e = $('path', point); if (tall.matches) return e.setAttribute('d', '');
    const c = Math.max(l + 24, x - 34 - Math.abs(y - h) * .55), r = Math.hypot(x - c, y - h) || 1; e.setAttribute('d', `M${l} ${h}H${c}L${x - (x - c) / r * 17} ${y - (y - h) / r * 17}`);
  }
  const wideShift = k => tall.matches ? 0 : panels[k].firstElementChild.offsetHeight / 2;

  // ── 옆으로 흐르기 ── p: 지금 위치(0 첫 화면 … 7 라인업), goal: 가야 할 특징
  let p = 0, goal = 0, tween = null, speed = 0, waited = 0, peek = 0, shown = -1, last = 0, live = true, next = 0;
  function go(k, fast) {
    k = clamp(k, 0, LAST); if (k === goal && !tween && Math.abs(p - k) < .001) return; goal = k; next = 0; stock(k); mark(); if (k === 3 && !calm.matches && Math.abs(p - 3) > .1) lit(1);
    if (calm.matches) { p = k; tween = null; arrive(); dirty = true; return; }
    if (intro < CUT[0] && k) { snap(); opening = false; intro = CUT[0]; }
    if (fast && Math.abs(k - p) > 1.2) {                 // 멀리 있는 특징을 고르면 앞 장면을 다 거치지 않고 겹쳐서 바뀝니다
      snap(); p = k; arrive(); dirty = true; return;
    }
    const a = p, b = k, n = Math.abs(b - a); let t = 0; for (let i = 0; i < LAST; i++) t += TIME[i] * Math.max(0, Math.min(Math.max(a, b), i + 1) - Math.max(Math.min(a, b), i)); if (n > 1.05) t *= .6; else if (b < a) t *= .85; t = Math.max(.55, t);
    tween = {a, b, v: speed * (b - a) > 0 ? clamp(speed * t, -n * 2.5, n * 2.5) : 0, t, at: 0};
  }
  function arrive() { tween = null; speed = 0; waited = 0; if (goal === 3) count(); if (goal > 3 && goal < LAST) aim(goal); mark(); if (next) { const d = next; next = 0; setTimeout(() => turn(d), 220); } }
  function move(dt) {
    if (opening && intro < CUT[0]) { const t = clamp((began += dt) / 3.2); intro = CUT[0] * (t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2); dirty = true; }
    if (!tween) { const to = goal + peek; if (Math.abs(to - p) > .0005) { p += (to - p) * (1 - Math.exp(-dt * 12)); if (Math.abs(to - p) < .0006) p = to; dirty = true; } return; }
    const w = tween, u = clamp((w.at + dt * (next ? 1.7 : 1)) / w.t), u2 = u * u, u3 = u2 * u, n = clamp(w.a + w.v * (u3 - 2 * u2 + u) + (w.b - w.a) * (3 * u2 - 2 * u3), Math.min(w.a, w.b), Math.max(w.a, w.b));
    if (near(where(n))[1] > 3 && waited < 4) { waited += dt; return; }     // 그림이 아직 안 왔으면 건너뛰지 않고 잠깐 기다립니다
    waited = Math.max(0, waited - dt); w.at = u * w.t; speed = dt ? (n - p) / dt : 0; p = n; dirty = true;
    const i = Math.round(where(p)), s = Math.sign(w.b - w.a); for (let k = 1; k < 7; k++) { const im = shots[i + k * s]; if (im && !im.asked) { im.asked = 1; im.decode().catch(() => {}); } }
    if (u >= 1) { p = w.b; arrive(); }
  }
  function layout() {                                    // 글자는 화면 폭만큼, 노선은 정류장 간격만큼 함께 흐릅니다
    const key = p + (tween ? 'm' : ''); if (key === shown) return; shown = key; ride.classList.toggle('there', !tween && Math.abs(p - goal) < .01);
    panels.forEach((e, i) => { const d = i - p; e.style.transform = `translate3d(${(d * W).toFixed(1)}px,0,0)`; e.style.visibility = Math.abs(d) < 1 ? 'visible' : 'hidden'; if (i < LAST) e.style.opacity = clamp(tall.matches ? 1.25 - Math.abs(d) * 1.7 : 1.3 - Math.abs(d) * 2.8).toFixed(3); });
    const at = edge + Math.min(p, 1) * gap * (tall.matches ? .35 : .8); line.style.transform = `translate3d(${(at - p * gap).toFixed(1)}px,0,0)`; bus.style.transform = `translate3d(${at.toFixed(1)}px,0,0)`; rail.style.setProperty('--done', (p * gap).toFixed(1) + 'px');
    rail.classList.toggle('light', p > LAST - .8); stage.style.setProperty('--shade', ((1 - ramp(p, LAST - 1, LAST - .7)) * (tall.matches ? 1 : 1 - .8 * (1 - ramp(Math.abs(p - 2), .1, .6)))).toFixed(3));
    const pair = Math.abs(p - 1) < .06; grip.classList.toggle('on', pair); if (pair) hinge(); ride.classList.toggle('stormy', p > 3.9 && p < LAST - .9);
  }
  function mark() {
    stops.forEach((b, i) => { if (i === goal) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); b.tabIndex = Math.abs(i - goal) < 3 ? 0 : -1; }); panels.forEach((e, i) => { e.toggleAttribute('inert', i !== goal); });
    $('.prev').disabled = goal === 0; $('.next').disabled = goal === LAST; ride.dataset.at = goal;
  }
  function tick(now) {
    requestAnimationFrame(tick); const dt = Math.min(.06, (now - last) / 1000 || 0); last = now; if (!live || !W) return;
    move(dt); layout(); draw(now, dt); weather(dt);
  }

  // ── 스크롤, 손가락, 키보드 ──
  const top = () => ride.getBoundingClientRect().top + scrollY - y0, far = () => (scrollY - top()) / (innerHeight * STEP), seat = k => scrollTo({top: Math.round(top() + k * innerHeight * STEP), behavior: 'instant'});
  let set = true, way = 0, idle = 0;                     // set: 스크롤 자리가 지금 특징에 맞춰져 있음
  function settle() {                                    // 스크롤을 멈추면 남은 거리를 정리합니다. 화면이 고정돼 있어 눈에는 보이지 않습니다
    if (tween || drag) { idle = setTimeout(settle, 200); return; } const r = far(); set = true; if (r < LAST && Math.abs(r - goal) > .004) seat(goal);
  }
  function read() {
    const r = far(), f = set || way > 0 ? GO : KEEP, b = set || way < 0 ? GO : KEEP; clearTimeout(idle); idle = setTimeout(settle, 650);
    if (r > goal + f && goal < LAST) { way = 1; set = false; go(clamp(Math.floor(r - f) + 1, goal + 1, LAST)); } else if (r < goal - b && goal > 0) { way = -1; set = false; go(clamp(Math.ceil(r + b) - 1, 0, goal - 1)); }
    if (!drag) peek = set && !calm.matches && !tween ? clamp((r - goal) / GO, goal ? -1 : 0, goal < LAST ? 1 : 0) * .07 : 0;
  }
  function turn(d, fast) { const k = goal + d; if (k < 0 || k > LAST) return; if (tween && !fast) { next = d; return; } go(k); seat(k); set = true; }
  function pick(k) { go(k, true); seat(k); set = true; }
  addEventListener('scroll', read, {passive: true});
  let drag = null, side0 = 0;
  const inside = () => { const r = far(); return r > -.05 && r < LAST + .05; };
  stage.addEventListener('touchstart', e => { drag = e.touches.length === 1 && !calm.matches && inside() && !e.target.closest('.grip') ? {x: e.touches[0].clientX, y: e.touches[0].clientY, way: ''} : null; }, {passive: true});
  stage.addEventListener('touchmove', e => {             // 어느 쪽으로 밀어도 한 번에 한 특징씩. 처음과 끝에서는 평소처럼 스크롤됩니다
    if (!drag || drag.way === 'free') return; const dx = drag.x - e.touches[0].clientX, dy = drag.y - e.touches[0].clientY; if (e.touches.length > 1) { drag.way = 'free'; peek = 0; return; }
    const flat = Math.abs(dx) > Math.abs(dy), d = flat ? dx : dy, s = Math.sign(d); if (!drag.way) { if (!s) return; const k = goal + s; drag.way = flat || (k >= 0 && k <= LAST) ? 'step' : 'free'; if (drag.way === 'free') return; }
    if (e.cancelable) e.preventDefault(); if (drag.way !== 'step') return; const k = goal + s; if (k < 0 || k > LAST) return;
    if (!tween) peek = clamp(d / W * .3, -.09, .09); if (Math.abs(d) > 44) { drag.way = 'done'; peek = 0; turn(s); }
  }, {passive: false});
  for (const n of ['touchend', 'touchcancel']) stage.addEventListener(n, () => { drag = null; peek = 0; }, {passive: true});
  let pushed = 0, quiet = 0;                             // 트랙패드로 옆으로 밀 때: 한 번 미는 동작에 한 특징
  stage.addEventListener('wheel', e => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); const now = performance.now(); if (now - quiet > 160) pushed = 0; quiet = now; if (pushed === Infinity) return; pushed += e.deltaX; if (Math.abs(pushed) > 60) { turn(Math.sign(pushed)); pushed = Infinity; } }, {passive: false});
  addEventListener('keydown', e => { if (!inside() || e.target.closest('.grip,input,textarea') || e.altKey || e.ctrlKey || e.metaKey) return; const d = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (d) { e.preventDefault(); turn(d); } });
  stops.forEach((b, i) => { b.onclick = () => pick(i); }); $('.prev').onclick = () => turn(-1); $('.next').onclick = () => turn(1); $('.name').onclick = e => { e.preventDefault(); pick(0); }; $('.jump').onclick = e => { e.preventDefault(); pick(LAST); };

  // ── 낮과 밤 손잡이 ──
  const hinge = () => { const b = split ?? rest(); grip.style.left = b * 100 + '%'; const v = Math.round(b * 100); grip.setAttribute('aria-valuenow', v); grip.setAttribute('aria-valuetext', `한낮 ${v}%, 한밤 ${100 - v}%`); }, turnTo = v => { split = clamp(v, .04, .96); hinge(); dirty = true; };
  grip.addEventListener('pointerdown', e => { grip.setPointerCapture(e.pointerId); side0 = e.clientX - grip.getBoundingClientRect().left - grip.offsetWidth / 2; e.preventDefault(); grip.focus({preventScroll: true}); });
  grip.addEventListener('pointermove', e => { if (grip.hasPointerCapture(e.pointerId)) turnTo((e.clientX - side0) / W); });
  grip.addEventListener('keydown', e => { const d = {ArrowRight: .03, ArrowUp: .03, ArrowLeft: -.03, ArrowDown: -.03}[e.key]; if (d) { e.preventDefault(); turnTo((split ?? rest()) + d); } });

  // ── 35일: 도착하면 하루씩 켜집니다 ──
  const ticks = $('.ticks'), figure = $('.days b'); ticks.innerHTML = '<i class="lit"></i>'.repeat(35); let run = 0;
  const lit = n => { figure.textContent = n; [...ticks.children].forEach((t, i) => t.classList.toggle('lit', i < n)); };
  function count() { cancelAnimationFrame(run); if (calm.matches) return lit(35); const t0 = performance.now(), f = now => { const t = clamp((now - t0) / 1500); lit(Math.max(1, Math.round(35 * (1 - (1 - t) ** 2)))); if (t < 1) run = requestAnimationFrame(f); }; lit(1); run = requestAnimationFrame(f); }
  const say = () => { hold.textContent = still ? '움직임 보기' : '움직임 멈추기'; }; say(); hold.onclick = () => { still = !still; dirty = true; say(); };

  // ── 라인업 ──
  const NOTE = ['화면 1면. 태양광 패널과 지주를 갖춘 기본형입니다.', '화면 2면. 노선이 많은 정류장에 맞습니다.', '화면 1면. 쉘터 기둥에 본체만 부착합니다.', '화면 2면. 노선이 많은 쉘터에 맞습니다.'];
  const models = $$('.models img'), sets = $$('.sets div').map(d => $$('button', d)), sel = [0, 0], note = $('.choose p');
  function put() { models.forEach(im => { const src = `assets/lineup-${im.dataset.line}-${tall.matches ? 'mo' : 'pc'}.webp`; if (im.want === src) return; im.want = src; pull(src, ok => { if (ok && im.want === src) im.src = src; }); }); }
  const show = () => { const k = sel[0] * 2 + sel[1]; note.textContent = NOTE[k]; sets.forEach((s, a) => s.forEach((b, i) => b.setAttribute('aria-pressed', i === sel[a]))); models.forEach((m, i) => { m.classList.toggle('on', i === k); m.setAttribute('aria-hidden', i !== k); }); };
  sets.forEach((s, a) => s.forEach((b, i) => { b.onclick = () => { sel[a] = i; show(); }; })); show();

  // ── 크기와 시작 ──
  function size() {
    const w = stage.clientWidth, h = stage.clientHeight; if (w === W && h === H) return; const k = goal, turned = W && w !== W; W = w; H = h; dpr = Math.min(devicePixelRatio || 1, 2, Math.max(1, 1920 / W)); y0 = parseFloat(getComputedStyle(stage).top) || 0;
    film.width = W * dpr; film.height = H * dpr; const d = Math.min(devicePixelRatio || 1, 1.5); sky.width = W * d; sky.height = H * d; sg.setTransform(d, 0, 0, d, 0, 0); wet = false;
    edge = parseFloat(getComputedStyle(panels[0]).paddingLeft); gap = tall.matches ? Math.min(W * .36, 210) : clamp(W * .15, 150, 260); line.style.setProperty('--gap', gap + 'px'); line.style.width = gap * LAST + 'px'; stops.forEach((b, i) => { b.style.left = i * gap + 'px'; });
    if (side !== dir()) { side = dir(); shots = []; asked = new Set(); queue = []; winds = {}; night = null; stock(goal); }
    if (turned) seat(k); shown = -1; dirty = true; if (!tween) { lead(); if (goal > 3 && goal < LAST) aim(goal); }
  }
  let opening = false, began = 0; new ResizeObserver(size).observe(stage); size(); new IntersectionObserver(e => { live = e[e.length - 1].isIntersecting; }).observe(stage);
  mark(); const start = far(); if (start > GO) { intro = CUT[0]; go(clamp(Math.round(start), 0, LAST), true); }
  else if (calm.matches) intro = CUT[0];
  else { const t0 = performance.now(), wait = () => { if (goal) return; if (shots.slice(0, 61).filter(Boolean).length > 58 || performance.now() - t0 > 6000) opening = true; else setTimeout(wait, 80); }; wait(); }
  const lines = () => { lead(); if (goal > 3 && goal < LAST) aim(goal); }; document.fonts?.ready.then(lines); const poll = setInterval(() => { if (near(0)[0]) { lead(); clearInterval(poll); } }, 100);
  requestAnimationFrame(tick);
  window.__p = {get p() { return p; }, get goal() { return goal; }, get at() { return where(p); }, get moving() { return !!tween || opening && intro < CUT[0]; }, get split() { return split ?? rest(); }, get gap() { return near(where(p))[1]; }, CUT, road, turn, pick, img: () => near(where(p))[0]?.src, got: () => shots.filter(Boolean).length};
})();
