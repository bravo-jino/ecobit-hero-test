(() => {
  const ecobitStory = "<section class=\"ebh\" data-ecobit aria-label=\"ECOBIT 버스정보안내기\">\n  <div class=\"ebh-stage\">\n    <div class=\"ebh-world\" aria-hidden=\"true\">\n      <img data-world-src=\"assets/ecobit-overhead-road-v8.webp\" alt=\"\" decoding=\"async\" fetchpriority=\"high\">\n      <span class=\"ebh-mist\"><i></i><i></i></span>\n      <img class=\"ebh-opening\" src=\"assets/01-wait.webp\" alt=\"\" decoding=\"async\" fetchpriority=\"high\">\n      <span class=\"ebh-dawn\"></span>\n      <span class=\"ebh-sunlight\"></span>\n      <span class=\"ebh-warmth\"></span>\n      <canvas class=\"ebh-seq\"></canvas>\n      <canvas class=\"ebh-reel\"></canvas>\n      <canvas class=\"ebh-weather\"></canvas>\n      <span class=\"ebh-seq-shade\"></span>\n    </div>\n    <div class=\"ebh-scenes\">\n      <article class=\"ebh-scene ebh-wait\" aria-labelledby=\"ebh-wait\">\n        <div class=\"ebh-visual\"><img src=\"assets/01-wait.webp\" alt=\"\" fetchpriority=\"high\" decoding=\"async\"></div>\n        <div class=\"ebh-copy\">\n          <p class=\"ebh-tag\">정류장</p>\n          <h1 id=\"ebh-wait\">버스는<br>언제 올까요?</h1>\n          <p class=\"ebh-description\">정류장에서의 1분은 유난히 깁니다.</p>\n        </div>\n      </article>\n      <article class=\"ebh-scene ebh-gap\" aria-labelledby=\"ebh-gap\">\n        <div class=\"ebh-visual\"><img data-src=\"assets/02-bus-v8.webp\" alt=\"흐린 아침, 정류장으로 들어오는 버스\" decoding=\"async\"></div>\n        <div class=\"ebh-copy\">\n          <p class=\"ebh-tag\">버스정보안내기</p>\n          <h2 id=\"ebh-gap\">도착 시간을 알면 기다림이 달라집니다</h2>\n          <p class=\"ebh-description\">안내기가 알려주는 도착 시각에 맞춰<br class=\"ebh-desktop\"> 시민은 다음 이동을 준비합니다.</p>\n        </div>\n      </article>\n      <article class=\"ebh-scene ebh-limit\" aria-labelledby=\"ebh-limit\">\n        <div class=\"ebh-visual\"><img data-src=\"assets/ecobit-overhead-road-v8.webp\" alt=\"도시 정류장에서 굴착 현장과 전기 공사, 농촌 정류장으로 이어지는 길\" decoding=\"async\"></div>\n        <div class=\"ebh-copy\">\n          <p class=\"ebh-tag\">설치의 한계</p>\n          <h2 id=\"ebh-limit\">하지만 모든 곳에<br>설치할 수는 없습니다</h2>\n          <p class=\"ebh-description\">버스정보안내기를 세우려면 전기를 끌어와야 합니다.<br class=\"ebh-desktop\"> 그럴 수 없는 정류장도 있습니다.</p>\n        </div>\n      </article>\n      <article class=\"ebh-scene ebh-grid\" aria-labelledby=\"ebh-grid\">\n        <div class=\"ebh-visual\"><img data-src=\"assets/03-dig-v8.webp\" alt=\"보도를 파고 관로를 묻는 굴착기\" decoding=\"async\"></div>\n        <div class=\"ebh-copy\">\n          <p class=\"ebh-tag\">굴착과 전기 공사</p>\n          <h2 id=\"ebh-grid\">땅을 팔 수 없는 정류장</h2>\n          <p class=\"ebh-description\">지하 매설물이나 좁은 보도 때문에 굴착이 어려운 곳이 있습니다.<br>전기 공사에는 감전 위험도 따릅니다.</p>\n        </div>\n      </article>\n      <article class=\"ebh-scene ebh-read\" aria-labelledby=\"ebh-read\">\n        <div class=\"ebh-visual\"><img data-src=\"assets/05-village-v8.webp\" alt=\"해 뜨는 농촌 정류장에서 버스를 기다리는 어르신\" decoding=\"async\"></div>\n        <div class=\"ebh-copy\">\n          <p class=\"ebh-tag\">농어촌 마을</p>\n          <h2 id=\"ebh-read\">전기를 끌어오기 어려운 정류장</h2>\n          <p class=\"ebh-description\">안내기가 없는 이곳에서는<br class=\"ebh-desktop\"> 오늘도 버스가 올 길을 바라봅니다.</p>\n        </div>\n      </article>\n      <article class=\"ebh-scene ebh-solar\" aria-labelledby=\"ebh-solar\">\n        <div class=\"ebh-visual\"><img data-src=\"seq/pc/d_000.webp?v=3\" alt=\"농촌 정류장 너머 산등성이 위로 떠오르는 태양\" decoding=\"async\"></div>\n        <div class=\"ebh-copy\">\n          <p class=\"ebh-tag\">태양광 독립 전원</p>\n          <h2 id=\"ebh-solar\">그래서 우리는 하늘을 봤습니다</h2>\n          <p class=\"ebh-description\">정류장에도 닿는 햇빛을<br class=\"ebh-desktop\"> 버스 도착 정보를 전하는 에너지로.</p>\n        </div>\n      </article>\n      <article class=\"ebh-scene ebh-field\" aria-labelledby=\"ebh-field\">\n        <div class=\"ebh-visual\"><img data-src=\"seq/pc/d_060.webp?v=3\" alt=\"농촌 정류장에 설치된 태양광 버스정보안내기 ECOBIT\" decoding=\"async\"></div>\n        <div class=\"ebh-real\">\n          <figure>\n            <img data-src=\"assets/ecobit-install.webp\" alt=\"버스가 도착한 정류장에 설치된 ECOBIT 안내기\" decoding=\"async\">\n            <figcaption>실제 설치 사례</figcaption>\n          </figure>\n        </div>\n        <div class=\"ebh-copy\">\n          <p class=\"ebh-tag\">태양광 버스정보안내기</p>\n          <h2 id=\"ebh-field\" class=\"ebh-bi-heading\"><img data-src=\"assets/ecobit-mark.webp\" class=\"ebh-bi\" width=\"361\" height=\"181\" alt=\"ECOBIT\" decoding=\"async\"></h2>\n          <p class=\"ebh-answer\">전기를 끌어오는 굴착도,<br> 전기 공사도 없이 설치합니다.</p>\n          <p class=\"ebh-description\">외부 전력 없이 태양광으로 운영하고<br class=\"ebh-desktop\"> 저전력 전자종이로 도착 정보를 전합니다.</p>\n        </div>\n      </article>\n      <article class=\"ebh-scene ebh-display\" aria-labelledby=\"ebh-display\">\n        <div class=\"ebh-visual\"><img data-src=\"seq/pc/d_120.webp?v=3\" alt=\"노선 번호와 도착 예정 시간을 표시한 전자종이 안내 화면. 왼쪽은 한낮, 오른쪽은 한밤\" decoding=\"async\"><img class=\"ebh-half\" data-src=\"seq/pc/n_000.webp\" alt=\"\" decoding=\"async\"></div>\n        <div class=\"ebh-split\" aria-hidden=\"true\">\n          <span class=\"ebh-split-noon\">☀ 한낮</span><span class=\"ebh-split-grip\"><svg width=\"22\" height=\"14\" viewBox=\"0 0 22 14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 2 2 7l5 5M15 2l5 5-5 5\"/></svg></span><span class=\"ebh-split-night\">☾ 한밤</span>\n        </div>\n        <div class=\"ebh-copy\">\n          <p class=\"ebh-tag\">저전력 전자종이</p>\n          <h2 id=\"ebh-display\">한낮에도, 한밤에도 선명하게</h2>\n          <p class=\"ebh-description\">낮에는 햇빛 아래서도, 밤에는 화면 조명으로.<br class=\"ebh-desktop\"> 노선 번호와 도착 시간을 한눈에 확인하세요.</p>\n        </div>\n      </article>\n      <article class=\"ebh-scene ebh-inside\" aria-labelledby=\"ebh-inside\">\n        <div class=\"ebh-visual\"><img data-src=\"seq/pc/x_000.webp?v=1\" data-src-mo=\"seq/mo/x_000.webp?v=1\" alt=\"파란 옆면과 흰 테두리의 ECOBIT 전자종이 안내기\" decoding=\"async\"></div>\n        <div class=\"ebh-layers\" aria-hidden=\"true\"><svg></svg></div>\n        <div class=\"ebh-copy\">\n          <p class=\"ebh-tag\" lang=\"en\">Inside ECOBIT</p>\n          <h2 id=\"ebh-inside\">화면 하나를 이루는 세 가지</h2>\n        </div>\n        <ul class=\"ebh-parts\">\n          <li><i aria-hidden=\"true\">1</i><span lang=\"en\">E-Paper Display</span><b>전자종이 디스플레이</b></li>\n          <li><i aria-hidden=\"true\">2</i><span lang=\"en\">Front Light</span><b>프론트라이트</b></li>\n          <li><i aria-hidden=\"true\">3</i><span lang=\"en\">Base Glass</span><b>강화 유리</b></li>\n        </ul>\n      </article>\n      <article class=\"ebh-scene ebh-operations\" aria-labelledby=\"ebh-operations\">\n        <div class=\"ebh-visual\"><img data-src=\"seq/pc/n_030.webp?v=3\" alt=\"별이 뜬 밤, 화면 조명을 켠 ECOBIT\" decoding=\"async\"></div>\n        <div class=\"ebh-copy\">\n          <p class=\"ebh-tag\">초저전력 운영 · 1단 기준</p>\n          <h2 id=\"ebh-operations\" class=\"ebh-duration\" aria-label=\"최대 35일\"><span aria-hidden=\"true\">최대 <strong data-ebh-days>35</strong>일</span></h2>\n          <p class=\"ebh-description\">태양광으로 배터리를 다시 충전하지 못해도<br class=\"ebh-desktop\"> 운영을 이어갑니다.</p>\n        </div>\n      </article>\n      <article class=\"ebh-scene ebh-storm\" aria-labelledby=\"ebh-wind\">\n        <div class=\"ebh-visual\"><img data-src=\"seq/pc/s_050.webp?v=2\" alt=\"강풍에 벼가 눕는 빗속에서도 곧게 서 있는 ECOBIT 폴 하단\" decoding=\"async\"></div>\n        <div class=\"ebh-copy\">\n          <p class=\"ebh-tag\" lang=\"en\">Wind Load Design</p>\n          <h2 id=\"ebh-wind\">내풍압 설계</h2>\n        </div>\n      </article>\n      <article class=\"ebh-scene ebh-storm\" aria-labelledby=\"ebh-ip\">\n        <div class=\"ebh-visual\"><img data-src=\"seq/pc/s_075.webp?v=2\" alt=\"빗방울이 맺힌 ECOBIT 전자종이 디스플레이\" decoding=\"async\"></div>\n        <div class=\"ebh-copy\">\n          <p class=\"ebh-tag\" lang=\"en\">Water &amp; Dust Protection</p>\n          <h2 id=\"ebh-ip\">IP65 등급 방수·방진</h2>\n        </div>\n      </article>\n      <article class=\"ebh-scene ebh-storm\" aria-labelledby=\"ebh-rust\">\n        <div class=\"ebh-visual\"><img data-src=\"seq/pc/s_100.webp?v=2\" alt=\"눈 덮인 들판을 배경으로 한 ECOBIT 태양광 패널\" decoding=\"async\"></div>\n        <div class=\"ebh-copy\">\n          <p class=\"ebh-tag\" lang=\"en\">Corrosion-Resistant Material</p>\n          <h2 id=\"ebh-rust\">내부식성 소재</h2>\n        </div>\n      </article>\n      <article class=\"ebh-scene ebh-lineup\" aria-labelledby=\"ebh-lineup\">\n        <div class=\"ebh-models\">\n          <img data-src=\"assets/lineup-single-pc.webp?v=1\" data-src-mo=\"assets/lineup-single-mo.webp?v=1\" class=\"ebh-on\" alt=\"폴형 1단 ECOBIT\" decoding=\"async\">\n          <img data-src=\"assets/lineup-double-pc.webp?v=1\" data-src-mo=\"assets/lineup-double-mo.webp?v=1\" alt=\"화면이 두 면인 폴형 2단 ECOBIT\" decoding=\"async\">\n          <img data-src=\"assets/lineup-shelter-pc.webp?v=2\" data-src-mo=\"assets/lineup-shelter-mo.webp?v=2\" alt=\"버스 쉘터 기둥에 부착한 쉘터형 1단 ECOBIT\" decoding=\"async\">\n          <img data-src=\"assets/lineup-shelter2-pc.webp?v=1\" data-src-mo=\"assets/lineup-shelter2-mo.webp?v=1\" alt=\"버스 쉘터 기둥에 부착한, 화면이 두 면인 쉘터형 2단 ECOBIT\" decoding=\"async\">\n        </div>\n        <div class=\"ebh-copy\">\n          <p class=\"ebh-tag\" lang=\"en\">ECOBIT Lineup</p>\n          <h2 id=\"ebh-lineup\" tabindex=\"-1\">정류장에 맞춰 고르세요</h2>\n          <div class=\"ebh-kinds\">\n            <div class=\"ebh-pick\" role=\"group\" aria-label=\"설치 방식\">\n              <button type=\"button\" aria-pressed=\"true\">폴형</button>\n              <button type=\"button\" aria-pressed=\"false\">쉘터형</button>\n            </div>\n            <div class=\"ebh-pick\" role=\"group\" aria-label=\"화면 단수\">\n              <button type=\"button\" aria-pressed=\"true\">1단</button>\n              <button type=\"button\" aria-pressed=\"false\">2단</button>\n            </div>\n            <div class=\"ebh-notes\" aria-live=\"polite\">\n              <p><b>폴형 1단</b>화면 1면. 태양광 패널과 지주를 갖춘 기본형입니다.</p>\n              <p hidden><b>폴형 2단</b>화면 2면. 노선이 많은 정류장에 맞습니다.</p>\n              <p hidden><b>쉘터형 1단</b>화면 1면. 쉘터 기둥에 본체만 부착합니다.</p>\n              <p hidden><b>쉘터형 2단</b>화면 2면. 노선이 많은 쉘터에 맞습니다.</p>\n            </div>\n          </div>\n          <div class=\"ebh-actions\">\n            <a class=\"ebh-cta\" data-ebh-product href=\"https://www.ecobit.co.kr/products\">ECOBIT 제품 알아보기 <span aria-hidden=\"true\">↗</span></a>\n            <a class=\"ebh-cta ebh-cta-line\" data-ebh-inquiry href=\"https://www.ecobit.co.kr/contact\">도입 문의</a>\n          </div>\n        </div>\n      </article>\n    </div>\n    <svg class=\"ebh-callout\" aria-hidden=\"true\">\n      <path class=\"ebh-callout-line\" pathLength=\"1\"></path>\n      <g class=\"ebh-callout-mark\"><circle class=\"ebh-callout-halo\" r=\"25\"></circle><circle class=\"ebh-callout-ring\" r=\"16\"></circle><path d=\"M-6 0H6M0-6V6\"></path></g>\n    </svg>\n    <div class=\"ebh-top\">\n      <button class=\"ebh-still\" type=\"button\" aria-label=\"배경 움직임 멈추기\"><svg width=\"12\" height=\"12\" viewBox=\"0 0 12 12\" fill=\"currentColor\" aria-hidden=\"true\"><path class=\"ebh-still-on\" d=\"M2 1h3v10H2zM7 1h3v10H7z\"/><path class=\"ebh-still-off\" d=\"M2.5 1 11 6l-8.5 5z\"/></svg><span>움직임 멈추기</span></button>\n      <a class=\"ebh-skip\" href=\"#ebh-lineup\">건너뛰기 <span aria-hidden=\"true\">↘</span></a>\n      <a class=\"ebh-inquiry\" data-ebh-inquiry href=\"https://www.ecobit.co.kr/contact\">도입 문의</a>\n    </div>\n    <div class=\"ebh-bottom\">\n      <button class=\"ebh-next\" type=\"button\" aria-label=\"다음 장면\"><span class=\"ebh-arrow\" aria-hidden=\"true\">↓</span><span class=\"ebh-next-label\">스크롤로 보기</span></button>\n      <div class=\"ebh-chapters\" role=\"group\" aria-label=\"장면 바로가기\">\n        <span class=\"ebh-index\" aria-hidden=\"true\">01 / 14</span>\n        <button type=\"button\" aria-label=\"1. 정류장의 일상\" aria-current=\"step\"></button>\n        <button type=\"button\" aria-label=\"2. 버스정보안내기\"></button>\n        <button type=\"button\" aria-label=\"3. 설치의 한계\"></button>\n        <button type=\"button\" aria-label=\"4. 굴착과 전기 공사\"></button>\n        <button type=\"button\" aria-label=\"5. 농어촌 정류장\"></button>\n        <button type=\"button\" aria-label=\"6. 태양광 독립 전원\"></button>\n        <button type=\"button\" aria-label=\"7. ECOBIT\"></button>\n        <button type=\"button\" aria-label=\"8. 주야간 화면\"></button>\n        <button type=\"button\" aria-label=\"9. 화면의 구조\"></button>\n        <button type=\"button\" aria-label=\"10. 최대 35일 운영\"></button>\n        <button type=\"button\" aria-label=\"11. 내풍압 설계\"></button>\n        <button type=\"button\" aria-label=\"12. IP65 방수·방진\"></button>\n        <button type=\"button\" aria-label=\"13. 내부식성 소재\"></button>\n        <button type=\"button\" aria-label=\"14. 제품 라인업\"></button>\n      </div>\n    </div>\n  </div>\n  <div class=\"ebh-end\" id=\"ecobit-end\" tabindex=\"-1\" aria-label=\"ECOBIT 소개 끝\"></div>\n</section>\n";
  const script = document.currentScript;
  const assetBase = new URL("./", script.src);
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const shortWindow = window.matchMedia("(max-height: 460px)");
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const smooth = (value) => value * value * (3 - 2 * value);
  const mix = (start, end, weight) => start + (end - start) * weight;
  const ramp = (value, start, end) => clamp((value - start) / (end - start), 0, 1);
  // hold: 타이틀이 모두 나타난 뒤 화면이 멈춰 있는 스크롤 길이(화면 높이의 배수)
  // reach: 앞 장면에서 여기까지 이동하는 스크롤 길이. 없으면 진행률 차이 × motionDistance
  const shots = [
    { enter: 0,     settle: 0,     rest: 0,     hold: .35, from: [1.65, 75, 62], to: [1.02, 61, 47] },
    { enter: 0.081, settle: 0.151, rest: 0.157, hold: .60, from: [1.30, 61, 48], to: [1.05, 72, 55] },
    { enter: 0.190, settle: 0.248, rest: 0.256, hold: .65, from: [1.08, 40, 50], to: [1.02, 42, 50] },
    { enter: 0.29, settle: 0.359, rest: 0.362, hold: .55, from: [1.04, 72, 55], to: [1.31, 63, 67] },
    { enter: 0.487, settle: 0.557, rest: 0.56, reach: 1, hold: .60, from: [1.03, 68, 52], to: [1.26, 68, 42] },
    { enter: 0.576, settle: 0.642, rest: 0.649, hold: .60, from: [1.10, 87, 36], to: [1.46, 93, 39] },
    { enter: 0.682, settle: 0.746, rest: 0.751, hold: .70, from: [1.43, 68, 38], to: [1.01, 59, 30] },
    { enter: 0.795, settle: 0.863, rest: 0.907, hold: .75, from: [0.72, 50, 50], to: [1.11, 50, 50] },
    { enter: 0.909, settle: 0.946, rest: 1.030, from: [1.00, 50, 50], to: [1.00, 50, 50] },
    { enter: 1.103, settle: 1.181, rest: 1.208, from: [1.10, 50, 50], to: [1.00, 50, 50] },
    { enter: 1.270, settle: 1.368, rest: 1.38, from: [1.04, 50, 50], to: [1.00, 50, 50] },
    { enter: 1.415, settle: 1.488, rest: 1.50, from: [1.04, 50, 50], to: [1.00, 50, 50] },
    { enter: 1.535, settle: 1.608, rest: 1.62, from: [1.04, 50, 50], to: [1.00, 50, 50] },
    { enter: 1.640, settle: 1.735, rest: 1.75, from: [1.00, 50, 50], to: [1.00, 50, 50] },
  ];
  const storyEnd = 1.76;
  // 이보다 뒤(라인업)로 곧장 건너뛴 방문자에게는 앞 장면의 연속 프레임을 받지 않습니다.
  const settled = 1.745;
  // start를 넘으면 숫자가 올라가기 시작하고, 제목이 사라진 reset 아래로 되돌아가면 다시 준비합니다.
  const countUp = { start: 1.146, reset: 1.120, duration: 1500, to: 35 };
  const motionDistance = 6;
  // 낮·밤 비교 장면부터 라인업까지: 스크롤이 임계점을 넘으면 카메라가 스스로 다음 장면까지 이동하고, 도착하면 멈춥니다.
  // lead: 제품 장면이 끝나고 첫 이동이 시작되기까지, length: 장면마다 머무는 스크롤 길이, back: 되돌아갈 때의 여유(화면 높이의 배수)
  // travel: 이동 시간, dwell: 빠르게 넘겨도 제목을 읽을 수 있게 머무는 최소 시간(ms)
  // noon: 첫 이동의 [시간, 진행률]. 제품 화면으로 다가가 한낮을 잠깐 보여 준 뒤, 밤이 밀려 들어와 가운데에서 멈춥니다.
  const auto = {
    first: 7, lead: .12, length: .75, back: .10, travel: [3500, 2850, 3000, 2600, 2300, 2300, 1500], dwell: 900,
    noon: [[0, .751], [.15, .795], [.62, .868], [.72, .872], [1, .907]],
  };
  const holdBands = [];
  for (const { rest, hold, reach } of shots.slice(0, auto.first)) {
    const last = holdBands.at(-1) ?? { rest: 0, end: 0 };
    const start = last.end + (reach ?? (rest - last.rest) * motionDistance);
    holdBands.push({ rest, start, end: start + hold });
  }
  const scrolled = holdBands.at(-1);
  shots.slice(auto.first).forEach(({ rest }, index) => {
    const start = scrolled.end + auto.lead + index * auto.length;
    holdBands.push({ rest, start, end: start + auto.length });
  });
  const scrollDistance = holdBands.at(-1).end;

  function easeMotion(weight) {
    const edge = .18;
    if (weight < edge) return weight ** 2 / (2 * edge * (1 - edge));
    if (weight > 1 - edge) return 1 - (1 - weight) ** 2 / (2 * edge * (1 - edge));
    return (weight - edge / 2) / (1 - edge);
  }

  function storyProgress(distance) {
    let previousEnd = 0;
    let previousRest = 0;
    for (const band of holdBands) {
      if (distance < band.start) {
        if (band.start > scrolled.end) return previousRest;
        return mix(previousRest, band.rest, easeMotion(ramp(distance, previousEnd, band.start)));
      }
      if (distance < band.end) return band.rest;
      previousEnd = band.end;
      previousRest = band.rest;
    }
    return previousRest;
  }
  // [진행률, 그림 속 x, y, 배율]. 가로가 긴 그림이라 PC와 모바일 카메라를 따로 둡니다.
  const cameras = {
    pc: [
      [0, .110, .66, 1.38],
      [.157, .1134, .73, 1.77],
      [.256, .312, .62, 1.00],
      [.362, .345, .72, 1.25],
      [.46, .646, .50, 1.00],
      [.56, .859, .72, 1.12],
      [.604, .950, .604, 1.60],
      [1.22, .950, .604, 1.60],
    ],
    mo: [
      [0, .110, .70, .82],
      [.157, .111, .73, .92],
      [.256, .262, .70, .68],
      [.362, .357, .71, .72],
      [.46, .674, .50, .64],
      [.56, .890, .70, .62],
      [.604, .930, .604, 1.00],
      [1.22, .930, .604, 1.00],
    ],
  };
  const sun = { x: .951, y: .5915 };
  // 6→7번 전환: 그림의 해를 3D 해와 같은 자리로 옮긴 뒤(lock), 해에서부터 3D 장면이 퍼져 나옵니다(rise).
  const sunrise = { lock: [.562, .604], rise: [.598, .644] };
  // Blender 연속 프레임. day: 일출 → 제품 → 화면 근접, night: 밤 근접 → 밤 전경.
  // focus 는 화면 비율이 달라 잘릴 때 고정할 위치(제품 중심)입니다.
  const sequence = {
    pc: { path: "seq/pc/", width: 1920, height: 1080, day: 121, night: 31, focus: [.675, .5], sun: [.692, .433], zoom: 1.7 },
    mo: { path: "seq/mo/", width: 810, height: 1440, day: 121, night: 31, focus: [.485, .3], sun: [.731, .320], zoom: 1.25 },
  };
  // [스토리 진행률, 연속 프레임 진행률]. 제품이 안 보이는 회전 구간은 짧게 지나갑니다.
  const dayTrack = [[0.59, 0], [0.649, .02], [0.682, .10], [0.722, .36], [0.751, .5], [0.795, .54], [0.872, 1]];
  // 밤 근접에서 밤 전경으로 바뀌는 순간은 이어지는 장면(reel)에 가려져 보이지 않습니다.
  const nightTrack = [[1.10, 0], [1.11, 1]];
  const splitTrack = [[0.868, 1], [0.907, 0], [0.908, 0], [0.924, -1]];
  // 분해 장면: 밤 화면에서 카메라가 제품을 돌아 들어가며 부품이 벌어지고(enter), 다시 닫히며 물러나 밤 전경이 됩니다(leave).
  // reel 은 세 묶음을 이은 한 필름입니다. e: 밤 근접 → 벌어진 모습, x(40~100): 전자종이가 앞으로 나옴, l: 닫히며 물러남.
  // enter·leave 는 스토리 진행률, x 는 도착한 뒤 시간(ms)으로 재생합니다.
  const inside = {
    load: .62, enter: [.925, 1.030], leave: [1.034, 1.200], early: 72, from: 40, frames: 101, late: 84,
    hold: 350, swap: 1650, label: 180, linger: 500, clear: 42,
    slide: [[0, 0], [.4, .85], [.7, .5], [1, 0]],
    pc: { path: "seq/pc/", width: 1920, height: 1080, marks: [[.2777, .3129], [.4182, .5093], [.4735, .7987]], rows: [.17, .47, .75] },
    mo: { path: "seq/mo/", width: 810, height: 1440, marks: [[.2928, .2368], [.4917, .3250], [.5651, .4560]], rows: [.60, .70, .80] },
  };
  // 악천후. s: 밤 전경 → 폴 하단(.5) → 디스플레이(.75) → 패널(1), a·b·c: 멈춘 동안 끝없이 반복하는 바람(25장, 이음새 없음).
  // m: 자동 이동이 끊겨 보이지 않게 s 사이를 채우는 프레임. 번호는 s 한 칸을 6으로 나눈 값입니다.
  // calm: 도착한 뒤 몰아치던 바람이 잔잔해지기까지의 시간(ms). gentle: 잔잔할 때의 세기(1 = 이동할 때)
  // cycle: 세기 1일 때 바람 한 바퀴의 시간(ms). 잔잔할 때는 약 3초에 한 번 흔들립니다.
  const storm = { from: 1.215, frames: 101, fine: 6, loop: 25, calm: 2600, gentle: .45, cycle: 1350, stops: [["a", .5], ["b", .75], ["c", 1]] };
  const stormTrack = [[1.215, 0], [1.38, .5], [1.50, .75], [1.62, 1]];
  // 지시선이 가리키는 제품 부위(폴 하단, 디스플레이 옆면, 패널 프레임)의 화면 위치.
  // Blender 카메라로 계산한 값: [첫 프레임, [[x, y], …]] 순서로 12·13·14번 장면.
  const anchors = {"pc":[[36,[[0.6133,0.7258],[0.611,0.7176],[0.6097,0.7093],[0.6097,0.7011],[0.6111,0.693],[0.6141,0.685],[0.6188,0.6772],[0.6254,0.6695],[0.6339,0.6622],[0.6438,0.6551],[0.6545,0.6484],[0.665,0.6422],[0.6735,0.6366],[0.6781,0.6318],[0.6771,0.6279],[0.673,0.6291],[0.6695,0.6393],[0.6664,0.6584],[0.6635,0.6861],[0.6609,0.7223],[0.6584,0.767],[0.6561,0.8201],[0.6539,0.8812],[0.6519,0.9501],[0.6499,1.0264],[0.648,1.1096],[0.6463,1.1991],[0.6446,1.2942],[0.6431,1.394]]],[62,[[0.5537,-0.6205],[0.5509,-0.5488],[0.5484,-0.4705],[0.5461,-0.3863],[0.5441,-0.297],[0.5424,-0.2034],[0.5412,-0.1064],[0.5404,-0.0071],[0.54,0.0934],[0.5402,0.1942],[0.541,0.2941],[0.5424,0.392],[0.5445,0.4867],[0.5474,0.5772],[0.5507,0.6675],[0.5542,0.7615],[0.5578,0.8573],[0.5615,0.9534],[0.5653,1.0483],[0.5692,1.1403],[0.573,1.2281],[0.5767,1.3105],[0.5804,1.3865],[0.584,1.4553],[0.5875,1.5164],[0.5908,1.5695],[0.5939,1.6145]]],[84,[[0.4809,-0.3564],[0.4864,-0.2376],[0.4919,-0.1242],[0.4973,-0.0174],[0.5026,0.0821],[0.5077,0.1735],[0.5126,0.2565],[0.5172,0.3307],[0.5216,0.3961],[0.5255,0.4529],[0.529,0.5012],[0.5322,0.5413],[0.5348,0.5737],[0.5369,0.5986],[0.5384,0.6163],[0.5394,0.627],[0.5397,0.6306]]]],"mo":[[36,[[0.3681,0.4869],[0.3679,0.4835],[0.3695,0.4803],[0.373,0.4772],[0.3788,0.4742],[0.3872,0.4713],[0.3984,0.4687],[0.4124,0.4662],[0.429,0.464],[0.4477,0.4619],[0.4671,0.4601],[0.4851,0.4584],[0.4988,0.4569],[0.505,0.4555],[0.5005,0.4541],[0.4908,0.4554],[0.4823,0.4621],[0.4751,0.4738],[0.4689,0.4903],[0.4636,0.5115],[0.4592,0.537],[0.4554,0.5666],[0.4523,0.6],[0.4497,0.6371],[0.4477,0.6775],[0.446,0.7208],[0.4447,0.7667],[0.4437,0.8149],[0.443,0.8649]]],[62,[[0.2645,-0.3007],[0.2634,-0.2547],[0.2627,-0.206],[0.2623,-0.1553],[0.2623,-0.1028],[0.2626,-0.049],[0.2632,0.0057],[0.2641,0.0608],[0.2653,0.1158],[0.2668,0.1704],[0.2686,0.2239],[0.2708,0.2758],[0.2733,0.3258],[0.2762,0.3734],[0.2799,0.4207],[0.2847,0.4697],[0.2904,0.5194],[0.2969,0.5688],[0.304,0.6171],[0.3116,0.6634],[0.3195,0.7069],[0.3276,0.7472],[0.3357,0.7837],[0.3437,0.8162],[0.3516,0.8444],[0.3592,0.8683],[0.3664,0.888]]],[84,[[0.1749,-0.0804],[0.1873,-0.0174],[0.1996,0.0418],[0.2118,0.097],[0.2236,0.1477],[0.2349,0.1937],[0.2457,0.235],[0.2558,0.2715],[0.2652,0.3033],[0.2737,0.3307],[0.2812,0.3537],[0.2878,0.3727],[0.2934,0.3879],[0.2978,0.3995],[0.3011,0.4077],[0.3031,0.4127],[0.3038,0.4143]]]]};
  function track(points, value) {
    if (value <= points[0][0]) return points[0][1];
    const end = points.findIndex(point => point[0] >= value);
    if (end < 0) return points.at(-1)[1];
    // 단조 3차 보간: 구간 경계에서 속도가 튀지 않게 합니다.
    const slope = (index) => {
      if (index <= 0 || index >= points.length - 1) return 0;
      const left = (points[index][1] - points[index - 1][1]) / (points[index][0] - points[index - 1][0]);
      const right = (points[index + 1][1] - points[index][1]) / (points[index + 1][0] - points[index][0]);
      return left * right > 0 ? 2 * left * right / (left + right) : 0;
    };
    const [x0, y0] = points[end - 1];
    const [x1, y1] = points[end];
    const span = x1 - x0;
    const t = (value - x0) / span;
    return mix(y0, y1, smooth(t)) + span * (t * (1 - t) ** 2 * slope(end - 1) + t * t * (t - 1) * slope(end));
  }

  function createSequence(canvas, onLoad) {
    const context = canvas.getContext("2d", { alpha: false });
    let set, day = [], night = [], gale = {}, queue = [], running = 0, started = false, stormy = false, last = "", went = 0, shown = 0;
    const ready = (image) => image && image.complete && image.naturalWidth > 0;
    function pump() {
      while (running < 16 && queue.length) {
        const [list, index, name, tries = 0] = queue.shift();
        const image = new Image();
        image.decoding = "async";
        running += 1;
        image.onload = () => { running -= 1; onLoad(); pump(); };
        // 받기에 실패한 프레임은 잠시 뒤 다시 받습니다. 세 번 실패하면 이웃 프레임으로 대신합니다.
        image.onerror = () => {
          running -= 1;
          if (tries < 3) setTimeout(() => { if (list[index] === image) { queue.unshift([list, index, name, tries + 1]); pump(); } }, 300 * 2 ** tries);
          else image.lost = true;
          pump();
        };
        image.src = new URL(set.path + name, assetBase).href;
        list[index] = image;
      }
    }
    function start() {
      if (started || !set) return;
      started = true;
      const seen = new Set();
      const add = (list, prefix, count, step) => {
        for (let index = 0; index < count; index += step) {
          const name = `${prefix}_${String(index).padStart(3, "0")}.webp?v=3`;
          if (seen.has(name)) continue;
          seen.add(name);
          queue.push([list, index, name]);
        }
      };
      // 성긴 간격부터 받아 빠르게 스크롤해도 가까운 장면이 먼저 보이게 합니다.
      add(night, "n", set.night, set.night - 1);
      for (const step of [30, 10, 5, 2, 1]) add(day, "d", set.day, step);
      pump();
    }
    // 악천후 프레임은 뒤쪽 장면에 가까워졌을 때만 받습니다.
    function startStorm() {
      if (stormy || !started) return;
      stormy = true;
      gale = { s: [], a: [], b: [], c: [], m: [] };
      const seen = new Set();
      const add = (key, count, step) => {
        for (let index = 0; index < count; index += step) {
          const name = `${key}_${String(index).padStart(3, "0")}.webp?v=${key === "a" || key === "b" ? 4 : 2}`;
          if (seen.has(name)) continue;
          seen.add(name);
          queue.push([gale[key], index, name]);
        }
      };
      for (const step of [25, 5, 2, 1]) add("s", storm.frames, step);
      const fill = (from, to, step) => {
        for (let index = from; index < to; index += step) if (index % storm.fine) queue.push([gale.m, index, `m_${String(index).padStart(3, "0")}.webp?v=1`]);
      };
      // 카메라가 지나가는 순서대로: 11번 이동 → 바람 → 12번 이동 → 바람 → 13번 이동 → 바람
      fill(3, 300, 6);
      add("a", storm.loop, 1);
      fill(302, 450, 2);
      add("b", storm.loop, 1);
      fill(452, 600, 2);
      add("c", storm.loop, 1);
      pump();
    }
    // sway: 멈춘 장면에서 흔들리는 풀. scene 장면 번호, phase 재생 위치(장), shown 화면에 겹친 정도(0~1).
    function swaying(scene) {
      const loop = scene < 0 ? null : gale[storm.stops[scene][0]];
      return loop?.length === storm.loop && loop.every(ready) ? loop : null;
    }
    // 실제로 그린 프레임의 진행률을 돌려줍니다.
    function drawStorm(progress, sway) {
      const loop = sway.shown > 0 && swaying(sway.scene);
      const drawn = loop && sway.shown >= 1 ? progress : drawTravel(progress);
      if (loop) {
        // 앞뒤 프레임을 섞어 느린 움직임도 부드럽게 잇습니다.
        const step = Math.floor(sway.phase);
        const base = drawn < 0 ? 1 : sway.shown;
        last = "";
        context.globalAlpha = base;
        paint(loop[step % storm.loop]);
        context.globalAlpha = base * (sway.phase - step);
        paint(loop[(step + 1) % storm.loop]);
        context.globalAlpha = 1;
      }
      return drawn;
    }
    function drawTravel(progress) {
      if (!gale.s) return -1;
      const total = (storm.frames - 1) * storm.fine;
      const exact = progress * total;
      const coarse = nearest(gale.s, Math.round(exact / storm.fine));
      let image = gale.s[coarse], found = coarse * storm.fine;
      for (let gap = 0; gap < 3; gap += 1) {
        const index = [Math.round(exact) - gap, Math.round(exact) + gap].find(value => ready(gale.m[value]));
        if (index !== undefined && Math.abs(index - exact) < Math.abs(found - exact)) { found = index; image = gale.m[index]; }
      }
      if (!image) return -1;
      // 받는 도중에 더 가까운 프레임이 도착해도 진행 방향과 반대로 되돌아가지 않게 합니다.
      const turned = (found - shown) * (exact - went) < 0 && last === `s${shown}`;
      went = exact;
      if (turned) return shown / total;
      shown = found;
      if (last !== `s${found}`) { last = `s${found}`; paint(image); }
      return found / total;
    }
    // 자동 이동이 지나갈 구간의 프레임이 모두 도착했는지 (from, to: 악천후 구간의 0~1 진행률)
    function stormReady(from, to) {
      for (let index = Math.round(Math.min(from, to) * (storm.frames - 1)); index <= Math.round(Math.max(from, to) * (storm.frames - 1)); index += 1) if (!ready(gale.s?.[index]) && !gale.s?.[index]?.lost) return false;
      return true;
    }
    function nearest(list, index) {
      for (let gap = 0; gap < list.length; gap += 1) {
        if (ready(list[index - gap])) return index - gap;
        if (ready(list[index + gap])) return index + gap;
      }
      return -1;
    }
    function resize(width, height) {
      const next = width / height < .95 ? sequence.mo : sequence.pc;
      if (next !== set) {
        const resume = started;
        const storming = stormy;
        set = next; day = []; night = []; gale = {}; queue = []; started = false; stormy = false;
        if (resume) start();
        if (storming) startStorm();
      }
      const density = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      last = "";
    }
    function paint(image) {
      const { width, height } = canvas;
      const scale = Math.max(width / set.width, height / set.height);
      const drawWidth = set.width * scale;
      const drawHeight = set.height * scale;
      context.drawImage(image, (width - drawWidth) * set.focus[0], (height - drawHeight) * set.focus[1], drawWidth, drawHeight);
    }
    // split: 화면 너비 대비 낮/밤 경계. 1 이상이면 모두 낮, 0 이하이면 모두 밤.
    function draw(dayProgress, nightProgress, split) {
      const dayIndex = split > 0 ? nearest(day, Math.round(dayProgress * (set.day - 1))) : -1;
      const nightIndex = split < 1 ? nearest(night, Math.round(nightProgress * (set.night - 1))) : -1;
      if (dayIndex < 0 && nightIndex < 0) return false;
      const key = `${dayIndex}/${nightIndex}/${split.toFixed(4)}`;
      if (key === last) return true;
      last = key;
      if (dayIndex >= 0) paint(day[dayIndex]);
      if (nightIndex >= 0) {
        context.save();
        context.beginPath();
        context.rect(canvas.width * split, 0, canvas.width, canvas.height);
        context.clip();
        paint(night[nightIndex]);
        context.restore();
      }
      return true;
    }
    // 제품에서 화면까지 다가가는 프레임과 밤 화면이 모두 도착했는지
    function noonReady() {
      const arrived = (image) => ready(image) || image?.lost;
      if (!arrived(night[0])) return false;
      for (let index = Math.floor((set.day - 1) / 2); index < set.day; index += 1) if (!arrived(day[index])) return false;
      return true;
    }
    // 화면 안에서 3D 해가 보이는 위치(px)
    function sunAt(width, height) {
      const scale = Math.max(width / set.width, height / set.height);
      const at = (size, full, axis) => (size - full * scale) * set.focus[axis] + full * scale * set.sun[axis];
      return [at(width, set.width, 0), at(height, set.height, 1), set.zoom];
    }
    // 제품 부위의 화면 위치(px). 연속 프레임 사이는 보간해 카메라를 따라 붙어 다닙니다.
    function anchorAt(index, progress, width, height) {
      const [first, points] = (set === sequence.mo ? anchors.mo : anchors.pc)[index];
      const frame = clamp(progress * (storm.frames - 1) - first, 0, points.length - 1);
      const low = Math.floor(frame);
      const next = points[Math.min(low + 1, points.length - 1)];
      const [x, y] = points[low].map((value, axis) => mix(value, next[axis], frame - low));
      const scale = Math.max(width / set.width, height / set.height);
      return [
        (width - set.width * scale) * set.focus[0] + set.width * scale * x,
        (height - set.height * scale) * set.focus[1] + set.height * scale * y,
      ];
    }
    return { start, startStorm, stormReady, noonReady, anchorAt, resize, draw, drawStorm, swaying, sunAt, focus: () => set.focus[0] };
  }

  // 분해 장면. 자동 이동의 진행률에 따라 필름(reel)을 넘기고, 도착하면 전자종이가 앞으로 나온 뒤 부품 이름을 붙인 채 멈춥니다.
  function createInside(root, canvas, world) {
    const context = canvas.getContext("2d", { alpha: false });
    const marks = root.querySelector("svg");
    const parts = [...root.querySelectorAll(".ebh-parts li")];
    const ready = (image) => image?.complete && image.naturalWidth > 0;
    const { early, late, from } = inside;
    const middle = inside.frames - 1 - from;
    const total = early + middle + 1 + late;
    const swapped = inside.hold + inside.swap;
    const named = swapped + inside.label * (parts.length - 1);
    let set, list = [], queue = [], running = 0, started = false, frame = 0, last = -1, spot = 0;
    let story = 0, played = 0, before = 0, speed = 1;
    const fileOf = (index) => {
      const [key, number] = index < early ? ["e", index] : index <= early + middle ? ["x", from + index - early] : ["l", index - early - middle - 1];
      return `${key}_${String(number).padStart(3, "0")}.webp?v=1`;
    };
    function pump() {
      const images = list;
      while (running < 8 && queue.length) {
        const [index, tries] = queue.shift();
        const image = new Image();
        const done = () => { running -= 1; pump(); };
        image.decoding = "async";
        running += 1;
        image.onload = () => { done(); if (list === images && covered() && !frame) render(performance.now()); };
        image.onerror = () => {
          done();
          if (tries < 3) setTimeout(() => { if (list === images) { queue.unshift([index, tries + 1]); pump(); } }, 300 * 2 ** tries);
          else image.lost = true;
        };
        image.src = new URL(set.path + fileOf(index), assetBase).href;
        images[index] = image;
      }
    }
    function start() {
      if (started || !set) return;
      started = true;
      const seen = new Set();
      const add = (first, end, step) => {
        for (let index = first; index < end; index += step) if (!seen.has(index)) { seen.add(index); queue.push([index, 0]); }
      };
      // 지나가는 순서대로, 성긴 간격부터 받습니다.
      add(0, total, 24);
      for (const step of [6, 2, 1]) add(0, early + middle + 1, step);
      for (const step of [6, 2, 1]) add(early + middle, total, step);
      pump();
    }
    // 이동을 시작해도 될 만큼 프레임이 도착했는지. leaving: 분해 장면을 떠나는 이동
    function enough(leaving) {
      const [first, end] = leaving ? [early + middle, total] : [0, early + middle + 1];
      for (let index = first; index < end; index += 2) if (!ready(list[index]) && !list[index]?.lost) return false;
      return true;
    }
    const covered = () => story > inside.enter[0] && story < inside.leave[1];
    // 필름에서 지금 보여줄 위치
    function place() {
      const peak = early + middle * ramp(played, inside.hold, swapped);
      if (story < inside.enter[1]) return Math.max(0, ramp(story, ...inside.enter) * (peak + 1) - 1);
      return Math.min(total - 1, peak + ramp(story, ...inside.leave) * (late + 1));
    }
    // 필름 위치마다 [부품이 벌어진 정도, 화면 중심으로 맞춘 정도, 밝은 조명의 정도]. Blender(bridge.py)의 움직임과 같은 식입니다.
    function pose(index) {
      if (index < early) {
        const time = (index + 1) / (early + 1);
        return [.4 * ramp(time, .48, 1), smooth(time), smooth(ramp(time, .06, .50))];
      }
      if (index <= early + middle) return [.4 + .6 * (index - early) / middle, 1, 1];
      const time = (index - early - middle) / (late + 1);
      const close = ramp(time, 0, .46);
      return [1 - (close * .55 + .45 * smooth(close)), 1 - smooth(time), 1 - smooth(ramp(time, .34, .70))];
    }
    function paint(wanted) {
      let index = -1;
      for (let gap = 0; gap < total && index < 0; gap += 1) index = [wanted - gap, wanted + gap].find(value => ready(list[value])) ?? -1;
      if (index < 0 || index === last) return;
      last = index;
      const scale = Math.max(canvas.width / set.width, canvas.height / set.height);
      const width = set.width * scale, height = set.height * scale;
      const [spread, centred] = pose(index);
      const focus = (set === inside.mo ? sequence.mo : sequence.pc).focus.map(value => mix(value, .5, centred));
      // 좁은 휴대폰에서는 부품이 왼쪽으로 나오는 동안만 그림을 오른쪽으로 밀어 잘리지 않게 합니다.
      const slide = set === inside.mo ? track(inside.slide, spread) : 0;
      context.drawImage(list[index], (canvas.width - width) * focus[0] * (1 - slide), (canvas.height - height) * focus[1], width, height);
    }
    function render(now) {
      frame = 0;
      const resting = story >= inside.enter[1] && story <= inside.leave[0];
      if (resting) played += Math.min(now - before, 64) * speed;
      before = now;
      spot = place();
      paint(Math.round(spot));
      const lit = pose(Math.round(spot))[2];
      const shown = covered() && last >= 0;
      canvas.style.opacity = shown ? Math.min(ramp(story, inside.enter[0], inside.enter[0] + .004), 1 - ramp(story, inside.leave[1] - .004, inside.leave[1])) : 0;
      world.style.setProperty("--cleared", shown ? lit : 0);
      root.style.setProperty("--floor", shown ? lit : 0);
      root.style.setProperty("--names", ramp(story, 1.014, 1.028) * (1 - ramp(story, 1.032, 1.046)));
      root.classList.toggle("ebh-open", played > 0 || spot >= (set === inside.mo ? early : inside.clear));
      parts.forEach((part, index) => part.classList.toggle("ebh-on", played >= swapped + index * inside.label));
      [...marks.children].forEach((mark, index) => mark.classList.toggle("ebh-on", played >= swapped + index * inside.label));
      if (resting && played < named + inside.linger) frame = requestAnimationFrame(render);
    }
    function move(progress) {
      if (progress > inside.load && progress < settled) start();
      const was = covered();
      const same = progress === story;
      story = progress;
      if (progress <= inside.enter[0]) played = 0;
      // 뒤쪽 장면에서 거꾸로 올라오면 이미 분해된 모습으로 시작합니다.
      else if (progress > inside.leave[0]) played = Math.max(played, named + inside.linger);
      if (!frame && (covered() || was) && !(same && played >= named + inside.linger)) {
        before = performance.now();
        render(before);
      }
    }
    function resize(width, height) {
      const next = width / height < .95 ? inside.mo : inside.pc;
      if (next !== set) {
        const resume = started;
        set = next; list = []; queue = []; started = false;
        if (resume) start();
      }
      const density = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      last = -1;
      const scale = Math.max(width / set.width, height / set.height);
      const labelX = width * .715;
      marks.setAttribute("viewBox", `0 0 ${width} ${height}`);
      marks.innerHTML = set.marks.map(([x, y], index) => {
        const markX = (width - set.width * scale) / 2 + set.width * scale * x;
        const markY = (height - set.height * scale) / 2 + set.height * scale * y;
        const row = height * set.rows[index];
        const part = parts[index];
        if (set === inside.mo) {
          Object.assign(part.style, { top: `${row}px`, left: "" });
          return `<g><circle class="ebh-ring" cx="${markX}" cy="${markY}" r="14"/><text x="${markX}" y="${markY}">${index + 1}</text></g>`;
        }
        Object.assign(part.style, { top: `${row - 15}px`, left: `${labelX + 14}px` });
        const drop = row - markY;
        const line = Math.abs(drop) < 24 ? `M${markX + 17} ${markY}L${labelX} ${row}`
          : `M${markX + 7} ${markY + Math.sign(drop) * 15.5}L${markX + Math.abs(drop) * .45} ${row}H${labelX}`;
        return `<g><path class="ebh-line" pathLength="1" d="${line}"/><circle class="ebh-halo" cx="${markX}" cy="${markY}" r="24"/><circle class="ebh-ring" cx="${markX}" cy="${markY}" r="17"/><path d="M${markX - 6} ${markY}h12M${markX} ${markY - 6}v12"/></g>`;
      }).join("");
      before = performance.now();
      if (!frame) render(before);
    }
    // extra: 부품 이름이 모두 붙은 뒤 더 머무는 시간(ms)
    return { move, resize, enough, finished: (extra) => played >= named + extra, hurry: (value) => { speed = value; } };
  }

  // 빗줄기와 눈보라. 스크롤과 상관없이 실시간으로 그립니다.
  function createWeather(canvas) {
    const context = canvas.getContext("2d");
    const flake = document.createElement("canvas");
    flake.width = flake.height = 32;
    const brush = flake.getContext("2d");
    const glow = brush.createRadialGradient(16, 16, 0, 16, 16, 16);
    glow.addColorStop(0, "#fff"); glow.addColorStop(.35, "#ffffffd0"); glow.addColorStop(1, "#fff0");
    brush.fillStyle = glow; brush.fillRect(0, 0, 32, 32);
    // 먼 것부터 [개수 비율, 속도(화면 높이/초), 길이, 굵기, 투명도]
    const rain = [[.50, 1.5, .035, .8, .26], [.34, 2.2, .065, 1.2, .30], [.16, 3.1, .12, 1.9, .24]];
    // [개수 비율, 속도, 반지름, 투명도]
    const snow = [[.62, .22, 1.5, .75], [.32, .38, 2.7, .85], [.06, .70, 7, .38]];
    const drops = Array.from({ length: 640 }, () => [Math.random(), Math.random(), Math.random()]);
    let width = 0, height = 0, density = 1, shift = 0, fall = 0, time = 0, before = 0, clean = true;
    function resize(nextWidth, nextHeight) {
      density = Math.min(devicePixelRatio || 1, 1.5);
      width = nextWidth; height = nextHeight;
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      clean = true;
    }
    function clear() {
      if (clean) return;
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      clean = true;
    }
    const wrap = (value) => value - Math.floor(value);
    // pace: 1 = 몰아침, 0에 가까울수록 느린 화면처럼 잦아듦
    function draw(now, raining, snowing, pace) {
      clear();
      const passed = Math.min(now - before, 60) / 1000 * pace;
      before = now;
      if (raining <= 0 && snowing <= 0) return;
      clean = false;
      // 돌풍: 세기가 불규칙하게 오르내립니다.
      time += passed;
      const gust = .5 + .28 * Math.sin(time * 1.1) + .22 * Math.sin(time * 2.7 + 1.3);
      fall += passed;
      shift += passed * mix(.7, 1.35, gust);
      context.setTransform(density, 0, 0, density, 0, 0);
      const total = clamp(width * height / 2600, 150, drops.length);
      const slant = mix(.30, .52, gust);
      const reach = width + height * .6;
      if (raining > 0) {
        context.strokeStyle = "#dfe9f5";
        context.lineCap = "round";
        let index = 0;
        for (const [share, speed, length, thick, alpha] of rain) {
          const end = Math.min(drops.length, index + Math.round(total * share));
          context.globalAlpha = alpha * raining * mix(.55, 1, pace);
          context.lineWidth = thick;
          context.beginPath();
          for (; index < end; index += 1) {
            const [x, y, z] = drops[index];
            const top = wrap(y + fall * speed * (.85 + .3 * z)) * 1.25 * height - height * .15;
            const size = length * height * (.6 + .8 * z) * mix(.3, 1, pace);
            const left = wrap(x + shift * speed * .16) * reach - height * .5 + top * slant;
            context.moveTo(left, top);
            context.lineTo(left - size * slant, top - size);
          }
          context.stroke();
        }
      }
      if (snowing > 0) {
        let index = 0;
        for (const [share, speed, radius, alpha] of snow) {
          const end = Math.min(drops.length, index + Math.round(total * share));
          context.globalAlpha = alpha * snowing * mix(.7, 1, pace);
          for (; index < end; index += 1) {
            const [x, y, z] = drops[index];
            const size = radius * (.6 + .9 * z) * 2;
            const top = wrap(y + fall * speed * (.7 + .6 * z)) * (height + 40) - 20 + Math.sin(time * 2 + z * 40) * 7;
            const left = wrap(x + shift * speed * (1.1 + .5 * z) * height / width) * (width + 60) - 30;
            context.drawImage(flake, left - size, top - size, size * 2, size * 2);
          }
        }
      }
      context.globalAlpha = 1;
    }
    return { resize, clear, draw };
  }

  function interpolateCamera(camera, progress) {
    const index = Math.min(camera.length - 2, camera.findLastIndex(point => point[0] <= progress));
    const start = camera[index];
    const end = camera[index + 1];
    const span = end[0] - start[0];
    const weight = ramp(progress, start[0], end[0]);
    const ease = smooth(weight);
    function slope(index, axis) {
      if (index === 0 || index === camera.length - 1) return 0;
      const before = camera[index - 1];
      const current = camera[index];
      const after = camera[index + 1];
      const left = (current[axis] - before[axis]) / (current[0] - before[0]);
      const right = (after[axis] - current[axis]) / (after[0] - current[0]);
      return left * right > 0 ? 2 * left * right / (left + right) : 0;
    }
    return start.slice(1).map((value, offset) => {
      const axis = offset + 1;
      const leading = span * weight * (1 - weight) ** 2 * slope(index, axis);
      const trailing = span * weight ** 2 * (weight - 1) * slope(index + 1, axis);
      return mix(value, end[axis], ease) + leading + trailing;
    });
  }

  function initialize(root) {
    const stage = root.querySelector(".ebh-stage");
    const scenes = [...root.querySelectorAll(".ebh-scene")];
    const images = scenes.map(scene => [...scene.querySelectorAll("img[data-src]")]);
    const buttons = [...root.querySelectorAll(".ebh-chapters button")];
    const counter = root.querySelector(".ebh-index");
    const next = root.querySelector(".ebh-next");
    const nextLabel = root.querySelector(".ebh-next-label");
    const end = root.querySelector(".ebh-end");
    const field = root.querySelector(".ebh-field");
    const days = root.querySelector("[data-ebh-days]");
    const operations = days.closest(".ebh-scene");
    const canvas = root.querySelector(".ebh-seq");
    const grip = root.querySelector(".ebh-split");
    const world = root.querySelector("[data-world-src]");
    let offset = clamp(Number(root.dataset.headerOffset) || 0, 0, 160);
    let active = -1;
    let frame = 0;
    let nearby = false;
    let geometry;
    let worldFailed = false;
    const visible = new Set();
    let dragged = null;
    let eased = null;
    let counting = false;
    let countFrame = 0;
    let clock = 0;
    let story = 0;
    let seen = false;
    let stormFrame = 0;
    const sway = { scene: -1, phase: 0, shown: 0 };
    let pace = 1;
    let paced = 0;
    let still = false;
    // 화면 크기나 방향이 바뀌어도 보던 장면으로 돌아가기 위한 기억. on: 화면을 이 섹션이 채우고 있는지
    let kept = { on: false, scene: 0, distance: 0 };
    let laid = "";
    let laidHeight = 0;
    // 자동 이동 상태. goal: 스크롤이 가리키는 장면(0 = 제품이 처음 나오는 장면, 1 = 낮·밤 비교, 2 = 분해), at: 지금 멈춰 있는 장면, leg: 진행 중인 이동
    const ride = { goal: 0, at: 0, leg: null, since: -1e6, value: null, speed: 0, rate: 1 };
    const stops = holdBands.slice(auto.first - 1).map(band => band.rest);
    const callout = root.querySelector(".ebh-callout");
    const calloutLine = callout.querySelector(".ebh-callout-line");
    const calloutMark = callout.querySelector(".ebh-callout-mark");
    const firstStorm = scenes.findIndex(scene => scene.classList.contains("ebh-storm"));
    // 자동 이동 구간에서 악천후보다 앞에 있는 장면 수(낮·밤 비교, 분해, 35일)
    const calm = firstStorm - auto.first;
    const weather = createWeather(root.querySelector(".ebh-weather"));
    const frames = createSequence(canvas, () => schedule());
    const layers = createInside(root.querySelector(".ebh-inside"), root.querySelector(".ebh-reel"), canvas.parentElement);
    const upright = window.matchMedia("(max-aspect-ratio: 19/20)");
    const source = (image) => new URL(upright.matches && image.dataset.srcMo || image.dataset.src, assetBase).href;
    const models = [...root.querySelectorAll(".ebh-models img")];
    const notes = [...root.querySelectorAll(".ebh-notes p")];
    // 설치 방식(폴형·쉘터형)과 단수(1단·2단)를 따로 고른다. 그림과 설명은 폴 1·2단, 쉘터 1·2단 순서.
    const picks = [...root.querySelectorAll(".ebh-pick")].map((group) => [...group.children]);
    const picked = [0, 0];
    picks.forEach((buttons, axis) => buttons.forEach((button, index) => button.addEventListener("click", () => {
      picked[axis] = index;
      buttons.forEach((other, at) => other.setAttribute("aria-pressed", at === index));
      const chosen = picked[0] * 2 + picked[1];
      models.forEach((model, at) => model.classList.toggle("ebh-on", at === chosen));
      notes.forEach((note, at) => { note.hidden = at !== chosen; });
    })));
    root.style.setProperty("--ebh-top", `${offset}px`);

    // ── 글자 등장 ── 제목은 한 줄씩 밀려 올라오고 설명이 뒤따릅니다. 순서와 시간은 ecobit.css의 "글자 등장"에서 정합니다.
    // 배경이 이미 크게 움직이는 악천후 장면은 빼서, 그 장면의 글자는 스크롤을 따라 차분히 나타납니다.
    const telling = new Set(scenes.filter(scene => !scene.classList.contains("ebh-storm")));
    // 페이지가 이미 화면에 나온 뒤라면 첫 장면의 글자를 숨겼다가 다시 띄우지 않습니다.
    let greeted = root.classList.contains("ebh-embed") || !performance.getEntriesByType("paint").length;
    const wrap = (...content) => {
      const word = document.createElement("span");
      const inner = document.createElement("span");
      word.className = "ebh-word";
      inner.append(...content);
      word.append(inner);
      return word;
    };
    for (const scene of telling) {
      scene.classList.add("ebh-tell");
      for (const text of scene.querySelectorAll("h1, h2, .ebh-answer")) {
        // 로고와 올라가는 숫자는 나누지 않고 통째로 움직입니다.
        if (text.querySelector("img, [data-ebh-days]")) {
          const whole = wrap(...text.childNodes);
          whole.classList.add("ebh-whole");
          text.append(whole);
          continue;
        }
        if (text.matches("h1, h2")) text.setAttribute("aria-label", [...text.childNodes].map(node => node.textContent.trim()).filter(Boolean).join(" "));
        for (const node of [...text.childNodes]) {
          if (node.nodeType !== Node.TEXT_NODE) continue;
          node.replaceWith(...node.data.split(/(\s+)/).filter(Boolean).map(part => part.trim() ? wrap(part) : " "));
        }
      }
    }

    // 화면 폭에 따라 줄이 바뀌므로 단어마다 몇째 줄인지 다시 셉니다.
    function countLines() {
      for (const scene of telling) {
        for (const text of scene.querySelectorAll("h1, h2, .ebh-answer")) {
          let line = -1;
          let last = -Infinity;
          for (const word of text.querySelectorAll(".ebh-word")) {
            if (word.offsetTop > last + 4) { line += 1; last = word.offsetTop; }
            word.style.setProperty("--line", line);
          }
          text.parentElement.style.setProperty("--lines", Math.max(0, line));
        }
      }
    }

    // 한 장면은 화면에 있는 동안 한 번만 말합니다. 되돌아온 장면은 이미 읽었으므로 기다리지 않고 바로 보여 줍니다.
    function tell(index, seenBefore = false) {
      const scene = scenes[index];
      if (!telling.has(scene) || scene.matches(".ebh-told, .ebh-shown")) return;
      scene.classList.add(seenBefore || !greeted && index === 0 ? "ebh-shown" : "ebh-told");
      greeted = true;
    }

    function load(index, lazy = false) {
      for (const image of images[index] ?? []) {
        if (!lazy && !worldFailed && image.closest(".ebh-visual")) continue;
        if (image.hasAttribute("src")) continue;
        if (lazy) image.loading = "lazy";
        image.src = source(image);
      }
    }

    function resizeWorld() {
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      if (!width || !height || !world.naturalWidth) return;
      const ratio = world.naturalWidth / world.naturalHeight;
      geometry = {
        width, height,
        imageWidth: Math.max(width, height * ratio),
        imageHeight: Math.max(height, width / ratio),
      };
      stage.style.setProperty("--world-width", `${geometry.imageWidth}px`);
      stage.style.setProperty("--world-height", `${geometry.imageHeight}px`);
    }

    function moveWorld(progress) {
      if (!geometry) return;
      const { width, height, imageWidth, imageHeight } = geometry;
      const mobile = width <= 700;
      const [keyX, worldY, keyZoom] = interpolateCamera(mobile ? cameras.mo : cameras.pc, progress);
      // PC 구도는 16:10 기준. 화면 비율이 달라도 가로로 보이는 범위를 비슷하게 맞춥니다.
      const cameraZoom = mobile ? keyZoom : Math.max(1, keyZoom * clamp(width / height / 1.6, .6, 1.15));
      const focus = mobile ? .52 : .63;
      // 태블릿처럼 폭이 좁으면 피사체가 있는 오른쪽 끝을 기준으로 맞춥니다.
      const cropped = mobile ? 0 : Math.max(0, .32 / keyZoom - width / (imageWidth * cameraZoom));
      const worldX = keyX + (1 - focus) * cropped;
      const lock = smooth(ramp(progress, ...sunrise.lock));
      const [sunX, sunY, sunZoom] = frames.sunAt(width, height);
      // 그림 오른쪽과 아래쪽 끝이 드러나지 않으면서 해를 맞출 수 있는 배율
      const reach = clamp(Math.max(
        (width - sunX) / (imageWidth * (1 - sun.x)),
        mobile ? 0 : (height - sunY) / (imageHeight * (1 - sun.y)),
      ), sunZoom, 3.2);
      const zoom = mix(cameraZoom, reach, lock);
      const scaledWidth = imageWidth * zoom;
      const scaledHeight = imageHeight * zoom;
      let panX = clamp(width * focus - scaledWidth * worldX, width - scaledWidth, 0);
      // 모바일은 그림을 위로 올리고, 그림 아래쪽(--world-floor)은 문구 자리로 어둡게 이어집니다.
      const lowest = mobile ? height * .5 - scaledHeight : height - scaledHeight;
      let panY = clamp(height * (mobile ? .42 : .53) - scaledHeight * worldY, lowest, 0);
      panX = clamp(mix(panX, sunX - scaledWidth * sun.x, lock), width - scaledWidth, 0);
      panY = clamp(mix(panY, sunY - scaledHeight * sun.y, lock), lowest, 0);
      stage.style.setProperty("--world-floor", `${panY + scaledHeight}px`);
      stage.style.setProperty("--world-x", `${panX}px`);
      stage.style.setProperty("--world-y", `${panY}px`);
      stage.style.setProperty("--world-zoom", zoom);
      // 멈춰 있는 동안 카메라가 다가갔다 물러나는 중심: 앞쪽은 피사체, 일출은 해, 7번은 제품. 8번부터는 멈춥니다.
      const arrive = smooth(ramp(progress, .690, .745));
      const eyeX = mix(mix(width * focus, sunX, lock), width * frames.focus(), arrive);
      const eyeY = mix(mix(height * (mobile ? .42 : .53), sunY, lock), height * (mobile ? .3 : .45), arrive);
      stage.style.setProperty("--eye-x", `${eyeX.toFixed(1)}px`);
      stage.style.setProperty("--eye-y", `${eyeY.toFixed(1)}px`);
      stage.style.setProperty("--warm", (smooth(ramp(progress, .50, .555)) * (1 - smooth(ramp(progress, .655, .690)))).toFixed(3));
      stage.classList.toggle("ebh-lively", progress < .77);
      stage.classList.toggle("ebh-misty", progress > .10 && progress < .645);
      const opening = smooth(ramp(progress, .014, .118));
      stage.style.setProperty("--opening-opacity", 1 - opening);
      stage.style.setProperty("--opening-zoom", mix(1.28, 1.02, smooth(ramp(progress, 0, .14))));
      // 문제의식 장면부터 굴착·농촌까지 풍경을 살짝 가라앉혀 분위기를 바꿉니다.
      stage.style.setProperty("--world-shade", .17 * smooth(ramp(progress, .185, .250)) * (1 - .6 * smooth(ramp(progress, .275, .355))));
      const sunlight = smooth(ramp(progress, .574, .612)) * (1 - smooth(ramp(progress, .622, .648)));
      stage.style.setProperty("--sun-x", `${panX + scaledWidth * sun.x}px`);
      stage.style.setProperty("--sun-y", `${panY + scaledHeight * sun.y}px`);
      stage.style.setProperty("--sun-glow", sunlight * .9);
      // 흐린 아침 풍경이 해에서부터 따뜻하게 물든 다음 3D 일출로 이어집니다.
      stage.style.setProperty("--dawn", smooth(ramp(progress, .566, .608)));
      const rise = ramp(progress, ...sunrise.rise);
      const span = Math.hypot(Math.max(sunX, width - sunX), Math.max(sunY, height - sunY));
      stage.style.setProperty("--rise", `${span * 1.5 * rise ** 1.6}px`);
      canvas.parentElement.classList.toggle("ebh-rising", rise < 1);
      moveSequence(progress);
      layers.move(progress);
    }

    function moveSequence(progress) {
      if (progress > .30 && progress < settled) frames.start();
      if (progress > .80 && progress < settled) frames.startStorm();
      story = progress;
      // 낮 화면에서는 왼쪽 전체를 덮던 그늘을 글자 뒤로만 좁혀 한낮이 밝게 보이게 합니다.
      stage.style.setProperty("--noon", smooth(ramp(progress, .80, .868)) * (1 - ramp(progress, .985, 1.015)));
      if (progress > storm.from) {
        stage.style.setProperty("--seq", 1);
        stage.style.setProperty("--split-show", 0);
        grip.classList.remove("ebh-ready");
        if (!stormFrame) blow(performance.now());
        return;
      }
      weather.clear();
      const wipe = track(splitTrack, progress);
      if (wipe >= 1 || wipe <= -1) dragged = null;
      // 직접 옮긴 경계가 있으면 그 자리에서 이어서 지나갑니다.
      const line = dragged ?? frames.focus();
      // 1 = 모두 낮, 0 = 제품 중심에서 반반, -1 = 모두 밤
      const automatic = wipe >= 0 ? mix(line, 1, wipe) : line * (1 + wipe);
      const comparing = wipe > -.02 && wipe < .02;
      const split = automatic;
      const shown = progress > .585 && frames.draw(track(dayTrack, progress), track(nightTrack, progress), split);
      stage.style.setProperty("--seq", shown ? smooth(ramp(progress, .596, .612)) : 0);
      stage.style.setProperty("--split", `${split * 100}%`);
      stage.style.setProperty("--split-show", smooth(ramp(progress, 0.872, 0.880)) * (1 - smooth(ramp(progress, 0.908, 0.914))));
      grip.classList.toggle("ebh-ready", comparing);
      field.style.setProperty("--install", smooth(ramp(progress, 0.718, 0.746)) * (1 - smooth(ramp(progress, 0.762, 0.79))));
    }

    // 제목에서 제품 부위까지 이어지는 지시선. 표시가 먼저 찍히고 선이 제목 쪽으로 뻗어 나옵니다.
    function point(view) {
      const index = active - firstStorm;
      const scene = scenes[active];
      const shown = index >= 0 && index < storm.stops.length ? Number(scene.style.getPropertyValue("--copy")) || 0 : 0;
      // 떠날 때는 제목보다 먼저 사라져, 화면 밖으로 나가는 표시가 제목 위를 지나지 않게 합니다.
      const leaving = ride.leg && ride.leg.to !== calm + index + 1;
      callout.style.opacity = leaving ? smooth(ramp(shown, .72, 1)) : smooth(ramp(shown, .15, .55));
      if (shown <= .15) return;
      const { width, height, left, top } = stage.getBoundingClientRect();
      const [x, y] = frames.anchorAt(index, view, width, height);
      const below = width / height < .95;
      const range = document.createRange();
      range.selectNodeContents(scene.querySelector(below ? ".ebh-tag" : "h2"));
      const text = range.getBoundingClientRect();
      let bendX, bendY, tail;
      if (below) {
        // 세로 화면: 표시에서 왼쪽 아래로 꺾은 뒤 제목 위까지 곧게 내려옵니다.
        bendX = Math.min(text.left - left + 5, x - 30);
        const floor = text.top - top - 12;
        bendY = Math.min(y + (x - bendX) * .7, floor - 20);
        tail = `V${floor.toFixed(1)}`;
      } else {
        // 가로 화면: 제목 높이로 곧게 가다가 표시 앞에서 한 번 꺾입니다.
        const startX = text.right - left + 26;
        bendY = (text.top + text.bottom) / 2 - top;
        bendX = Math.max(startX + 30, x - 34 - Math.abs(y - bendY) * .55);
        tail = `H${startX.toFixed(1)}`;
      }
      const reach = Math.hypot(x - bendX, y - bendY) || 1;
      const endX = x - (x - bendX) / reach * 17;
      const endY = y - (y - bendY) / reach * 17;
      calloutLine.setAttribute("d", `M${endX.toFixed(1)} ${endY.toFixed(1)}L${bendX.toFixed(1)} ${bendY.toFixed(1)}${tail}`);
      calloutLine.style.strokeDashoffset = 1 - smooth(ramp(shown, .35, 1));
      calloutMark.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    }

    // 악천후 구간에서는 스크롤과 상관없이 매 프레임 비·눈·바람을 그립니다.
    function blow(now) {
      stormFrame = 0;
      if (!seen || story <= storm.from || !root.classList.contains("ebh-continuous")) { weather.clear(); callout.style.opacity = 0; return; }
      // 라인업에 도착하면 가려진 악천후 화면은 그리지 않습니다.
      if (ride.at > calm + storm.stops.length && !ride.leg) { weather.clear(); callout.style.opacity = 0; return; }
      const view = track(stormTrack, story);
      const rested = ride.leg ? -1 : ride.at - calm - 1;
      const since = still ? storm.calm : Math.max(0, now - ride.since);
      // 이동하는 동안에는 몰아치고, 도착하면 잔잔해진 채로 계속 붑니다.
      const passed = Math.min(now - paced, 64);
      const wanted = still ? 0 : rested < 0 ? 1 : mix(1, storm.gentle, smooth(ramp(since, 0, storm.calm)));
      pace += (wanted - pace) * (1 - Math.exp(-passed / 180));
      if (still && pace < .01) pace = 0;
      paced = now;
      // 떠날 때는 흔들리던 모습을 이동 프레임으로 서서히 넘겨 풀이 튀지 않게 합니다.
      if (rested >= 0 && rested !== sway.scene) Object.assign(sway, { scene: rested, phase: 0, shown: 0 });
      sway.shown = clamp(sway.shown + (rested >= 0 && frames.swaying(rested) ? passed / 220 : -passed / 320), 0, 1);
      if (sway.shown === 0 && rested < 0) sway.scene = -1;
      sway.phase = (sway.phase + passed * pace * storm.loop / storm.cycle) % storm.loop;
      const drawn = frames.drawStorm(view, sway);
      if (drawn < 0) frames.draw(1, 1, 0);
      const raining = smooth(ramp(view, .04, .22)) * (1 - smooth(ramp(view, .78, .88)));
      weather.draw(now, raining, smooth(ramp(view, .80, .94)), pace);
      point(drawn < 0 ? view : drawn);
      stormFrame = requestAnimationFrame(blow);
    }

    function autoplay(target, distance, now, jump) {
      while (ride.goal < stops.length - 1 && target >= holdBands[auto.first + ride.goal].start) ride.goal += 1;
      while (ride.goal > 0 && target < holdBands[auto.first + ride.goal - 1].start - auto.back) ride.goal -= 1;
      if (jump) {
        Object.assign(ride, { at: ride.goal, leg: null, since: -1e6, value: null, speed: 0, rate: 1 });
        layers.hurry(1);
        return ride.goal ? stops[ride.goal] : storyProgress(distance);
      }
      // 앞쪽 장면으로 멀리 되돌아가면 구간마다 멈추지 않고 곧바로 따라갑니다.
      if (ride.goal === 0 && target < scrolled.start - 1 && (ride.at || ride.leg)) {
        Object.assign(ride, { at: 0, value: ride.value ?? stops[ride.at], leg: null, speed: 0 });
      }
      // 멀리 넘길수록 남은 장면 수에 맞춰 최대 4배까지 빨리 재생합니다.
      const passed = Math.min(now - clock, 64);
      const left = ride.leg ? Math.abs(ride.goal - ride.leg.to) + 1 : Math.abs(ride.goal - ride.at);
      const urge = clamp(1 + .9 * (left - 1), 1, 4);
      ride.rate = ride.leg ? ride.rate + (urge - ride.rate) * (1 - Math.exp(-passed / 140)) : urge;
      layers.hurry(ride.rate);
      if (ride.goal !== ride.at) { frames.start(); frames.startStorm(); }
      const depart = (to, time) => {
        // 필름의 프레임에는 가속과 감속이 이미 담겨 있어, 앞으로 갈 때는 일정한 속도로 넘깁니다.
        const even = to > ride.at && to > 1 && to <= calm && !ride.leg && !ride.speed;
        const noon = to === 1 && ride.at === 0 && !ride.leg && !ride.speed && Math.abs((ride.value ?? stops[0]) - stops[0]) < .001;
        ride.leg = { to, even, noon, back: ride.leg ? ride.leg.to : ride.at, elapsed: 0, time, value: ride.value ?? stops[ride.at], speed: ride.speed / ride.rate };
      };
      if (ride.leg) {
        const { to, back } = ride.leg;
        // 이동 중에 반대로 스크롤하면 끊기지 않고 방향을 돌립니다.
        if (to > back ? ride.goal <= back : ride.goal >= back) depart(back, 1500);
        const leg = ride.leg;
        leg.elapsed += passed * ride.rate;
        const t = clamp(leg.elapsed / leg.time, 0, 1);
        const span = stops[leg.to] - leg.value;
        const push = clamp(leg.speed * leg.time, -3 * Math.abs(span), 3 * Math.abs(span));
        ride.value = leg.noon ? track(auto.noon, t) : leg.even ? leg.value + span * t : leg.value + span * smooth(t) + push * t * (1 - t) ** 2;
        ride.speed = leg.noon ? (track(auto.noon, Math.min(1, t + .01)) - ride.value) / .01 / leg.time * ride.rate : ride.rate * (leg.even ? span / leg.time : (span * 6 * t * (1 - t) + push * (1 - t) * (1 - 3 * t)) / leg.time);
        if (t === 1) Object.assign(ride, { at: leg.to, leg: null, since: now, value: stops[leg.to], speed: 0 });
      } else if (ride.goal !== ride.at) {
        const lag = Math.abs(ride.goal - ride.at);
        const forward = ride.goal > ride.at;
        // 분해 장면에서는 부품 이름이 모두 붙은 다음에 떠납니다.
        // 멀리서 빠르게 넘어왔으면 카메라가 제품 앞에 도착한 다음 출발합니다.
        const story = ride.at === 0 && ride.value === null ? storyProgress(distance) : null;
        if (story !== null && story < stops[0] - .002) { schedule(); return story; }
        const free = ride.at === 2 && forward ? layers.finished(lag > 1 ? 0 : inside.linger) : now - ride.since >= (forward ? lag > 1 ? 120 : auto.dwell : 0);
        if (free) {
          const to = ride.at + Math.sign(ride.goal - ride.at);
          // 인터넷이 느려 프레임이 덜 왔으면 최대 2초까지 기다렸다가 출발합니다.
          const span = [0, ...storm.stops.map(stop => stop[1]), 1];
          ride.held ??= now;
          const arrived = to <= 1 ? frames.noonReady() : to <= calm ? layers.enough(to === calm) : frames.stormReady(span[ride.at - calm], span[to - calm]);
          if (now - ride.held < 2000 / ride.rate && !arrived) { schedule(); return ride.value ?? stops[ride.at]; }
          ride.held = null;
          depart(to, auto.travel[Math.max(to, ride.at) - 1] * (forward ? 1 : .75));
        }
      } else if (ride.at === 0) {
        // 제품 장면으로 돌아오면 다시 스크롤을 그대로 따라갑니다.
        const story = storyProgress(distance);
        if (ride.value === null || Math.abs(ride.value - story) < .002) { ride.value = null; return story; }
        ride.value += (story - ride.value) * (1 - Math.exp(-Math.min(now - clock, 64) / 120));
      }
      if (ride.leg || ride.goal !== ride.at || (ride.at === 0 && ride.value !== null)) schedule();
      return ride.value ?? stops[ride.at];
    }

    // 정적인 배치에서 화면 가운데에 있는 장면을 기억합니다.
    function remember() {
      const bounds = root.getBoundingClientRect();
      const middle = innerHeight / 2;
      const scene = scenes.findIndex(item => { const box = item.getBoundingClientRect(); return box.top <= middle && box.bottom > middle; });
      kept = { on: bounds.top <= offset + 1 && scene >= 0, scene: Math.max(0, scene), distance: 0 };
    }

    // 멈춰 있으면 카메라가 아주 천천히 다가갔다 물러나고, 스크롤하면 제자리로 돌아온 뒤 움직임을 완전히 뗍니다.
    // 배경 전체에 움직임을 계속 걸어 두면 스크롤 중 새 그림이 뜰 때마다 크게 멈칫합니다.
    const breath = { move: null, resting: false, timer: 0 };
    const backdrop = root.querySelector(".ebh-world");
    function breathe(on) {
      const from = breath.move ? getComputedStyle(backdrop).transform : "none";
      breath.move?.cancel();
      breath.resting = on;
      breath.move = on
        ? backdrop.animate([{ transform: from }, { transform: "scale(1.035)" }], { duration: 10000, easing: "ease-in-out", direction: "alternate", iterations: Infinity })
        : from === "none" ? null : backdrop.animate([{ transform: from }, { transform: "none" }], { duration: 900, easing: "cubic-bezier(.23, 1, .32, 1)" });
      const move = breath.move;
      if (!on && move) move.onfinish = () => { if (breath.move === move) breath.move = null; };
    }
    function rest() {
      if (!breath.resting && !still && seen && !ride.leg && ride.goal === ride.at && root.classList.contains("ebh-continuous") && stage.classList.contains("ebh-lively")) breathe(true);
    }
    function wake() {
      clearTimeout(breath.timer);
      if (breath.resting) breathe(false);
    }

    function update() {
      frame = 0;
      if (!root.classList.contains("ebh-animated")) { wake(); remember(); return; }
      const bounds = root.getBoundingClientRect();
      const height = stage.clientHeight;
      if (!height) return;
      const scrollProgress = clamp((offset - bounds.top) / (root.offsetHeight - height), 0, 1);
      // 휠 한 칸의 큰 이동을 나눠 따라가 연속 프레임이 건너뛰어 보이지 않게 합니다.
      const target = scrollProgress * scrollDistance;
      const now = performance.now();
      const inView = bounds.top < innerHeight && bounds.bottom > 0;
      seen = inView;
      const jump = eased === null || !inView;
      if (jump) eased = target;
      else eased += (target - eased) * (1 - Math.exp(-Math.min(now - clock, 64) / 105));
      if (Math.abs(target - eased) < .0006) {
        eased = target;
        clearTimeout(breath.timer);
        breath.timer = setTimeout(rest, 250);
      } else {
        wake();
        schedule();
      }
      const progress = autoplay(target, eased, now, jump);
      clock = now;
      const base = shots.findLastIndex(shot => progress >= shot.enter);
      const previous = base - 1;
      const shot = shots[base];
      const transition = base === 0 ? 1 : ramp(progress, shot.enter, shot.settle);
      const blend = smooth(transition);
      const current = transition >= 0.5 ? base : previous;
      if (nearby || bounds.top < innerHeight * 1.4) {
        load(base);
        load(base + 1);
      }

      for (const index of visible) {
        if (index === base || (index === previous && transition < 1)) continue;
        scenes[index].removeAttribute("data-visible");
        scenes[index].classList.remove("ebh-told", "ebh-shown");
        visible.delete(index);
      }
      if (transition < 1) {
        load(previous);
        const fadeOut = smooth(ramp(transition, 0.04, 0.50));
        tell(previous, true);
        // 카메라가 앞으로 나아가며 글자 옆을 지나갑니다. 악천후 장면은 지시선이 제목을 따라가므로 위로만 사라집니다.
        const passing = telling.has(scenes[previous]);
        draw(previous, progress, 1, 1 - fadeOut, passing ? 0 : -12 * fadeOut, 0, passing ? fadeOut : 0);
      }
      if (telling.has(scenes[base])) {
        // 등장은 글자가 스스로 하고, 여기서는 되돌아갈 때 사라지는 것만 맡습니다.
        draw(base, progress, blend, smooth(ramp(transition, 0.46, 0.60)), 0, 1);
        if (transition >= .5 && inView) tell(base);
      } else {
        const fadeIn = smooth(ramp(transition, 0.48, 0.89));
        draw(base, progress, blend, fadeIn, 14 * (1 - fadeIn), 1);
      }
      if (root.classList.contains("ebh-continuous")) moveWorld(progress);
      if (!counting && progress >= countUp.start) runCount();
      else if (counting && progress < countUp.reset) resetCount();
      kept = { on: bounds.top <= offset + 1 && bounds.bottom > innerHeight / 2, scene: ride.goal ? auto.first - 1 + ride.goal : current, distance: target };
      if (active === current) return;

      active = current;
      scenes.forEach((scene, index) => { scene.inert = index !== active; });
      buttons.forEach((button, index) => {
        if (index === active) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
      });
      counter.textContent = `${String(active + 1).padStart(2, "0")} / ${String(scenes.length).padStart(2, "0")}`;
      const final = active === scenes.length - 1;
      stage.classList.toggle("ebh-bright", final);
      // 제품이 처음 나오는 장면부터 라인업 전까지 문의 버튼을 띄웁니다. 라인업에는 버튼이 따로 있습니다.
      stage.classList.toggle("ebh-offer", !final && active >= scenes.indexOf(field));
      stage.classList.toggle("ebh-stormy", scenes[active].classList.contains("ebh-storm"));
      nextLabel.textContent = final ? "다음 콘텐츠" : active === 0 ? "스크롤로 보기" : "다음 장면";
      next.setAttribute("aria-label", final ? "다음 콘텐츠로 이동" : "다음 장면");
    }

    // 35일: 임계점을 넘으면 스크롤과 상관없이 정해진 시간 동안 0에서 35까지 올라갑니다.
    function showCount(value) {
      const text = String(value);
      if (days.textContent !== text) days.textContent = text;
    }
    function runCount() {
      counting = true;
      const begin = performance.now();
      const step = (now) => {
        const time = clamp((now - begin) / countUp.duration, 0, 1);
        const value = Math.round(countUp.to * (1 - (1 - time) ** 2.2));
        showCount(value);
        // 숫자가 다 올라가면 설명이 이어서 나옵니다.
        if (value === countUp.to) operations.classList.add("ebh-counted");
        countFrame = time < 1 ? requestAnimationFrame(step) : 0;
      };
      showCount(0);
      countFrame = requestAnimationFrame(step);
    }
    function resetCount(value = 0) {
      cancelAnimationFrame(countFrame);
      countFrame = 0;
      counting = false;
      operations.classList.remove("ebh-counted");
      showCount(value);
    }

    function draw(index, progress, opacity, copy, copyY, layer, pass = 0) {
      const scene = scenes[index];
      const shot = shots[index];
      const travel = ramp(progress, shot.enter, shots[index + 1]?.settle ?? storyEnd);
      const easedTravel = mix(travel, smooth(travel), 0.55);
      const [zoom, focusX, focusY] = shot.from.map((value, axis) => mix(value, shot.to[axis], easedTravel));
      if (!visible.has(index)) {
        visible.add(index);
        scene.setAttribute("data-visible", "");
      }
      scene.style.opacity = opacity;
      scene.style.zIndex = layer;
      scene.style.setProperty("--zoom", zoom);
      scene.style.setProperty("--camera-x", `${focusX}%`);
      scene.style.setProperty("--camera-y", `${focusY}%`);
      scene.style.setProperty("--copy", copy);
      scene.style.setProperty("--copy-y", `${copyY}px`);
      scene.style.setProperty("--pass", pass);
    }

    function schedule() {
      if (frame) return;
      if (performance.now() - clock > 64) clock = performance.now() - 16;
      frame = requestAnimationFrame(update);
    }

    function layout() {
      offset = clamp(Number(root.dataset.headerOffset) || 0, 0, 160);
      root.style.setProperty("--ebh-top", `${offset}px`);
      end.style.scrollMarginTop = `${offset}px`;
      for (const model of models) if (model.hasAttribute("src") && model.src !== source(model)) model.src = source(model);
      const animated = !preference.matches && !shortWindow.matches && "inert" in HTMLElement.prototype;
      root.classList.toggle("ebh-animated", animated);
      if (!animated) {
        root.classList.remove("ebh-continuous");
        root.style.removeProperty("height");
        visible.clear();
        active = -1;
        scenes.forEach((scene, index) => {
          scene.removeAttribute("data-visible");
          scene.classList.remove("ebh-told", "ebh-shown");
          scene.removeAttribute("style");
          scene.inert = false;
          load(index, index !== 0);
        });
        resetCount(countUp.to);
        if (laid === "animated" && kept.on) window.scrollTo({ top: window.scrollY + scenes[kept.scene].getBoundingClientRect().top - offset, behavior: "instant" });
        laid = "still";
        remember();
        return;
      }
      if (!counting) showCount(0);
      countLines();
      root.style.height = `${stage.clientHeight * (1 + scrollDistance)}px`;
      // 휴대폰을 돌리거나 창 크기를 바꿔도 보던 장면에 그대로 머뭅니다.
      if (laid && kept.on && stage.clientHeight && (laid === "still" || stage.clientHeight !== laidHeight)) {
        const band = holdBands[kept.scene];
        if (laid === "still") eased = null;
        jumpTo(laid === "still" ? band.start + Math.min(.3, (band.end - band.start) / 2) : kept.distance);
      }
      laid = "animated";
      laidHeight = stage.clientHeight;
      if (!world.hasAttribute("src")) world.src = new URL(world.dataset.worldSrc, assetBase).href;
      root.classList.toggle("ebh-continuous", world.complete && world.naturalWidth > 0);
      if (root.classList.contains("ebh-continuous")) resizeWorld();
      if (stage.clientHeight) {
        frames.resize(stage.clientWidth, stage.clientHeight);
        weather.resize(stage.clientWidth, stage.clientHeight);
        layers.resize(stage.clientWidth, stage.clientHeight);
      }
      update();
    }

    function jumpTo(distance, behavior = "instant") {
      const top = window.scrollY + root.getBoundingClientRect().top - offset
        + distance / scrollDistance * (root.offsetHeight - stage.clientHeight);
      window.scrollTo({ top: Math.ceil(top), behavior });
    }

    function go(index, skip = false) {
      if (index >= scenes.length) {
        end.focus({ preventScroll: true });
        end.scrollIntoView({ behavior: "instant", block: "start" });
        return;
      }
      load(index);
      const band = holdBands[index];
      // 자동 이동 구간을 여러 장면 건너뛸 때는 사이 장면을 모두 재생하지 않고 바로 넘어갑니다.
      const leap = skip || Math.abs(index - active) > 1 && Math.max(index, active) >= auto.first && root.classList.contains("ebh-continuous");
      jumpTo((band.start + band.end) / 2, leap ? "instant" : "smooth");
      if (!leap) return;
      eased = null;
      stage.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: "ease-out" });
      schedule();
    }

    buttons.forEach((button, index) => button.addEventListener("click", () => go(index)));
    next.addEventListener("click", () => go(active + 1));
    root.querySelector(".ebh-skip").addEventListener("click", (event) => {
      event.preventDefault();
      // 사이 장면을 재생하지 않고 라인업과 버튼으로 곧장 갑니다.
      go(scenes.length - 1, true);
      update();
      root.querySelector("#ebh-lineup").focus({ preventScroll: true });
    });
    const stillButton = root.querySelector(".ebh-still");
    stillButton.addEventListener("click", () => {
      still = !still;
      stage.classList.toggle("ebh-paused", still);
      if (breath.resting) still ? breath.move.pause() : breath.move.play();
      else if (!still) rest();
      stillButton.setAttribute("aria-label", still ? "배경 움직임 다시 재생" : "배경 움직임 멈추기");
      stillButton.querySelector("span").textContent = still ? "움직임 재생" : "움직임 멈추기";
    });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", layout, { passive: true });
    preference.addEventListener("change", layout);
    shortWindow.addEventListener("change", layout);
    world.addEventListener("load", layout);
    world.addEventListener("error", () => {
      worldFailed = true;
      schedule();
    });
    function drag(event) {
      if (!grip.hasPointerCapture(event.pointerId)) return;
      const bounds = stage.getBoundingClientRect();
      dragged = clamp((event.clientX - bounds.left) / bounds.width, .04, .96);
      schedule();
    }
    grip.addEventListener("pointerdown", (event) => { grip.setPointerCapture(event.pointerId); drag(event); });
    grip.addEventListener("pointermove", drag);
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(([entry]) => {
        nearby = entry.isIntersecting;
        if (nearby) schedule();
      }, { rootMargin: "240px" });
      observer.observe(root);
    }
    layout();
    document.fonts?.ready.then(countLines);
    return layout;
  }

  // ── 다른 홈페이지(아임웹) 안에 넣기 ──
  // PC용과 모바일용 섹션에 같은 코드를 각각 넣어도 히어로는 하나만 만들고, 지금 보이는 자리로 옮긴다.
  function createEmbed(root) {
    const slots = () => [...document.querySelectorAll("[data-ecobit-mount]")];
    const shown = (element) => element.getClientRects().length > 0;
    let relayout = () => {};
    let state = "";

    // 고정 메뉴 높이는 화면 폭마다 달라서 실제 높이를 잰다. 못 찾으면 적어 둔 값을 쓴다.
    function headerHeight(slot) {
      let height = 0;
      try {
        for (const bar of slot.dataset.header ? document.querySelectorAll(slot.dataset.header) : []) {
          if (shown(bar)) height = Math.max(height, Math.round(bar.getBoundingClientRect().height));
        }
      } catch { /* 잘못 적은 선택자는 무시 */ }
      return height > 0 && height <= 160 ? height : Number(slot.dataset.headerOffset) || 0;
    }

    function place() {
      const all = slots();
      const slot = all.find(shown);
      if (!slot) return;
      const moved = root.parentNode !== slot;
      if (moved) {
        all.forEach(other => { if (other !== slot) other.replaceChildren(); });
        slot.replaceChildren(root);
      }
      const offset = headerHeight(slot);
      // 아임웹은 작은 PC·태블릿 폭에서 화면 전체를 85%로 줄인다. 히어로는 원래 크기로 되돌려야 폭과 높이가 맞는다.
      let zoom = 1;
      for (let parent = slot.parentElement; parent; parent = parent.parentElement) zoom *= parseFloat(getComputedStyle(parent).zoom) || 1;
      slot.style.zoom = Math.abs(zoom - 1) < .001 ? "" : 1 / zoom;
      const style = getComputedStyle(slot);
      const box = slot.getBoundingClientRect();
      const width = document.documentElement.clientWidth;
      const left = Math.round((box.left - parseFloat(style.marginLeft)) * 100) / 100;
      // 섹션 위아래 여백 때문에 생기는 틈을 없앤다. 메뉴에서 멀리 떨어진 자리라면 그대로 둔다.
      const gap = box.top + window.scrollY - parseFloat(style.marginTop) - offset;
      const section = slot.closest("[doz_type=section]");
      const below = section ? section.getBoundingClientRect().bottom - box.bottom - parseFloat(style.marginBottom) : 0;
      const next = [zoom * 1000, width, left, offset, gap > -60 && gap < 60 ? gap : 0, below > 0 && below < 60 ? below : 0].map(Math.round).join();
      if (next === state && !moved) return;
      state = next;
      slot.style.width = `${width}px`;
      slot.style.maxWidth = "none";
      slot.style.marginLeft = `${-left}px`;
      slot.style.marginTop = gap > -60 && gap < 60 ? `${-gap}px` : "";
      slot.style.marginBottom = below > 0 && below < 60 ? `${-below}px` : "";
      root.dataset.headerOffset = offset;
      relayout();
    }

    return {
      place,
      watch(callback) {
        relayout = callback;
        window.addEventListener("load", place);
        const observer = new ResizeObserver(place);
        observer.observe(document.documentElement);
        slots().forEach(slot => observer.observe(slot.parentElement));
      }
    };
  }

  // 스타일이 준비되기 전에 크기를 재면 어긋나므로 먼저 불러온다.
  function loadStyle() {
    return new Promise((resolve, reject) => {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = new URL("ecobit-imweb.css", assetBase).href + new URL(script.src).search;
      link.onload = resolve;
      link.onerror = () => reject(new Error("Hero CSS"));
      document.head.append(link);
    });
  }

  async function mount(placeholder) {
    const [html] = await Promise.all([storyHtml(), loadStyle()]);
    const template = document.createElement("template");
    template.innerHTML = html;
    const root = template.content.querySelector("[data-ecobit]");
    root.classList.add("ebh-embed");
    root.querySelectorAll("img[src]").forEach(image => {
      image.src = new URL(image.getAttribute("src"), assetBase).href;
    });
    for (const [name, selector] of [["productUrl", "[data-ebh-product]"], ["inquiryUrl", "[data-ebh-inquiry]"]]) {
      if (!placeholder.dataset[name]) continue;
      const url = new URL(placeholder.dataset[name], document.baseURI);
      if (["https:", "http:"].includes(url.protocol)) root.querySelectorAll(selector).forEach(link => { link.href = url.href; });
    }
    const embed = createEmbed(root);
    embed.place();
    // 보이는 자리가 아직 없으면(숨은 섹션) 나타날 때까지 기다린다.
    if (!root.isConnected) await new Promise(resolve => {
      const look = () => { embed.place(); if (root.isConnected) { removeEventListener("resize", look); resolve(); } };
      addEventListener("resize", look);
    });
    // 자리를 먼저 옮긴 뒤 장면을 다시 배치하도록 히어로보다 앞서 듣는다.
    window.addEventListener("resize", embed.place, { passive: true });
    embed.watch(initialize(root));
    embed.place();
  }

  async function storyHtml() {
    if (typeof ecobitStory === "string") return ecobitStory;
    const response = await fetch(new URL("story.html", assetBase), { credentials: "omit" });
    if (!response.ok) throw new Error(`Hero HTML: ${response.status}`);
    return response.text();
  }

  function start() {
    const placeholder = document.querySelector("[data-ecobit-mount]");
    if (placeholder) {
      // 같은 코드를 여러 섹션에 넣어도 한 번만 시작한다.
      if (window.ecobitHeroStarted) return;
      window.ecobitHeroStarted = true;
      mount(placeholder).catch(error => console.error("ECOBIT Hero", error));
      return;
    }
    const root = document.querySelector("[data-ecobit]");
    if (root) initialize(root);
  }
  if (document.readyState === "loading" && !script.defer) document.addEventListener("DOMContentLoaded", start);
  else start();
})();
