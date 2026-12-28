/* Efek ambient: partikel bintang, trail kursor, ripple, tilt, progress, rail.
   Port vanilla dari modul FX codeku izzxd (perilaku sama). */
(function () {
  if (window.__shanzFx) return;
  window.__shanzFx = true;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const $ = (s) => document.querySelector(s);
  const hover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const isDark = () => document.documentElement.dataset.theme === "dark";
  const pg = $(".pg"), bx = $(".bx"), amb = $("#amb"), cur = $(".cur"),
    rail = $(".rail"), rlf = $(".rlf"), rls = $(".rls");
  const ctxBx = bx ? bx.getContext("2d") : null;
  const ctxAmb = amb ? amb.getContext("2d") : null;

  let W = window.innerWidth, H = window.innerHeight, DPR = Math.min(window.devicePixelRatio || 1, 2);
  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    if (bx && ctxBx) { bx.width = Math.round(W * DPR); bx.height = Math.round(H * DPR); ctxBx.setTransform(DPR, 0, 0, DPR, 0, 0); }
    if (amb && ctxAmb) { amb.width = Math.round(W * DPR); amb.height = Math.round(H * DPR); ctxAmb.setTransform(DPR, 0, 0, DPR, 0, 0); }
  }
  resize();
  window.addEventListener("resize", resize);

  /* bintang / partikel ambient */
  const parts = Array.from({ length: W < 700 ? 18 : 34 }, () => {
    const z = .35 + .65 * Math.random(), t = Math.random();
    return {
      x: Math.random() * W, y: Math.random() * H, z,
      s: (4 + 11 * Math.random()) * z,
      v: (.22 + .52 * Math.random()) * z,
      r: 6 * Math.random(), w: (Math.random() - .5) * .028, ph: 6 * Math.random(),
      vx: 0, vy: 0, a: (.09 + .2 * Math.random()) * (.5 + .5 * z),
      k: t < .6 ? 0 : t < .86 ? 1 : 2,
    };
  });

  let mx = -999, my = -999, bxX = 0, bxY = 0, tX = 0, tY = 0, trailOn = false, px = 0, py = 0;
  let pgs = 0, pgr = 0, railP = 0, lastY = window.scrollY, smoothV = 0;
  let tiltEl = null, magEl = null;

  const trail = [];
  function ripple(e) {
    const r = e.target.closest(".go, .btn, .cats button, .lgs button, .mi");
    if (!r || r.hasAttribute("disabled")) return;
    const b = r.getBoundingClientRect(), n = 2.1 * Math.max(b.width, b.height);
    const sp = document.createElement("span");
    sp.className = "rip";
    sp.style.width = n + "px"; sp.style.height = n + "px";
    sp.style.left = e.clientX - b.left - n / 2 + "px";
    sp.style.top = e.clientY - b.top - n / 2 + "px";
    r.appendChild(sp);
    setTimeout(() => sp.remove(), 620);
  }
  function onDown(e) {
    const n = performance.now();
    for (let i = 0; i < 10; i++) trail.push({ x: e.clientX, y: e.clientY, a: 2 * Math.PI * i / 10, t: n });
    ripple(e);
  }
  function onMove(e) {
    mx = e.clientX; my = e.clientY;
    if (hover && cur && e.pointerType === "mouse") {
      tX = e.clientX; tY = e.clientY;
      if (!trailOn) { trailOn = true; bxX = tX; bxY = tY; cur.style.opacity = "1"; }
      cur.classList.toggle("big", !!e.target.closest("a, button, .snippet-card, .snippet-row, .vs-btn, .action-btn"));
    }
    if (hover && e.pointerType === "mouse") {
      const t = e.target.closest(".tl");
      if (tiltEl && tiltEl !== t) { tiltEl.style.setProperty("--rx", "0deg"); tiltEl.style.setProperty("--ry", "0deg"); tiltEl = null; }
      if (t) {
        tiltEl = t;
        const r = t.getBoundingClientRect();
        const rx = (e.clientX - r.left) / (r.width || 1), ry = (e.clientY - r.top) / (r.height || 1);
        t.style.setProperty("--ry", ((rx - .5) * 6).toFixed(2) + "deg");
        t.style.setProperty("--rx", ((.5 - ry) * 5).toFixed(2) + "deg");
        t.style.setProperty("--mx", (100 * rx).toFixed(1) + "%");
        t.style.setProperty("--my", (100 * ry).toFixed(1) + "%");
      }
      const m = e.target.closest(".mg");
      if (magEl && magEl !== m) { magEl.style.translate = "0 0"; magEl = null; }
      if (m) {
        magEl = m;
        const r = m.getBoundingClientRect();
        m.style.translate = ((e.clientX - r.left - r.width / 2) * .2).toFixed(1) + "px " + ((e.clientY - r.top - r.height / 2) * .26).toFixed(1) + "px";
      }
    }
  }
  function onLeave() {
    if (cur) cur.style.opacity = "0";
    if (tiltEl) { tiltEl.style.setProperty("--rx", "0deg"); tiltEl.style.setProperty("--ry", "0deg"); tiltEl = null; }
    if (magEl) { magEl.style.translate = "0 0"; magEl = null; }
  }
  window.addEventListener("pointerdown", onDown, { passive: true });
  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("mouseleave", onLeave);

  /* bintang 8 sudut (sparkle) atau bulat */
  function star(c, x, y, s, rot, kind) {
    c.save(); c.translate(x, y); c.rotate(rot); c.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, rad = i % 2 ? .22 * s : s;
      const dx = Math.cos(a) * rad, dy = Math.sin(a) * rad;
      i === 0 ? c.moveTo(dx, dy) : c.lineTo(dx, dy);
    }
    c.closePath();
    if (kind === 1) { c.lineWidth = 1.2; c.stroke(); } else c.fill();
    c.restore();
  }

  let raf = 0;
  function frame(now) {
    const tNow = typeof now === "number" ? now : performance.now();
    const dark = isDark();
    const colBx = dark ? "244,244,245" : "10,10,10";
    const colAmb = dark ? "#f4f4f5" : "#0a0a0a";
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const tp = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;

    pgs += (tp - pgs) * .14; pgr += (tp - pgr) * .12;
    if (pg) pg.style.transform = "scaleX(" + pgs.toFixed(4) + ")";
    if (rlf && rls && rail) {
      rlf.style.transform = "scaleY(" + pgr.toFixed(4) + ")";
      const rh = rail.clientHeight;
      rls.style.transform = "translate3d(0," + (pgr * rh).toFixed(1) + "px,0) rotate(" + (.35 * window.scrollY).toFixed(1) + "deg)";
    }
    if (hover && cur && trailOn) {
      bxX += (tX - bxX) * .22; bxY += (tY - bxY) * .22;
      cur.style.transform = "translate3d(" + bxX.toFixed(1) + "px," + bxY.toFixed(1) + "px,0)";
    }

    /* trail kursor */
    if (ctxBx) {
      ctxBx.clearRect(0, 0, W, H);
      for (let i = trail.length - 1; i >= 0; i--) {
        const t = trail[i], life = (performance.now() - t.t) / 520;
        if (life >= 1) { trail.splice(i, 1); continue; }
        const a = 1 - life, r1 = 8 + 34 * life, r2 = r1 + 14 * (1 - .6 * life);
        ctxBx.strokeStyle = "rgba(" + colBx + "," + a.toFixed(2) + ")";
        ctxBx.lineWidth = 2; ctxBx.lineCap = "round";
        ctxBx.beginPath();
        ctxBx.moveTo(t.x + Math.cos(t.a) * r1, t.y + Math.sin(t.a) * r1);
        ctxBx.lineTo(t.x + Math.cos(t.a) * r2, t.y + Math.sin(t.a) * r2);
        ctxBx.stroke();
      }
    }

    /* partikel ambient */
    if (ctxAmb) {
      ctxAmb.clearRect(0, 0, W, H);
      const dv = window.scrollY - lastY;
      lastY = window.scrollY;
      smoothV += (dv - smoothV) * .14;
      for (const p of parts) {
        const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
        if (d2 < 18000) {
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / 134) * 1.4;
          p.vx += dx / d * f; p.vy += dy / d * f;
        }
        p.vx += .012 * Math.sin(tNow / 1400 + p.ph) + .01 * smoothV * p.z * Math.sin(3 * p.ph);
        p.vy += -(.045 * smoothV) * p.z;
        p.vx *= .94; p.vy *= .93;
        p.x += p.vx + .28 * Math.sin(tNow / 1800 + p.ph);
        p.y += p.vy + p.v;
        p.r += p.w + .004 * smoothV * p.z;
        if (p.y > H + 24) { p.y = -24; p.x = Math.random() * W; }
        else if (p.y < -40) { p.y = H + 24; p.x = Math.random() * W; }
        if (p.x < -24) p.x = W + 24;
        if (p.x > W + 24) p.x = -24;
        ctxAmb.globalAlpha = p.k === 2 ? Math.min(.75, 2.1 * p.a) : p.a;
        ctxAmb.fillStyle = p.k === 2 ? "#FFC531" : colAmb;
        ctxAmb.strokeStyle = colAmb;
        star(ctxAmb, p.x, p.y, p.s, p.r, p.k);
      }
      ctxAmb.globalAlpha = 1;
    }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
})();
