// Coordinates are in the original 960 x 432 texture. Repeat each gesture on both samples.
export function makeSurface(canvas, wet, clean, cloth, create) {
  const ctx = canvas.getContext("2d");
  const layer = create();
  layer.width = 960;
  layer.height = 432;
  const oil = layer.getContext("2d");
  let previous;

  function draw(point) {
    ctx.drawImage(clean, 0, 0);
    ctx.drawImage(layer, 0, 0);
    if (!point) return;
    for (const offset of [0, 480]) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(offset, 0, 480, 432);
      ctx.clip();
      ctx.translate(offset + point.x, point.y);
      ctx.rotate(-0.09 + Math.sin(point.x / 110) * 0.14);
      ctx.drawImage(cloth, -115, -115);
      ctx.restore();
    }
  }

  function reset() {
    previous = null;
    oil.globalCompositeOperation = "source-over";
    oil.drawImage(wet, 0, 0);
    draw();
  }

  function wipe(point) {
    const from = previous || point;
    oil.globalCompositeOperation = "destination-out";
    oil.lineCap = "round";
    for (const offset of [0, 480]) {
      oil.save();
      oil.beginPath();
      oil.rect(offset, 0, 480, 432);
      oil.clip();
      oil.beginPath();
      oil.moveTo(offset + from.x, from.y);
      oil.lineTo(offset + point.x + 0.01, point.y);
      for (const width of [144, 136, 128, 120]) {
        oil.lineWidth = width;
        oil.globalAlpha = width === 120 ? 1 : 0.28;
        oil.stroke();
      }
      oil.restore();
    }
    previous = point;
    draw(point);
  }

  function finish() {
    previous = null;
    draw();
  }

  function sweep(t) {
    const f = Math.min(t, 1) * 3;
    const pass = Math.min(2, Math.floor(f));
    const u = f - pass;
    const x = 240 - 221 * Math.cos(f * Math.PI);
    const y = 95 + pass * 117 + 117 * Math.min(1, Math.max(0, (u - .82) / .18)) * (pass < 2 ? 1 : 0);
    wipe({ x, y });
  }
  function cleaned() {
    // Check only the spill area after a gesture, never on every pointer move.
    const pixels = oil.getImageData(0, 0, 480, 432).data;
    let remaining = 0;
    for (let y = 62; y < 376; y += 4) {
      for (let x = 56; x < 428; x += 4) {
        if (Math.hypot(x - 242, (y - 222) * 1.15) <= 165 &&
            pixels[(y * 480 + x) * 4 + 3] > 80) remaining++;
      }
    }
    return remaining < 12;
  }
  function clear() {
    oil.clearRect(0, 0, 960, 432);
    finish();
  }
  reset();
  return { reset, wipe, finish, sweep, cleaned, clear };
}

export function mountOilDemo(root, sources) {
  const canvas = root.querySelector("canvas");
  const video = root.querySelector("video");
  const replay = root.querySelector("[data-replay]");
  const auto = root.querySelector("[data-auto]");
  const message = root.querySelector("[role=status]");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const controller = new AbortController();
  const on = (el, event, fn) => el.addEventListener(event, fn, { signal: controller.signal });
  let surface, pointer, offset, frame, observer, started = false;
  const hint = "Przeciągnij palcem lub myszą po jednej z próbek.";
  const result = "Olej wsiąkł w surowy beton. Na żywicy widać znów wzór płatków.";

  function stop() {
    cancelAnimationFrame(frame);
    video.pause();
    video.hidden = true;
    pointer = undefined;
    surface.finish();
    auto.disabled = false;
  }
  function pour() {
    stop();
    surface.reset();
    message.textContent = hint;
    if (motion.matches) return;
    video.currentTime = 0;
    video.hidden = false;
    video.play().catch(() => { if (video.paused) video.hidden = true; });
  }
  function complete() {
    stop();
    surface.clear();
    canvas.dataset.done = "true";
    message.textContent = result;
  }
  function show() {
    stop();
    auto.disabled = true;
    message.textContent = "Ta sama ściereczka, ten sam ruch na obu próbkach.";
    const start = performance.now();
    function step(now) {
      const t = motion.matches ? 1 : Math.max(0, Math.min(1, (now - start) / 3200));
      if (motion.matches || t === 1) {
        complete();
        return;
      }
      surface.sweep(t);
      frame = requestAnimationFrame(step);
    }
    step(start);
  }
  function move(e) {
    if (e.pointerId !== pointer) return;
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * 960 / rect.width - offset;
    const y = (e.clientY - rect.top) * 432 / rect.height;
    surface.wipe({ x: Math.max(0, Math.min(480, x)), y });
  }
  function end(e) {
    if (e.pointerId !== pointer) return;
    pointer = undefined;
    surface.finish();
    if (surface.cleaned()) complete();
  }
  const images = sources.map(src => {
    const image = new Image();
    image.src = src;
    return image;
  });
  function init() {
    if (started) return;
    started = true;
    observer?.disconnect();
    Promise.all(images.map(image => image.decode())).then(() => {
      if (controller.signal.aborted) return;
      surface = makeSurface(canvas, images[0], images[1], images[2], () => document.createElement("canvas"));
      replay.disabled = auto.disabled = false;
      on(video, "ended", () => { video.hidden = true; });
      on(video, "error", () => { video.hidden = true; });
      on(replay, "click", () => { delete canvas.dataset.done; pour(); });
      on(auto, "click", () => {
        if (canvas.dataset.done) { delete canvas.dataset.done; surface.reset(); }
        show();
      });
      on(canvas, "pointerdown", e => {
        if (!e.isPrimary || e.button !== 0 || canvas.dataset.done) return;
        stop();
        message.textContent = "Przetrzyj resztę plamy lub wybierz „Wyczyść całość”.";
        canvas.setPointerCapture(e.pointerId);
        pointer = e.pointerId;
        offset = e.clientX >= canvas.getBoundingClientRect().left + canvas.clientWidth / 2 ? 480 : 0;
        move(e);
      });
      on(canvas, "pointermove", move);
      on(canvas, "lostpointercapture", end);
      on(canvas, "pointerup", end);
      on(canvas, "pointercancel", end);
      on(motion, "change", () => { if (motion.matches) { delete canvas.dataset.done; pour(); } });
      pour();
    }).catch(() => { message.textContent = "Nie udało się wczytać próbek. Odśwież stronę, aby spróbować ponownie."; });
  }
  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) init(); }, { threshold: .35 });
    observer.observe(canvas);
  } else init();
  return () => {
    controller.abort();
    observer?.disconnect();
    cancelAnimationFrame(frame);
    video.pause();
  };
}
