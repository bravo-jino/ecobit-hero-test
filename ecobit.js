(() => {
  const script = document.currentScript;
  const assetBase = new URL("./", script.src);
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const shortWindow = window.matchMedia("(max-height: 460px)");
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const smooth = (value) => value * value * (3 - 2 * value);
  const mix = (start, end, weight) => start + (end - start) * weight;
  const ramp = (value, start, end) => clamp((value - start) / (end - start), 0, 1);
  // hold: 타이틀이 모두 나타난 뒤 화면이 멈춰 있는 스크롤 길이(화면 높이의 배수)
  const shots = [
    { enter: 0,     settle: 0,     rest: 0,     hold: .35, from: [1.65, 75, 62], to: [1.02, 61, 47] },
    { enter: 0.081, settle: 0.151, rest: 0.157, hold: .60, from: [1.30, 61, 48], to: [1.05, 72, 55] },
    { enter: 0.190, settle: 0.248, rest: 0.256, hold: .65, from: [1.08, 40, 50], to: [1.02, 42, 50] },
    { enter: 0.29, settle: 0.359, rest: 0.362, hold: .55, from: [1.04, 72, 55], to: [1.31, 63, 67] },
    { enter: 0.399, settle: 0.458, rest: 0.46, hold: .55, from: [1.36, 63, 67], to: [1.06, 68, 52] },
    { enter: 0.487, settle: 0.557, rest: 0.56, hold: .60, from: [1.03, 68, 52], to: [1.26, 68, 42] },
    { enter: 0.576, settle: 0.642, rest: 0.649, hold: .60, from: [1.10, 87, 36], to: [1.46, 93, 39] },
    { enter: 0.682, settle: 0.746, rest: 0.751, hold: .70, from: [1.43, 68, 38], to: [1.01, 59, 30] },
    { enter: 0.795, settle: 0.863, rest: 0.907, hold: .75, from: [0.72, 50, 50], to: [1.11, 50, 50] },
    { enter: 0.948, settle: 1.017, rest: 1.078, hold: .65, from: [1.10, 50, 50], to: [1.00, 50, 50] },
  ];
  const storyEnd = 1.09;
  // start를 넘으면 숫자가 올라가기 시작하고, 제목이 사라진 reset 아래로 되돌아가면 다시 준비합니다.
  const countUp = { start: .996, reset: .978, duration: 1500, to: 35 };
  const motionDistance = 7.75;
  let cumulativeHold = 0;
  const holdBands = shots.map(({ rest, hold }) => {
    const start = rest * motionDistance + cumulativeHold;
    cumulativeHold += hold;
    return { rest, start, end: start + hold };
  });
  const scrollDistance = motionDistance * storyEnd + cumulativeHold;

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
        return mix(previousRest, band.rest, easeMotion(ramp(distance, previousEnd, band.start)));
      }
      if (distance <= band.end) return band.rest;
      previousEnd = band.end;
      previousRest = band.rest;
    }
    return mix(previousRest, storyEnd, easeMotion(ramp(distance, previousEnd, scrollDistance)));
  }
  // [진행률, 그림 속 x, y, 배율]. 가로가 긴 그림이라 PC와 모바일 카메라를 따로 둡니다.
  const cameras = {
    pc: [
      [0, .100, .64, 1.50],
      [.157, .106, .71, 1.85],
      [.256, .298, .62, 1.00],
      [.362, .345, .72, 1.25],
      [.46, .646, .50, 1.00],
      [.56, .859, .72, 1.12],
      [.604, .950, .604, 1.60],
      [1.09, .950, .604, 1.60],
    ],
    mo: [
      [0, .100, .68, 1.10],
      [.157, .112, .71, 1.26],
      [.256, .262, .70, .68],
      [.362, .357, .71, .72],
      [.46, .674, .50, .64],
      [.56, .890, .70, .62],
      [.604, .930, .604, 1.00],
      [1.09, .930, .604, 1.00],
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
  const nightTrack = [[0.952, 0], [1.025, 1]];
  const splitTrack = [[0.868, 1], [0.907, 0], [0.916, 0], [0.952, -1]];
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
    let set, day = [], night = [], queue = [], running = 0, started = false, last = "";
    const ready = (image) => image && image.complete && image.naturalWidth > 0;
    function pump() {
      while (running < 6 && queue.length) {
        const [list, index, name] = queue.shift();
        const image = new Image();
        image.decoding = "async";
        running += 1;
        image.onload = image.onerror = () => { running -= 1; onLoad(); pump(); };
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
      for (const step of [30, 10, 5, 2, 1]) {
        add(day, "d", set.day, step);
        add(night, "n", set.night, step);
      }
      pump();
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
        set = next; day = []; night = []; queue = []; started = false;
        if (resume) start();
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
    // 화면 안에서 3D 해가 보이는 위치(px)
    function sunAt(width, height) {
      const scale = Math.max(width / set.width, height / set.height);
      const at = (size, full, axis) => (size - full * scale) * set.focus[axis] + full * scale * set.sun[axis];
      return [at(width, set.width, 0), at(height, set.height, 1), set.zoom];
    }
    return { start, resize, draw, sunAt, focus: () => set.focus[0] };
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
    const stage = root.querySelector(".eco-stage");
    const scenes = [...root.querySelectorAll(".eco-scene")];
    const images = scenes.map(scene => [...scene.querySelectorAll("img[data-src]")]);
    const buttons = [...root.querySelectorAll(".eco-chapters button")];
    const counter = root.querySelector(".eco-index");
    const next = root.querySelector(".eco-next");
    const nextLabel = root.querySelector(".eco-next-label");
    const end = root.querySelector(".eco-end");
    const field = root.querySelector(".eco-field");
    const days = root.querySelector("[data-eco-days]");
    const canvas = root.querySelector(".eco-seq");
    const grip = root.querySelector(".eco-split");
    const world = root.querySelector("[data-world-src]");
    const offset = clamp(Number(root.dataset.headerOffset) || 0, 0, 160);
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
    const frames = createSequence(canvas, () => schedule());
    root.style.setProperty("--eco-top", `${offset}px`);

    function load(index, lazy = false) {
      for (const image of images[index] ?? []) {
        if (!lazy && !worldFailed && image.closest(".eco-visual")) continue;
        if (image.hasAttribute("src")) continue;
        if (lazy) image.loading = "lazy";
        image.src = new URL(image.dataset.src, assetBase).href;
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
      canvas.parentElement.classList.toggle("eco-rising", rise < 1);
      moveSequence(progress);
    }

    function moveSequence(progress) {
      if (progress > .30) frames.start();
      const line = frames.focus();
      const wipe = track(splitTrack, progress);
      // 1 = 모두 낮, 0 = 제품 중심에서 반반, -1 = 모두 밤
      const automatic = wipe >= 0 ? mix(line, 1, wipe) : line * (1 + wipe);
      const comparing = wipe > -.02 && wipe < .02;
      if (!comparing) dragged = null;
      const split = dragged ?? automatic;
      const shown = progress > .585 && frames.draw(track(dayTrack, progress), track(nightTrack, progress), split);
      stage.style.setProperty("--seq", shown ? smooth(ramp(progress, .596, .612)) : 0);
      stage.style.setProperty("--split", `${split * 100}%`);
      stage.style.setProperty("--split-show", smooth(ramp(progress, 0.885, 0.906)) * (1 - smooth(ramp(progress, 0.917, 0.932))));
      grip.classList.toggle("eco-ready", comparing);
      field.style.setProperty("--install", smooth(ramp(progress, 0.718, 0.746)) * (1 - smooth(ramp(progress, 0.762, 0.79))));
    }

    function update() {
      frame = 0;
      if (!root.classList.contains("eco-animated")) return;
      const bounds = root.getBoundingClientRect();
      const height = stage.clientHeight;
      if (!height) return;
      const scrollProgress = clamp((offset - bounds.top) / (root.offsetHeight - height), 0, 1);
      // 휠 한 칸의 큰 이동을 나눠 따라가 연속 프레임이 건너뛰어 보이지 않게 합니다.
      const target = scrollProgress * scrollDistance;
      const now = performance.now();
      const inView = bounds.top < innerHeight && bounds.bottom > 0;
      if (eased === null || !inView) eased = target;
      else eased += (target - eased) * (1 - Math.exp(-Math.min(now - clock, 64) / 105));
      if (Math.abs(target - eased) < .0006) eased = target;
      else schedule();
      clock = now;
      const progress = storyProgress(eased);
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
        visible.delete(index);
      }
      if (transition < 1) {
        load(previous);
        const fadeOut = smooth(ramp(transition, 0.04, 0.50));
        draw(previous, progress, 1, 1 - fadeOut, -12 * fadeOut, 0);
      }
      const fadeIn = smooth(ramp(transition, 0.48, 0.89));
      draw(base, progress, blend, fadeIn, 14 * (1 - fadeIn), 1);
      if (root.classList.contains("eco-continuous")) moveWorld(progress);
      if (!counting && progress >= countUp.start) runCount();
      else if (counting && progress < countUp.reset) resetCount();
      if (active === current) return;

      active = current;
      scenes.forEach((scene, index) => { scene.inert = index !== active; });
      buttons.forEach((button, index) => {
        if (index === active) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
      });
      counter.textContent = `${String(active + 1).padStart(2, "0")} / ${String(scenes.length).padStart(2, "0")}`;
      const final = active === scenes.length - 1;
      nextLabel.textContent = final ? "다음 콘텐츠" : active === 0 ? "스크롤로 보기" : "다음 장면";
      next.setAttribute("aria-label", final ? "Hero 다음 콘텐츠로 이동" : "다음 장면");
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
        showCount(Math.round(countUp.to * (1 - (1 - time) ** 2.2)));
        countFrame = time < 1 ? requestAnimationFrame(step) : 0;
      };
      showCount(0);
      countFrame = requestAnimationFrame(step);
    }
    function resetCount(value = 0) {
      cancelAnimationFrame(countFrame);
      countFrame = 0;
      counting = false;
      showCount(value);
    }

    function draw(index, progress, opacity, copy, copyY, layer) {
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
    }

    function schedule() {
      if (frame) return;
      if (performance.now() - clock > 64) clock = performance.now() - 16;
      frame = requestAnimationFrame(update);
    }

    function layout() {
      const animated = !preference.matches && !shortWindow.matches && "inert" in HTMLElement.prototype;
      root.classList.toggle("eco-animated", animated);
      if (!animated) {
        root.classList.remove("eco-continuous");
        root.style.removeProperty("height");
        visible.clear();
        active = -1;
        scenes.forEach((scene, index) => {
          scene.removeAttribute("data-visible");
          scene.removeAttribute("style");
          scene.inert = false;
          load(index, index !== 0);
        });
        resetCount(countUp.to);
        return;
      }
      if (!counting) showCount(0);
      root.style.height = `${stage.clientHeight * (1 + scrollDistance)}px`;
      if (!world.hasAttribute("src")) world.src = new URL(world.dataset.worldSrc, assetBase).href;
      root.classList.toggle("eco-continuous", world.complete && world.naturalWidth > 0);
      if (root.classList.contains("eco-continuous")) resizeWorld();
      if (stage.clientHeight) frames.resize(stage.clientWidth, stage.clientHeight);
      update();
    }

    function go(index) {
      if (index >= scenes.length) {
        end.focus({ preventScroll: true });
        end.scrollIntoView({ behavior: "instant", block: "start" });
        return;
      }
      load(index);
      const band = holdBands[index];
      const progress = (band.start + band.end) / (2 * scrollDistance);
      const top = window.scrollY + root.getBoundingClientRect().top - offset
        + progress * (root.offsetHeight - stage.clientHeight);
      window.scrollTo({ top: Math.ceil(top), behavior: "smooth" });
    }

    end.style.scrollMarginTop = `${offset}px`;
    buttons.forEach((button, index) => button.addEventListener("click", () => go(index)));
    next.addEventListener("click", () => go(active + 1));
    root.querySelector(".eco-skip").addEventListener("click", (event) => {
      event.preventDefault();
      go(scenes.length);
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
  }

  async function mount(placeholder) {
    const response = await fetch(new URL("story.html", assetBase), { credentials: "omit" });
    if (!response.ok) throw new Error(`Hero HTML: ${response.status}`);
    const template = document.createElement("template");
    template.innerHTML = await response.text();
    const root = template.content.querySelector("[data-ecobit]");
    root.dataset.headerOffset = placeholder.dataset.headerOffset || "0";
    root.querySelectorAll("img[src]").forEach(image => {
      image.src = new URL(image.getAttribute("src"), assetBase).href;
    });
    if (placeholder.dataset.productUrl) {
      const url = new URL(placeholder.dataset.productUrl, document.baseURI);
      if (["https:", "http:"].includes(url.protocol)) root.querySelector("[data-eco-product]").href = url.href;
    }
    placeholder.replaceChildren(root);
    initialize(root);
  }

  const placeholder = document.querySelector("[data-ecobit-mount]");
  if (placeholder && !placeholder.dataset.ecobitLoading) {
    placeholder.dataset.ecobitLoading = "true";
    mount(placeholder).catch(error => console.error("ECOBIT Hero", error));
  } else if (!placeholder) {
    const root = document.querySelector("[data-ecobit]");
    if (root) initialize(root);
  }
})();
