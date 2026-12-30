// ECOBIT 제품 특징 페이지. 스크롤을 붙잡지 않고, 화면에 들어온 장면만 한 번 재생하며 나머지는 방문자가 직접 고릅니다.
(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2, pad = i => String(i).padStart(3, '0');
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), tall = matchMedia('(max-aspect-ratio: 9/10)');
  const dir = () => tall.matches ? 'mo/' : 'pc/', seq = (n, a, b) => { const q = []; for (let i = a; i <= b; i++) q.push(n + '_' + pad(i)); return q; };

  // 그림 한 장 받기: 받지 못하면 잠시 뒤 세 번까지 다시 받습니다
  const pull = (src, done, tries = 0) => {
    const im = new Image(); im.onload = () => done?.(im);
    im.onerror = () => { if (tries < 3) setTimeout(() => pull(src, done, tries + 1), 300 * 2 ** tries); else done?.(null); }; im.src = src;
  };

  const put = (el, src) => { el.want = src; pull(src, im => { if (im && el.want === src) el.src = src; }); };

  // ── 연속 그림 ── at: 지금 위치(그림 번호), to(): 그 위치까지 재생. 재생 중에 다시 부르면 그 자리에서 이어집니다
  class Film {
    constructor(name, files, focus) {
      this.c = $(`[data-film=${name}]`); this.g = this.c.getContext('2d'); this.files = files; this.focus = focus; this.at = 0; this.im = []; this.side = '';
      new ResizeObserver(() => { this.size(); this.draw(); }).observe(this.c);
    }
    size() {
      const w = this.c.clientWidth, d = Math.min(devicePixelRatio || 1, 2, Math.max(1, 1920 / w));
      this.w = w; this.h = this.c.clientHeight; this.d = d; this.c.width = w * d; this.c.height = this.h * d;
    }
    load(first = 0) {                                    // 먼저 볼 그림, 성긴 그림, 나머지 순서로 받습니다
      if (this.side === dir()) return this.ready;
      const side = this.side = dir(), list = this.im = [], n = this.files.length, order = [first];
      for (const s of [8, 4, 2, 1]) for (let i = 0; i < n; i += s) if (!order.includes(i)) order.push(i);
      let left = n;
      return this.ready = new Promise(done => {
        const next = () => {
          const i = order.shift(); if (i === undefined || this.side !== side) return;
          pull(side + this.files[i] + '.webp', im => {
            if (this.side !== side) return;
            if (im) { list[i] = im; if (Math.abs(i - this.at) < 9) this.draw(); }
            if (!--left) done(); next();
          });
        };
        for (let k = 0; k < 8; k++) next();
      });
    }
    near(i) {
      i = clamp(Math.round(i), 0, this.files.length - 1);
      for (let d = 0; d < this.files.length; d++) { if (this.im[i - d]) return this.im[i - d]; if (this.im[i + d]) return this.im[i + d]; }
    }
    place(im) {
      const s = Math.max(this.w / im.naturalWidth, this.h / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s, [x, y] = this.focus[tall.matches ? 1 : 0];
      return [(this.w - w) * x, (this.h - h) * y, w, h];
    }
    paint(im, a = 1) {
      if (!im || !this.w || !im.naturalWidth) return; const g = this.g;
      g.setTransform(this.d, 0, 0, this.d, 0, 0); g.globalAlpha = a; g.drawImage(im, ...this.place(im)); g.globalAlpha = 1;
    }
    draw() { this.paint(this.near(this.at)); this.after?.(); }
    spot([x, y]) { const im = this.near(this.at); if (!im) return null; const [l, t, w, h] = this.place(im); return [l + x * w, t + y * h]; }
    to(goal, ms, each) {
      cancelAnimationFrame(this.run); const from = this.at, t0 = performance.now();
      if (calm.matches || !ms || from === goal) { this.at = goal; this.draw(); each?.(1); return Promise.resolve(); }
      return new Promise(done => {
        const f = now => {
          const t = clamp((now - t0) / ms); this.at = mix(from, goal, ease(t));
          for (let k = 1; k < 6; k++) { const im = this.im[Math.round(this.at) + k * Math.sign(goal - from)]; if (im && !im.asked) { im.asked = 1; im.decode().catch(() => {}); } }
          this.draw(); each?.(t); if (t < 1) this.run = requestAnimationFrame(f); else done();
        };
        this.run = requestAnimationFrame(f);
      });
    }
  }
  // 가까워지면 받고(near), 절반쯤 보이면 재생합니다(seen). 둘 다 한 번만 일어납니다
  const watch = (el, fn, o) => { const io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { io.disconnect(); fn(); } }, o); io.observe(el); };
  const near = (el, fn) => watch(el, fn, {rootMargin: '120% 0px'}), seen = (el, fn, t = .5) => watch(el, fn, {threshold: t});

  // ── 첫 화면: 해가 뜨고 정류장의 안내기까지 ──
  const hero = new Film('hero', seq('d', 0, 60), [[.6, .5], [.5, .3]]);
  if (calm.matches) { hero.at = 60; hero.load(60); }
  else Promise.race([hero.load(0), new Promise(r => setTimeout(r, 6000))]).then(() => hero.to(60, 3200));

  // ── 낮과 밤 ──
  const pair = $('.compare'), bar = $('input', pair), REST = () => tall.matches ? 49 : 67.5;
  const pictures = () => $$('img', pair).forEach(im => put(im, dir() + im.dataset.src + '.webp'));
  const split = v => { pair.style.setProperty('--at', v + '%'); bar.value = v; bar.setAttribute('aria-valuetext', `한낮 ${Math.round(v)}%, 한밤 ${Math.round(100 - v)}%`); };
  let held = false; bar.addEventListener('input', () => { held = true; split(+bar.value); }); split(REST()); near(pair, pictures);
  seen(pair, () => {                                     // 손잡이를 한 번 흔들어 움직일 수 있다는 것을 알립니다
    if (calm.matches) return; const t0 = performance.now();
    const f = now => { if (held) return; const t = clamp((now - t0) / 2600); split(REST() + Math.sin(t * Math.PI * 2) * 13 * (1 - t * .3)); if (t < 1) requestAnimationFrame(f); else split(REST()); };
    requestAnimationFrame(f);
  }, .6);

  // ── 구조 ── 표시 자리는 렌더한 그림 속 비율입니다
  const inside = new Film('inside', seq('x', 0, 100), [[.5, .5], [.5, .32]]), room = $('#inside'), wires = $('.wires'), rows = $$('li', room), toggle = $('.pill');
  const MARK = [[[.2777, .3129], [.4182, .5093], [.4735, .7987]], [[.2928, .2368], [.4917, .3250], [.5651, .4560]]];
  inside.after = () => {
    const wide = !tall.matches, q = MARK[wide ? 0 : 1].map(m => inside.spot(m)); if (!q[0]) return;
    const H = inside.h, ys = wide ? q.map((p, i) => mix(p[1], H * [.24, .5, .76][i], .5)) : [.68, .76, .84].map(v => v * H);
    const html = q.map(([x, y], i) => {
      const r = rows[i], l = r.offsetLeft, Y = ys[i]; r.style.top = Y + 'px';
      const d = wide ? `M${x} ${y}L${Math.min(l - 60, x + Math.abs(Y - y) + 40)} ${Y}H${l - 18}` : x > l + r.offsetWidth + 24 ? `M${x} ${y}V${Y}H${l + r.offsetWidth + 12}` : `M${x} ${y}V${Y - r.offsetHeight / 2 - 5}`;
      return `<g><path pathLength="1" d="${d}"/><circle cx="${x}" cy="${y}" r="5"/></g>`;
    }).join('');
    if (html !== inside.html) wires.innerHTML = inside.html = html;
  };
  let open = false;
  const part = v => {
    open = v; toggle.textContent = v ? '다시 합치기' : '펼쳐 보기'; toggle.setAttribute('aria-pressed', v); if (!v) room.classList.remove('open');
    return inside.to(v ? 100 : 0, v ? 2700 : 1700).then(() => { if (open) room.classList.add('open'); });
  };
  let touched = false; toggle.onclick = () => { touched = true; part(!open); };
  near(room, () => inside.load(calm.matches ? 100 : 0)); seen(room, () => { if (calm.matches) part(true); else inside.load().then(() => { if (!touched) part(true); }); }, .55);

  // ── 내구성 ── 세 자리 사이를 카메라가 오가고, 멈춘 동안에는 바람만 반복됩니다
  const road = []; for (let i = 300; i <= 600; i += 2) road.push(i % 6 ? 'm_' + i : 's_' + pad(i / 6));
  const storm = new Film('storm', road, [[.5, .5], [.5, .2]]), view = $('.view'), sky = $('.sky'), sg = sky.getContext('2d'), point = $('.point'), picks = $$('.picks button'), STOP = [0, 75, 150];
  const SPOT = [[[.6771, .6279], [.5474, .5772], [.5397, .6306]], [[.5005, .4541], [.2762, .3734], [.3038, .4143]]];
  const winds = [[], [], []]; let chosen = 0, moving = false, still = calm.matches, visible = false, blown = 0, sway = 0, last = 0;
  const gust = i => { if (winds[i].side === dir()) return; const q = winds[i] = []; q.side = dir(); q.got = 0; seq('abc'[i], 0, 24).forEach((f, k) => pull(q.side + f + '.webp', im => { if (im) { q[k] = im; q.got++; } })); };
  storm.after = () => {                                  // 이름에서 제품의 그 자리까지 잇는 선
    const p = storm.spot(SPOT[tall.matches ? 1 : 0][chosen]); if (!p) return; const [x, y] = p, line = $('path', point);
    $('g', point).setAttribute('transform', `translate(${x} ${y})`);
    if (tall.matches) { line.setAttribute('d', ''); return; }
    const v = view.getBoundingClientRect(), b = picks[chosen].getBoundingClientRect(), l = b.right - v.left + 22, h = (b.top + b.bottom) / 2 - v.top;
    const k = Math.max(l + 24, x - 34 - Math.abs(y - h) * .55), r = Math.hypot(x - k, y - h) || 1;
    line.setAttribute('d', `M${l} ${h}H${k}L${x - (x - k) / r * 17} ${y - (y - h) / r * 17}`);
  };
  const pick = i => {
    if (i === chosen) return; const far = Math.abs(STOP[i] - storm.at) / 75; chosen = i; moving = true; point.classList.remove('on');
    picks.forEach((b, n) => b.setAttribute('aria-pressed', n === i)); gust(i);
    storm.to(STOP[i], 700 + far * 1150).then(() => { if (chosen === i) { moving = false; storm.draw(); point.classList.add('on'); } });
  };
  picks.forEach((b, i) => { b.onclick = () => pick(i); });
  const drops = Array.from({length: 130}, () => [Math.random(), Math.random(), .5 + Math.random() * .5]);
  function weather(dt) {                                 // 비는 비스듬한 선, 눈은 점
    const w = view.clientWidth, h = view.clientHeight, d = Math.min(devicePixelRatio || 1, 1.5), W = Math.round(w * d), H = Math.round(h * d);
    if (sky.width !== W || sky.height !== H) { sky.width = W; sky.height = H; }
    const snow = clamp((storm.at - 105) / 30), n = w < 700 ? 70 : 130; sg.setTransform(d, 0, 0, d, 0, 0); sg.clearRect(0, 0, w, h);
    for (let i = 0; i < n; i++) {
      const p = drops[i], v = p[2]; p[1] += dt * mix(1.9, .16, snow) * v; p[0] += dt * mix(.5, .13, snow) * v;
      if (p[1] > 1.05) { p[1] = -.05; p[0] = Math.random() * 1.2 - .2; } if (p[0] > 1.05) p[0] = -.05;
      const x = p[0] * w, y = p[1] * h;
      if (snow < 1) { sg.globalAlpha = (1 - snow) * .34 * v; sg.strokeStyle = '#e6eef7'; sg.lineWidth = 1.1; sg.beginPath(); sg.moveTo(x, y); sg.lineTo(x - 7 * v, y - 26 * v); sg.stroke(); }
      if (snow > 0) { sg.globalAlpha = snow * .85 * v; sg.fillStyle = '#fff'; sg.beginPath(); sg.arc(x, y, 1 + v * 2, 0, 7); sg.fill(); }
    }
    sg.globalAlpha = 1;
  }
  function blow(now) {
    if (!visible) return; requestAnimationFrame(blow); const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; if (still) return;
    const q = winds[chosen], full = q.got === 25; sway = clamp(sway + (!moving && full ? dt / .3 : -dt / .2));
    if (!moving && full) { blown = (blown + dt * 8.5) % 25; const i = Math.floor(blown); storm.paint(storm.near(storm.at)); storm.paint(q[i], sway); storm.paint(q[(i + 1) % 25], sway * (blown - i)); }
    weather(dt);
  }
  near(view, () => { storm.load(); gust(0); }); seen(view, () => { point.classList.add('on'); storm.draw(); }, .4);
  new IntersectionObserver(e => { const v = e[e.length - 1].isIntersecting; if (v && !visible) { visible = true; last = performance.now(); requestAnimationFrame(blow); } visible = v; }).observe(view);
  const hold = $('.hold'), say = () => { hold.textContent = still ? '움직임 보기' : '움직임 멈추기'; }; say(); hold.onclick = () => { still = !still; say(); };

  // ── 35일 ── 밤 정류장으로 물러나는 동안 하루씩 켜집니다
  const days = new Film('days', seq('n', 0, 30), [[.6, .5], [.5, .25]]), ticks = $('.ticks'), figure = $('.days b');
  ticks.innerHTML = '<i class="lit"></i>'.repeat(35);
  const count = n => { figure.textContent = n; [...ticks.children].forEach((t, i) => t.classList.toggle('lit', i < n)); };
  near($('#days'), () => { if (calm.matches) days.at = 30; days.load(days.at); });
  seen($('#days'), () => { if (calm.matches) return; count(1); days.load().then(() => days.to(30, 3000, t => count(Math.max(1, Math.round(35 * (1 - (1 - t) ** 2)))))); }, .5);

  // ── 라인업 ──
  const NOTE = ['화면 1면. 태양광 패널과 지주를 갖춘 기본형입니다.', '화면 2면. 노선이 많은 정류장에 맞습니다.', '화면 1면. 쉘터 기둥에 본체만 부착합니다.', '화면 2면. 노선이 많은 쉘터에 맞습니다.'];
  const models = $$('.models img'), sets = $$('.sets div').map(d => $$('button', d)), sel = [0, 0], note = $('.choose p');
  const lines = () => models.forEach(im => put(im, `assets/lineup-${im.dataset.line}-${tall.matches ? 'mo' : 'pc'}.webp`));
  const show = () => {
    const k = sel[0] * 2 + sel[1]; note.textContent = NOTE[k]; sets.forEach((s, a) => s.forEach((b, i) => b.setAttribute('aria-pressed', i === sel[a])));
    models.forEach((m, i) => { m.classList.toggle('on', i === k); m.setAttribute('aria-hidden', i !== k); });
  };
  sets.forEach((s, a) => s.forEach((b, i) => { b.onclick = () => { sel[a] = i; show(); }; })); show(); near($('#lineup'), lines);

  // ── 지금 보고 있는 특징을 메뉴에 표시 ──
  const links = $$('.links a'), parts = links.map(a => $(a.hash));
  const mark = () => {
    let k = -1; parts.forEach((p, i) => { if (p.getBoundingClientRect().top < innerHeight * .45) k = i; });
    links.forEach((a, i) => {
      if (i !== k) return a.removeAttribute('aria-current'); if (a.hasAttribute('aria-current')) return;
      a.setAttribute('aria-current', 'true'); const b = a.parentElement; b.scrollTo({left: a.offsetLeft - b.offsetLeft - b.clientWidth / 2 + a.offsetWidth / 2});
    });
  };
  addEventListener('scroll', mark, {passive: true}); mark();

  // 화면을 돌리면 방향에 맞는 그림으로 바꿉니다
  tall.addEventListener('change', () => {
    for (const f of [hero, inside, storm, days]) if (f.side) f.load(Math.round(f.at));
    if (winds[0].side) gust(chosen); if ($('img', pair).want) pictures(); if (!held) split(REST()); if (models[0].want) lines();
  });
  document.fonts?.ready.then(() => { inside.draw(); storm.draw(); });
  window.__p = {hero, inside, storm, days, pick, get open() { return open; }, get moving() { return moving; }, get chosen() { return chosen; }};
})();
