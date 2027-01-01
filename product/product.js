// ECOBIT 제품 특징 페이지: 첫 화면부터 라인업까지 카메라가 끊기지 않는 하나의 무대입니다.
// 카메라가 가는 방향대로 스크롤합니다. 전자종이 속과 기둥에서는 위아래로, 부품·35일·라인업에서는 옆으로 흐릅니다.
(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ramp = (v, a, b) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const pad = i => String(i).padStart(3, '0'), calm = matchMedia('(prefers-reduced-motion: reduce)'), tall = matchMedia('(max-aspect-ratio: 9/10)');
  const dir = () => tall.matches ? 'mo/' : 'pc/', V = () => tall.matches ? 1 : 0;
  const ride = $('.ride'), stage = $('.stage'), film = $('.film'), g = film.getContext('2d'), sky = $('.sky'), sg = sky.getContext('2d');
  const paper = $('.paper'), more = $('.more'), menu = $('.menu'), stops = $$('.menu button'), grip = $('.grip'), point = $('.point'), hold = $('.hold');
  // 멈추는 곳: 0 첫 화면, 1 전자종이 속, 2 낮과 밤, 3 구조, 4 35일, 5 내풍압, 6 방수·방진, 7 내부식성, 8 라인업
  const panels = $$('.panel'); panels.splice(1, 0, null);
  const PAIR = 2, PARTS = 3, LONG = 4, WIND = 5;
  const AXIS = ['zoom', 'zoom', 'left', 'left', 'up', 'down', 'down', 'left'];     // 다음 곳으로 갈 때 글자가 흐르는 방향
  const NEXT = ['화면을 가까이서 볼까요?', '밤에는 어떻게 보일까요?', '화면 안에는 무엇이 들어 있을까요?', '해가 며칠째 안 뜨면요?', '비바람이 불면요?', '빗물은 괜찮을까요?', '녹슬지는 않을까요?', '우리 정류장에는 어떤 모델이 맞을까요?', ''];
  const LAST = panels.length - 1, STEP = .6;             // 한 특징을 넘기는 데 필요한 스크롤(화면 높이의 배수). product.css의 .ride 높이와 짝입니다
  const GO = .3, KEEP = .8;                              // 멈춘 자리에서 이만큼(GO) 움직이면 옆 특징으로 갑니다. 방금 온 쪽으로는 KEEP만큼 움직여야 되돌아가 떨림을 막습니다

  // ── 한 줄로 이은 그림 ── CUT: 카메라가 멈추는 그림 번호, FC: 멈추는 곳마다 쓰는 CUT, TIME: 다음 특징까지 가는 시간(초)
  const road = [], CUT = [], add = (n, a, b) => { for (let i = a; i <= b; i++) road.push(n + '_' + pad(i)); }, cut = () => CUT.push(road.length - 1), wind = (a, b, s) => { for (let i = a; i <= b; i += s) road.push(i % 6 ? 'm_' + pad(i) : 's_' + pad(i / 6)); };
  add('d', 0, 60); cut(); add('d', 61, 120); cut(); add('e', 0, 71); add('x', 41, 100); cut(); add('l', 1, 83); cut(); wind(3, 300, 3); cut(); wind(302, 450, 2); cut(); wind(452, 600, 2); cut();
  const FC = [0, 1, 1, 2, 3, 4, 5, 6, 6], TIME = [3.9, 3.8, 3.4, 2.5, 2.9, 1.9, 1.9, 1.15], DUSK = .26;     // DUSK: 화면 → 구조에서 밤이 화면을 다 덮을 때까지의 비율
  const where = p => { const k = Math.min(LAST - 1, Math.floor(p)), u = p - k; if (!p) return intro; if (!k) return mix(CUT[0], CUT[1], clamp(u / .44)); if (k === PAIR) return u < DUSK ? CUT[1] : mix(CUT[1] + 1, CUT[2], (u - DUSK) / (1 - DUSK)); return mix(CUT[FC[k]], CUT[FC[k + 1]], u); };

  // 그림 한 장 받기: 받지 못하면 잠시 뒤 세 번까지 다시 받습니다
  const pull = (src, done, tries = 0) => { const im = new Image(); im.onload = () => done(im); im.onerror = () => { if (tries < 3) setTimeout(() => pull(src, done, tries + 1), 300 * 2 ** tries); else done(null); }; im.src = src; };
  let side = '', shots = [], asked = new Set(), queue = [], busy = 0, winds = {}, night = null, dirty = true, intro = 0;
  function pump() {                                      // 번호는 길의 그림, 글자는 바람에 흔들리는 그림입니다
    while (busy < 8 && queue.length) { const i = queue.shift(), s = side; if (asked.has(i)) continue; asked.add(i); busy++; pull(s + (road[i] || i) + '.webp', im => { busy--; if (s === side && im) { if (road[i]) shots[i] = im; else { const q = winds[i[0]] ||= Object.assign([], {got: 0}); q[+i.slice(2)] = im; q.got++; } dirty = true; } pump(); }); }
  }
  const seg = (k, by) => { if (k >= CUT.length) return []; const a = k ? CUT[k - 1] + 1 : 0, b = CUT[k], q = [b]; for (const s of by) for (let i = a; i <= b; i += s) q.push(i); return q; };   // k번 CUT까지 가는 구간. 성긴 간격부터 받아 끊기지 않게 합니다
  const blow = k => 'abc'[k - WIND] ? Array.from({length: 25}, (_, i) => 'abc'[k - WIND] + '_' + pad(i)) : [];
  const line = list => { queue = [...new Set([...list, ...queue])].filter(i => !asked.has(i)); pump(); };
  function dark() { if (night) return; night = {}; const s = side; pull(s + 'n_000.webp', im => { if (s === side && im) { night = im; dirty = true; } }); }
  function stock(k) {                                    // 지금 특징, 다음 특징, 그다음 특징 순서로 받습니다
    const c = FC[k]; line([...seg(c, [8, 4, 2, 1]), ...blow(k), ...seg(c + 1, [8, 4, 2, 1]), ...blow(k + 1), ...seg(c + 2, [8, 4, 2, 1])]); if (k < LONG) dark(); if (k >= WIND) put();
  }
  const ready = k => k === LAST ? $('.models .on').naturalWidth > 0 : near(where(k))[1] <= 2 && (k !== PAIR || night?.naturalWidth > 0);   // 건너뛰어 가도 될 만큼 그림이 왔는지
  const near = i => { i = clamp(Math.round(i), 0, road.length - 1); for (let d = 0; d < 140; d++) { if (shots[i - d]) return [shots[i - d], d]; if (shots[i + d]) return [shots[i + d], d]; } return [null, 999]; };

  // ── 자리 계산과 그리기 ──
  let W = 0, H = 0, dpr = 1, y0 = 0;
  const place = im => { const s = Math.max(W / im.naturalWidth, H / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s; return [(W - w) * (tall.matches ? .5 : .6), (H - h) * .5, w, h]; };
  const paint = (im, a = 1) => { if (!im?.naturalWidth) return; g.globalAlpha = a; g.drawImage(im, ...place(im)); g.globalAlpha = 1; };
  const SIZE = [{naturalWidth: 1920, naturalHeight: 1080}, {naturalWidth: 810, naturalHeight: 1440}], spot = ([x, y]) => { const [l, t, w, h] = place(SIZE[V()]); return [l + x * w, t + y * h]; };
  let split = null, fade = 0, stuck = 0; const old = document.createElement('canvas');     // split: 방문자가 옮긴 낮·밤 경계(화면 폭의 비율)
  const rest = () => spot([[.675, .5], [.49, .3]][V()])[0] / W;
  const border = () => p < PAIR ? mix(1.02, split ?? rest(), ramp(p, PAIR - .22, PAIR)) : mix(split ?? rest(), -.02, ramp(p - PAIR, 0, DUSK));

  // ── 전자종이 속으로 ── 제품 그림 속 화면(DISP: 왼쪽, 위, 폭)이 무대 폭을 채울 때까지 다가가고, 같은 자리에 겹친 종이(.paper)를 아래로 읽습니다
  const DISP = [[.5865, .2963, .1849], [.3222, .2042, .3506]]; let AH = 0, PH = 0, READ = 0, gone = null;
  const loose = p => air && p > 1 && p < 2;              // 종이가 떠올라 펄럭이며 제품으로 들어가는 중
  function lens(p) {                                     // z: 다가간 정도, s: 종이를 읽어 내려간 정도
    const k = Math.floor(p), u = p - k, z = k === 0 ? clamp((u - .28) / (READ > H * .3 ? .46 : .7)) : k === 1 ? 1 - clamp(u / (loose(p) ? .5 : .72)) : 0, s = k === 0 ? ramp(u, .64, 1) : k === 1 ? loose(p) ? 1 : 1 - ramp(u, 0, .36) : 0;
    const e = z * z * (3 - 2 * z), [x, y] = spot(DISP[V()]), w = DISP[V()][2] * place(SIZE[V()])[2], K = W / w, m = K ** e, q = (K - m) / (K - 1); return {z, s, e, m, K, x, y, l: x * q, t: y * q, on: loose(p) ? 1 - ramp(u, 0, .14) : ramp(z, .3, .5)};
  }
  function unroll() {                                     // 멀리 건너뛸 때는 있던 자리에서 옅어집니다
    const v = gone && fade ? gone : lens(p), on = gone && fade ? v.on * fade : v.on; if (!fade) gone = null; const up = loose(p); paper.classList.toggle('lift', up); paper.style.visibility = on ? 'visible' : 'hidden'; if (!on) return;
    const f = v.m / v.K, a = v.s * READ, tail = mix(AH, Math.max(AH, H) * 1.05, ramp(v.z, .6, .98)); paper.style.opacity = on.toFixed(3); if (up) { paper.style.transform = `translate3d(0,${(-READ).toFixed(2)}px,0)`; paper.style.clipPath = 'none'; return; } paper.style.transform = `translate3d(${v.l.toFixed(2)}px,${(v.t - a * f).toFixed(2)}px,0) scale(${f.toFixed(5)})`;
    paper.style.clipPath = v.z < 1 ? `inset(${a.toFixed(1)}px 0 ${Math.max(0, PH - a - tail).toFixed(1)}px 0)` : 'none';
  }

  // ── 펄럭이는 종이 ── 전자종이 화면이 진짜 종이처럼 떠올라(S) 제품 앞에서 펄럭이다가(M) 제품 속 화면 자리(E)에 꼭 맞게 들어갑니다. 그리지 못하는 기기에서는 화면이 그대로 작아집니다
  const SEAT = [[[.5861, .2957], [.7719, .2969], [.7708, .7398], [.5861, .7469]], [[.3238, .2049], [.6725, .2065], [.6704, .4688], [.3243, .4727]]];     // 제품 그림 속 화면의 네 모서리
  const sheet = $('.sheet'), leaf = $('img', paper); let gl = null, U = null, air = false, NX = 36, NY = 48;
  const fit = () => { if (gl && W && (sheet.width !== film.width || sheet.height !== film.height)) { sheet.width = film.width; sheet.height = film.height; } };
  function weave() {                                     // 종이 그림을 올리고 준비합니다
    try {
      if (calm.matches || !leaf.naturalWidth) return;
      if (!gl) {
        gl = sheet.getContext('webgl2', {alpha: true, antialias: true}); if (!gl) return; sheet.addEventListener('webglcontextlost', () => { air = false; gl = null; sheet.style.visibility = 'hidden'; dirty = true; });
        const make = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, '#version 300 es\nprecision highp float;' + src); gl.compileShader(s); return s; }, pg = gl.createProgram();
        gl.attachShader(pg, make(gl.VERTEX_SHADER, `in vec2 a; uniform vec2 c[4], R; uniform float amp, t, S, drop; out vec2 uv; out float lit;
          float wave(vec2 q) { return sin(6.4 * (q.y * .95 + q.x * .4) - t * 5.2) * mix(.3, 1., q.y) + .42 * sin(8.5 * q.x - 4. * q.y - t * 7.1) * q.y + 1.1 * pow(max(q.x * q.y, 0.), 2.5) * sin(t * 3.3) + .9 * (q.y - .45) * (q.y - .45); }
          void main() { uv = a; float z = wave(a) * amp, e = .01; vec2 m = (c[0] + c[1] + c[2] + c[3]) * .25, q = mix(mix(c[0], c[1], a.x), mix(c[3], c[2], a.x), a.y);
            q = m + (q - m) * (1. + z / 2.6) + vec2(.34, -.3) * z * S; q += drop * S * vec2(.05, .075) + (q - m) * drop * .03;
            vec2 d = vec2(wave(a + vec2(e, 0.)) - wave(a - vec2(e, 0.)), wave(a + vec2(0., e)) - wave(a - vec2(0., e))) * amp / (2. * e); lit = clamp(1. - d.x * .42 + d.y * .3, .6, 1.13); gl_Position = vec4(q.x / R.x * 2. - 1., 1. - q.y / R.y * 2., 0., 1.); }`));
        gl.attachShader(pg, make(gl.FRAGMENT_SHADER, 'in vec2 uv; in float lit; uniform sampler2D s; uniform float alpha, drop, dim; out vec4 o; void main() { vec4 k = texture(s, uv); o = drop > 0. ? vec4(.02, .05, .1, 1.) * alpha : vec4(min((k.rgb + (1. - k.a) * vec3(.878, .886, .886)) * lit * dim, 1.), 1.) * alpha; }'));
        gl.linkProgram(pg); if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) { gl = null; return; } gl.useProgram(pg); U = {}; for (const n of ['c', 'R', 'amp', 't', 'S', 'drop', 'alpha', 'dim']) U[n] = gl.getUniformLocation(pg, n);
        const v = [], ix = []; for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) { v.push(i / NX, j / NY); if (i < NX && j < NY) { const o = j * (NX + 1) + i; ix.push(o, o + 1, o + NX + 1, o + 1, o + NX + 2, o + NX + 1); } }
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW);
        const at = gl.getAttribLocation(pg, 'a'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      }
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, leaf); gl.generateMipmap(gl.TEXTURE_2D); const x = gl.getExtension('EXT_texture_filter_anisotropic'); if (x) gl.texParameterf(gl.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      fit(); gl.uniform2fv(U.c, new Float32Array(8)); gl.uniform2f(U.R, 1, 1); gl.uniform1f(U.alpha, 0); gl.drawElements(gl.TRIANGLES, NX * NY * 6, gl.UNSIGNED_SHORT, 0); gl.flush(); air = true;     // 처음 쓸 때 멈칫하지 않게 한 번 그려 둡니다
    } catch { gl = null; air = false; }
  }
  leaf.addEventListener('load', weave); if (leaf.complete) weave();
  function flap(now) {
    const u = p - 1, on = loose(p) && u < .8; if ((sheet.style.visibility === 'visible') !== on) sheet.style.visibility = on ? 'visible' : 'hidden'; if (!on) return;
    fit();
    const t = now / 1000, lift = ramp(u, .02, .24) * (1 - ramp(u, .5, .72)), e1 = ramp(u, .03, .4), e2 = ramp(u, .42, .72), v = tall.matches, h = v ? Math.min(H * .5, W * 1.08) : H * .64, [x, y] = v ? [W * .47, H * .47] : [W * .43, H * .5], r = (-.13 + .035 * Math.sin(t * 2.1)) * lift, cs = Math.cos(r), sn = Math.sin(r);
    const box = (a, b, w, h) => [[a, b], [a + w, b], [a + w, b + h], [a, b + h]], A = box(0, -READ, W, AH), M = box(x - h * .375, y - h / 2, h * .75, h), E = SEAT[V()].map(spot), c = A.map((q, i) => [0, 1].map(j => mix(mix(q[j], M[i][j], e1), E[i][j], e2)));
    const mx = c.reduce((s, q) => s + q[0], 0) / 4, my = c.reduce((s, q) => s + q[1], 0) / 4, C = c.flatMap(([a, b]) => [mx + (a - mx) * cs - (b - my) * sn, my + (a - mx) * sn + (b - my) * cs]);
    gl.viewport(0, 0, sheet.width, sheet.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2fv(U.c, C); gl.uniform2f(U.R, W, H); gl.uniform1f(U.amp, .085 * lift); gl.uniform1f(U.t, t); gl.uniform1f(U.dim, mix(1, .945, e2)); gl.uniform1f(U.S, c[3][1] - c[0][1]);
    const all = 1 - ramp(u, .73, .79), put = (drop, a) => { gl.uniform1f(U.drop, drop); gl.uniform1f(U.alpha, a * all); gl.drawElements(gl.TRIANGLES, NX * NY * 6, gl.UNSIGNED_SHORT, 0); };
    if (lift > .01) for (let i = 1; i < 15; i++) put(lift * (.3 + i * .075), .021 * lift); put(0, 1);
  }
  function blank() {                                     // 종이가 들어올 때까지 제품 속 화면은 비어 있습니다
    const q = SEAT[V()].map(spot), [a, b, c, d] = q, f = g.createLinearGradient(0, a[1], 0, d[1]); f.addColorStop(0, '#8d9499'); f.addColorStop(.05, '#a4abaf'); f.addColorStop(1, '#b7bdc0');
    g.beginPath(); for (const [x, y] of q) g.lineTo(x, y); g.closePath(); g.fillStyle = f; g.fill();
  }
  const snap = () => { old.width = film.width; old.height = film.height; old.getContext('2d').drawImage(film, 0, 0); fade = 1; stuck = 0; const v = lens(p); gone = v.on ? v : null; };   // 지금 화면을 찍어 두고 새 장면과 겹쳐 바꿉니다
  function draw(now, dt) {
    const i = where(p), windy = goal >= WIND && goal < LAST && !tween && p === goal, q = winds['abc'[goal - WIND]], full = q?.got === 25; sway = clamp(sway + (windy && full && !still ? dt / .3 : -dt / .2));
    const blow = windy && full && !still; if (!dirty && !blow && !fade) return; dirty = false;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); const slide = p > LAST - 1 ? (p - LAST + 1) * W * .4 : 0; if (slide) g.translate(-slide, 0); const v = lens(p); if (v.on === 1 && v.z === 1 && !fade) return; if (v.z) { g.translate(v.l - v.x * v.m, v.t - v.y * v.m); g.scale(v.m, v.m); }
    paint(near(i)[0]); if (loose(p) && p < 1.725) blank();
    if (p > PAIR - .22 && p < PAIR + DUSK && night?.naturalWidth) { const x = border() * W; if (x < W) { g.save(); g.beginPath(); g.rect(Math.max(0, x), 0, W, H); g.clip(); paint(night); g.restore(); } }
    if (windy && full && sway > 0) { if (blow) blown = (blown + dt * 8.5) % 25; const n = Math.floor(blown); paint(q[n], sway); paint(q[(n + 1) % 25], sway * (blown - n)); }
    if (fade > 0) { if (fade === 1 && near(i)[1] > 2 && stuck < 3) stuck += dt; else fade = Math.max(0, fade - dt / .5); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = fade; g.drawImage(old, 0, 0, film.width, film.height); g.globalAlpha = 1; dirty = true; }
  }
  // 비는 비스듬한 선, 눈은 점
  const drops = Array.from({length: 130}, () => [Math.random(), Math.random(), .5 + Math.random() * .5]); let still = calm.matches, sway = 0, blown = 0, wet = false;
  function weather(dt) {
    const w = p - WIND, rain = ramp(w, -.8, -.3) * (1 - ramp(w, 1.25, 1.7)), snow = ramp(w, 1.45, 1.95) * (1 - ramp(w, 2.1, 2.6)); if (!rain && !snow) { if (wet) { sg.clearRect(0, 0, W, H); wet = false; } return; } if (still && wet === p) return; wet = p;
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
    const ys = wide ? q.map((a, i) => mix(a[1], H * [.22, .46, .7][i], .5)) : [.6, .69, .78].map(v => v * H);
    wires.innerHTML = q.map(([x, y0], i) => {
      const r = rows[i], b = $('b', r), l = r.offsetLeft, w = b.offsetWidth, Y = ys[i], y = Math.min(y0, H - 16); r.style.top = Y + 'px';
      const d = wide ? `M${x} ${y}L${Math.min(l - 60, x + Math.abs(Y - y) + 40)} ${Y}H${l - 18}` : x > l + w + 24 ? `M${x} ${y}V${Y}H${l + w + 12}` : `M${x} ${y}V${Y - b.offsetHeight / 2 - 5}`;
      return `<g><path pathLength="1" d="${d}"/><circle cx="${x}" cy="${y}" r="5"/></g>`;
    }).join('');
  }
  function aim(k) {                                      // 내구성: 이름에서 제품의 그 자리까지
    const a = spot(SPOT[V()][k - WIND]); if (!a) return; const [x, y] = a, h2 = $('h2', panels[k]), l = h2.offsetLeft + panels[k].firstElementChild.offsetLeft + h2.offsetWidth + 24, h = panels[k].firstElementChild.offsetTop - (wideShift(k)) + h2.offsetTop + h2.offsetHeight / 2;
    $('g', point).setAttribute('transform', `translate(${x} ${y})`); const e = $('path', point); if (tall.matches) { const b = panels[k].firstElementChild, r = b.offsetLeft + h2.offsetLeft + h2.offsetWidth, t = b.offsetTop + h2.offsetTop; return e.setAttribute('d', x > r + 28 ? `M${x} ${y + 14}V${t + h2.offsetHeight / 2}H${r + 14}` : `M${x} ${y + 14}V${t - 12}`); }
    const c = Math.max(l + 24, x - 34 - Math.abs(y - h) * .55), r = Math.hypot(x - c, y - h) || 1; e.setAttribute('d', `M${l} ${h}H${c}L${x - (x - c) / r * 14} ${y - (y - h) / r * 14}`);
  }
  const wideShift = k => tall.matches ? 0 : panels[k].firstElementChild.offsetHeight / 2;

  // ── 넘어가기 ── p: 지금 위치(0 첫 화면 … 8 라인업), goal: 가야 할 특징
  let landed = 0, hop = null;                            // landed: 마지막으로 도착한 때, hop: 그림이 오면 건너뛸 특징
  let p = 0, goal = 0, tween = null, speed = 0, waited = 0, peek = 0, shown = -1, last = 0, live = true, next = 0;
  const jump = k => { hop = null; if (!calm.matches) snap(); opening = false; intro = CUT[0]; p = k; arrive(); dirty = true; };
  function go(k, fast, now) {
    k = clamp(k, 0, LAST); if (k === goal && !tween && !hop && Math.abs(p - k) < .001) return; goal = k; next = 0; hop = null; stock(k); mark(); if (k === LONG && !calm.matches && Math.abs(p - LONG) > .1) lit(1);
    if (calm.matches || fast && Math.abs(k - p) > 1.2) {  // 멀리 있는 특징을 고르면 앞 장면을 다 거치지 않고 겹쳐서 바뀝니다. 그 장면의 그림이 올 때까지는 지금 장면을 보여 줍니다
      tween = null; speed = 0; if (now || ready(k)) jump(k); else hop = {k, at: 0}; return;
    }
    if (intro < CUT[0] && k) { snap(); opening = false; intro = CUT[0]; }
    const a = p, b = k, n = Math.abs(b - a); let t = 0; for (let i = 0; i < LAST; i++) t += TIME[i] * Math.max(0, Math.min(Math.max(a, b), i + 1) - Math.max(Math.min(a, b), i)); if (n > 1.05) t *= .6; else if (b < a) t *= .85; t = Math.max(.55, t);
    tween = {a, b, v: speed * (b - a) > 0 ? clamp(speed * t, -n * 2.5, n * 2.5) : 0, t, at: 0};
  }
  function arrive() { landed = performance.now(); tween = null; speed = 0; waited = 0; if (goal === LONG) count(); if (goal >= WIND && goal < LAST) aim(goal); mark(); if (next) { const d = next; next = 0; setTimeout(() => turn(d), 220); } }
  function move(dt) {
    if (opening && intro < CUT[0]) { const t = clamp((began += dt) / 3.2); intro = CUT[0] * (t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2); dirty = true; }
    if (hop) { hop.at += dt; if (ready(hop.k) || hop.at > 4) jump(hop.k); return; }
    if (!tween) { const to = goal + peek; if (Math.abs(to - p) > .0005) { p += (to - p) * (1 - Math.exp(-dt * 12)); if (Math.abs(to - p) < .0006) p = to; dirty = true; } return; }
    const w = tween, u = clamp((w.at + dt * (next ? 1.7 : 1)) / w.t), u2 = u * u, u3 = u2 * u, n = clamp(w.a + w.v * (u3 - 2 * u2 + u) + (w.b - w.a) * (3 * u2 - 2 * u3), Math.min(w.a, w.b), Math.max(w.a, w.b));
    if (near(where(n))[1] > 3 && waited < 4) { waited += dt; return; }     // 그림이 아직 안 왔으면 건너뛰지 않고 잠깐 기다립니다
    waited = Math.max(0, waited - dt); w.at = u * w.t; speed = dt ? (n - p) / dt : 0; p = n; dirty = true;
    const i = Math.round(where(p)), s = Math.sign(w.b - w.a); for (let k = 1; k < 7; k++) { const im = shots[i + k * s]; if (im && !im.asked) { im.asked = 1; im.decode().catch(() => {}); } }
    if (u >= 1) { p = w.b; arrive(); }
  }
  function layout() {                                    // 글자는 화면 폭만큼, 노선은 정류장 간격만큼 함께 흐릅니다
    const key = p + (tween || hop ? 'm' : ''); if (key === shown) return; shown = key; ride.classList.toggle('there', !tween && !hop && Math.abs(p - goal) < .01);
    panels.forEach((e, i) => {
      if (!e) return; const d = i - p, n = Math.abs(d), way = AXIS[d > 0 ? i - 1 : i]; e.style.visibility = n < 1 ? 'visible' : 'hidden';
      e.style.transform = way === 'left' ? `translate3d(${(d * W).toFixed(1)}px,0,0)` : way === 'up' ? `translate3d(0,${(d * H * .9).toFixed(1)}px,0)` : way === 'down' ? `translate3d(0,${(-d * H * .9).toFixed(1)}px,0)` : '';
      if (i < LAST) e.style.opacity = clamp(way === 'zoom' ? 1 - n * 4 : way === 'left' && tall.matches ? 1.25 - n * 1.7 : 1.3 - n * 2.8).toFixed(3);
    });
    stage.style.setProperty('--shade', ((1 - ramp(p, LAST - 1, LAST - .7)) * (tall.matches ? 1 : 1 - .8 * (1 - ramp(Math.abs(p - PARTS), .1, .6))) * (1 - lens(p).e)).toFixed(3));
    if (ride.classList.contains('there') && NEXT[goal]) { $('span', more).textContent = NEXT[goal]; more.dataset.way = AXIS[goal] === 'left' ? 'left' : 'down'; }
    const pair = Math.abs(p - PAIR) < .06; grip.classList.toggle('on', pair); if (pair) hinge(); ride.classList.toggle('stormy', p > WIND - .1 && p < LAST - .9);
  }
  function mark() {
    stops.forEach(b => { if (+b.dataset.to === goal) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    panels.forEach((e, i) => { e?.toggleAttribute('inert', i !== goal); }); paper.toggleAttribute('inert', goal !== 1); more.disabled = goal === LAST; ride.dataset.at = goal;
  }
  function tick(now) {
    requestAnimationFrame(tick); const dt = Math.min(.06, (now - last) / 1000 || 0); last = now; if (!live || !W) return;
    move(dt); layout(); unroll(); draw(now, dt); flap(now); weather(dt);
  }

  // ── 스크롤, 손가락, 키보드 ──
  const top = () => ride.getBoundingClientRect().top + scrollY - y0, far = () => (scrollY - top()) / (innerHeight * STEP), seat = k => scrollTo({top: Math.round(top() + k * innerHeight * STEP), behavior: 'instant'});
  let set = true, way = 0, idle = 0;                     // set: 스크롤 자리가 지금 특징에 맞춰져 있음
  function settle() {                                    // 스크롤을 멈추면 남은 거리를 정리합니다. 화면이 고정돼 있어 눈에는 보이지 않습니다
    if (tween || hop || drag) { idle = setTimeout(settle, 200); return; } const r = far(); set = true; if (r < LAST && Math.abs(r - goal) > .004) seat(goal);
  }
  function read() {
    const r = far(), f = set || way > 0 ? GO : KEEP, b = set || way < 0 ? GO : KEEP; clearTimeout(idle); idle = setTimeout(settle, 650);
    if (r > goal + f && goal < LAST) { way = 1; set = false; go(clamp(Math.floor(r - f) + 1, goal + 1, LAST)); } else if (r < goal - b && goal > 0) { way = -1; set = false; go(clamp(Math.ceil(r + b) - 1, 0, goal - 1)); }
    if (!drag) peek = set && !calm.matches && !tween && !hop ? clamp((r - goal) / GO, goal ? -1 : 0, goal < LAST ? 1 : 0) * .07 : 0;
  }
  function turn(d, fast) { const k = goal + d; if (k < 0 || k > LAST) return; if ((tween || hop) && !fast) { if (goal !== PAIR || d !== Math.sign(tween ? tween.b - tween.a : goal - p)) next = d; return; } go(k); seat(k); set = true; }
  function pick(k) { go(k, true); seat(k); set = true; }
  addEventListener('scroll', read, {passive: true}); more.onclick = () => turn(1);
  let drag = null, side0 = 0;
  const inside = () => { const r = far(); return r > -.05 && r < LAST + .05; };
  stage.addEventListener('touchstart', e => { drag = e.touches.length === 1 && (!calm.matches || goal === PAIR) && inside() && !e.target.closest('.grip') ? {x: e.touches[0].clientX, y: e.touches[0].clientY, way: '', edge: goal === PAIR ? split ?? rest() : null} : null; }, {passive: true});
  stage.addEventListener('touchmove', e => {             // 어느 쪽으로 밀어도 한 번에 한 특징씩. 처음과 끝에서는 평소처럼 스크롤됩니다
    if (!drag || drag.way === 'free') return; const dx = drag.x - e.touches[0].clientX, dy = drag.y - e.touches[0].clientY; if (e.touches.length > 1) { drag.way = 'free'; peek = 0; return; }
    if (drag.edge !== null) {                            // 낮과 밤에서는 어디를 잡았든 조금이라도 옆으로 밀면 경계만 움직입니다. 엄지는 휘어 움직이므로, 거의 똑바로 길게 밀었을 때만 넘어갑니다
      const side = Math.abs(dx) > Math.abs(dy) * .45; if (!drag.way && calm.matches && !side) { drag.way = 'free'; return; }
      if (e.cancelable) e.preventDefault(); if (!drag.way && side && Math.abs(dx) > 6) { drag.way = 'edge'; drag.x -= dx; peek = 0; return; }
      if (drag.way === 'edge') turnTo(drag.edge - dx / W); else if (!drag.way) { drag.up = side ? 0 : dy; if (Math.abs(dy) > 90) leap(); } return;
    }
    const flat = Math.abs(dx) > Math.abs(dy), d = flat ? dx : dy, s = Math.sign(d); if (!drag.way) { if (!s) return; const k = goal + s; drag.way = flat || (k >= 0 && k <= LAST) ? 'step' : 'free'; if (drag.way === 'free') return; }
    if (e.cancelable) e.preventDefault(); if (drag.way !== 'step') return; const k = goal + s; if (k < 0 || k > LAST) return;
    if (!tween && !hop) peek = clamp(d / W * .3, -.09, .09); if (Math.abs(d) > 44) { drag.way = 'done'; peek = 0; turn(s); }
  }, {passive: false});
  const leap = () => { const d = Math.sign(drag.up || 0), on = tween ? Math.sign(tween.b - tween.a) : 1; drag.way = 'done'; if (d && !(d === on && performance.now() - landed < 600)) turn(d); };   // 막 도착했을 때 이어진 밀기는 넘기지 않습니다
  for (const n of ['touchend', 'touchcancel']) stage.addEventListener(n, () => { if (n === 'touchend' && drag && !drag.way && Math.abs(drag.up || 0) > 44) leap(); drag = null; peek = 0; }, {passive: true});
  grip.addEventListener('touchmove', e => { if (e.cancelable) e.preventDefault(); }, {passive: false});
  let pushed = 0, quiet = 0;                             // 트랙패드로 옆으로 밀 때: 한 번 미는 동작에 한 특징
  stage.addEventListener('wheel', e => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); const now = performance.now(); if (now - quiet > 160) pushed = 0; quiet = now; if (pushed === Infinity) return; pushed += e.deltaX; if (Math.abs(pushed) > 60) { turn(Math.sign(pushed)); pushed = Infinity; } }, {passive: false});
  addEventListener('keydown', e => { if (!inside() || e.target.closest('.grip,input,textarea') || e.altKey || e.ctrlKey || e.metaKey) return; if (e.key === ' ' && e.target.closest('a,button,summary')) return; const d = {ArrowRight: 1, ArrowDown: 1, PageDown: 1, ' ': e.shiftKey ? -1 : 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1}[e.key]; if (d && goal + d >= 0 && goal + d <= LAST) { e.preventDefault(); turn(d); } });
  stops.forEach(b => { b.onclick = () => { menu.open = false; pick(+b.dataset.to); }; }); $('.name').onclick = e => { e.preventDefault(); pick(0); };
  menu.addEventListener('toggle', () => { if (menu.open) { line(CUT); dark(); put(); } });   // 메뉴를 열면 특징마다 첫 그림을 먼저 받아, 고르는 즉시 바뀌게 합니다
  addEventListener('pointerdown', e => { if (menu.open && !menu.contains(e.target)) menu.open = false; }); menu.addEventListener('keydown', e => { if (e.key === 'Escape') { menu.open = false; $('summary', menu).focus(); } });

  // ── 낮과 밤 손잡이 ──
  const hinge = () => { const b = split ?? rest(); grip.style.left = b * 100 + '%'; const v = Math.round(b * 100); grip.setAttribute('aria-valuenow', v); grip.setAttribute('aria-valuetext', `한낮 ${v}%, 한밤 ${100 - v}%`); }, turnTo = v => { split = clamp(v, .04, .96); hinge(); dirty = true; };
  grip.addEventListener('pointerdown', e => { grip.setPointerCapture(e.pointerId); side0 = e.clientX - grip.getBoundingClientRect().left - grip.offsetWidth / 2; e.preventDefault(); grip.classList.add('held'); if (e.pointerType !== 'touch') grip.focus({preventScroll: true}); });
  for (const n of ['keydown', 'blur']) grip.addEventListener(n, () => grip.classList.remove('held'));   // 테두리는 키보드로 옮길 때만 보입니다
  grip.addEventListener('pointermove', e => { if (grip.hasPointerCapture(e.pointerId)) turnTo((e.clientX - side0) / W); });
  grip.addEventListener('keydown', e => { const d = {ArrowRight: .03, ArrowUp: .03, ArrowLeft: -.03, ArrowDown: -.03}[e.key]; if (d) { e.preventDefault(); turnTo((split ?? rest()) + d); } });

  // ── 35일: 도착하면 하루씩 켜집니다 ──
  const ticks = $('.ticks'), figure = $('.days b'); ticks.innerHTML = '<i class="lit"></i>'.repeat(35); let run = 0;
  const flow = t => { ticks.style.transform = t < 1 ? `translateX(${((1 - t) ** 2 * W * .6).toFixed(1)}px)` : ''; };     // 하루하루가 옆에서 흘러 들어옵니다
  const lit = n => { figure.textContent = n; [...ticks.children].forEach((t, i) => t.classList.toggle('lit', i < n)); };
  function count() { cancelAnimationFrame(run); if (calm.matches) return lit(35); const t0 = performance.now(), f = now => { const t = clamp((now - t0) / 1700); flow(t); lit(Math.max(1, Math.round(35 * (1 - (1 - t) ** 2)))); if (t < 1) run = requestAnimationFrame(f); }; lit(1); run = requestAnimationFrame(f); }
  const say = () => { hold.textContent = still ? '움직임 보기' : '움직임 멈추기'; }; say(); hold.onclick = () => { still = !still; dirty = true; say(); };

  // ── 라인업 ──
  const NOTE = ['화면 1면. 태양광 패널과 지주를 갖춘 기본형입니다.', '화면 2면. 노선이 많은 정류장에 맞습니다.', '화면 1면. 본체는 쉘터 기둥에, 태양광 패널은 주로 쉘터 지붕 위에 설치합니다.', '화면 2면. 노선이 많은 쉘터에 맞고, 패널은 주로 지붕 위에 설치합니다.'];
  const models = $$('.models img'), sets = $$('.sets div').map(d => $$('button', d)), sel = [0, 0], note = $('.choose p');
  function put() { models.forEach(im => { const src = `assets/lineup-${im.dataset.line}-${tall.matches ? 'mo' : 'pc'}.webp`; if (im.want === src) return; im.want = src; pull(src, ok => { if (ok && im.want === src) im.src = src; }); }); }
  const show = () => { const k = sel[0] * 2 + sel[1]; note.textContent = NOTE[k]; sets.forEach((s, a) => s.forEach((b, i) => b.setAttribute('aria-pressed', i === sel[a]))); models.forEach((m, i) => { m.classList.toggle('on', i === k); m.setAttribute('aria-hidden', i !== k); }); };
  sets.forEach((s, a) => s.forEach((b, i) => { b.onclick = () => { sel[a] = i; show(); }; })); show();

  // ── 크기와 시작 ──
  function size() {
    const w = stage.clientWidth, h = stage.clientHeight; if (w === W && h === H) return; const k = goal, turned = W && w !== W; W = w; H = h; dpr = Math.min(devicePixelRatio || 1, 2, Math.max(1, 1920 / W)); y0 = parseFloat(getComputedStyle(stage).top) || 0;
    film.width = W * dpr; film.height = H * dpr; const d = Math.min(devicePixelRatio || 1, 1.5); sky.width = W * d; sky.height = H * d; sg.setTransform(d, 0, 0, d, 0, 0); wet = false;
    AH = W * 4 / 3; PH = paper.offsetHeight; READ = Math.max(0, PH - H); fit();
    if (side !== dir()) { side = dir(); shots = []; asked = new Set(); queue = []; winds = {}; night = null; stock(goal); }
    if (turned) seat(k); shown = -1; dirty = true; if (!tween) { lead(); if (goal >= WIND && goal < LAST) aim(goal); }
  }
  let opening = false, began = 0; new ResizeObserver(size).observe(stage); size(); new IntersectionObserver(e => { live = e[e.length - 1].isIntersecting; }).observe(stage);
  mark(); const start = far(); if (start > GO) { intro = CUT[0]; go(clamp(Math.round(start), 0, LAST), true, true); }
  else if (calm.matches) intro = CUT[0];
  else { const t0 = performance.now(), wait = () => { if (goal) return; if (shots.slice(0, 61).filter(Boolean).length > 58 || performance.now() - t0 > 6000) opening = true; else setTimeout(wait, 80); }; wait(); }
  document.fonts?.ready.then(() => { lead(); if (goal >= WIND && goal < LAST) aim(goal); });
  requestAnimationFrame(tick);
  window.__p = {get p() { return p; }, get goal() { return goal; }, get at() { return where(p); }, get moving() { return !!tween || opening && intro < CUT[0]; }, get split() { return split ?? rest(); }, get gap() { return near(where(p))[1]; }, CUT, road, turn, pick, img: () => near(where(p))[0]?.src, got: () => shots.filter(Boolean).length};
})();
