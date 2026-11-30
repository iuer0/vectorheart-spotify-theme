// Vectorheart — cintes de crom animades (port del fons de iuer0.com)
(function vectorheart() {
  const host = document.querySelector(".Root__main-view");
  if (!host) { setTimeout(vectorheart, 400); return; }
  if (document.getElementById("iu-fx")) return;

  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cv = document.createElement("canvas");
  cv.id = "iu-fx";
  host.appendChild(cv);
  const ctx = cv.getContext("2d");
  let W = 1, H = 1;
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = host.clientWidth || 1; H = host.clientHeight || 1;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  new ResizeObserver(resize).observe(host); resize();

  const rnd = (a, b) => a + Math.random() * (b - a);
  const RIB = Array.from({ length: 14 }, (_, i) => ({
    a: (i / 14) * Math.PI + rnd(-.2, .2), amp: rnd(30, 120), f: rnd(1.2, 3),
    s: rnd(.15, .45), p: rnd(0, 6), w: rnd(5, 34), dark: Math.random() < .35
  }));
  const RIB2 = Array.from({ length: 6 }, (_, i) => ({
    a: (i / 6) * Math.PI + rnd(-.3, .3), amp: rnd(15, 60), f: rnd(1.5, 3.5),
    s: rnd(.2, .5), p: rnd(0, 6), w: rnd(3, 16), dark: Math.random() < .4
  }));
  const HAIR = Array.from({ length: 22 }, () => ({
    a: rnd(0, Math.PI), amp: rnd(10, 80), f: rnd(.8, 2.5), s: rnd(.1, .3), p: rnd(0, 6), blue: Math.random() < .3
  }));

  // colors [dia, nit]
  const P = {
    e0: [[255,255,255,0],[140,180,255,0]], e1: [[255,255,255,.95],[150,185,245,.55]],
    midL: [[127,182,255,1],[30,66,140,1]], midD: [[15,47,110,1],[8,20,48,1]],
    wh: [[255,255,255,1],[170,205,255,.95]], m2L: [[63,134,238,1],[40,100,210,1]], m2D: [[27,79,176,1],[18,45,110,1]],
    ice: [[234,244,255,1],[70,110,190,.9]], e2: [[160,200,255,.7],[60,100,190,.5]],
    top: [[255,255,255,.95],[175,210,255,.6]], bot: [[10,30,70,.45],[0,0,0,.55]],
    hB: [[47,124,246,.5],[80,145,255,.45]], hI: [[11,15,23,.28],[190,210,240,.14]],
    rI: [[11,15,23,.18],[190,210,240,.12]], rB: [[47,124,246,.3],[80,145,255,.3]]
  };
  const C = {};
  let night = null;
  function isNight() {
    const v = getComputedStyle(document.documentElement).getPropertyValue("--spice-main").trim().replace("#", "");
    if (v.length < 6) return true;
    const l = parseInt(v.slice(0, 2), 16) * .3 + parseInt(v.slice(2, 4), 16) * .59 + parseInt(v.slice(4, 6), 16) * .11;
    return l < 110;
  }
  function colors() {
    const n = isNight();
    if (n === night) return;
    night = n;
    const i = n ? 1 : 0;
    for (const k in P) { const c = P[k][i]; C[k] = `rgba(${c[0]},${c[1]},${c[2]},${c[3]})`; }
    cv.style.mixBlendMode = n ? "screen" : "normal";
    cv.style.opacity = n ? ".85" : ".55";
  }

  function path(r, t, cx, cy, L, steps) {
    const ca = Math.cos(r.a), sa = Math.sin(r.a), pts = [];
    for (let i = 0; i <= steps; i++) {
      const u = i / steps, along = (u - .5) * L;
      const off = Math.sin(u * r.f * Math.PI + t * r.s + r.p) * r.amp;
      pts.push([cx + ca * along - sa * off, cy + sa * along + ca * off, u]);
    }
    return pts;
  }
  function ribbon(r, t, cx, cy, L) {
    const pts = path(r, t, cx, cy, L, 60), top = [], bot = [];
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
      let tx = b[0] - a[0], ty = b[1] - a[1]; const len = Math.hypot(tx, ty) || 1;
      const nx = -ty / len, ny = tx / len;
      const w = r.w * Math.pow(Math.sin(Math.PI * p[2]), 1.3) * (.5 + .5 * Math.sin(p[2] * 6 + t * r.s * 2 + r.p));
      top.push([p[0] + nx * w / 2, p[1] + ny * w / 2]);
      bot.push([p[0] - nx * w / 2, p[1] - ny * w / 2]);
    }
    const g = ctx.createLinearGradient(pts[0][0], pts[0][1], pts[pts.length - 1][0], pts[pts.length - 1][1]);
    g.addColorStop(0, C.e0); g.addColorStop(.22, C.e1);
    g.addColorStop(.38, r.dark ? C.midD : C.midL); g.addColorStop(.47, C.wh);
    g.addColorStop(.58, r.dark ? C.m2D : C.m2L); g.addColorStop(.72, C.ice);
    g.addColorStop(.85, C.e2); g.addColorStop(1, C.e0);
    ctx.beginPath();
    top.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    for (let i = bot.length - 1; i >= 0; i--) ctx.lineTo(bot[i][0], bot[i][1]);
    ctx.closePath(); ctx.fillStyle = g; ctx.globalAlpha = .9; ctx.fill();
    ctx.lineWidth = 1; ctx.strokeStyle = C.top;
    ctx.beginPath(); top.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    ctx.strokeStyle = C.bot; ctx.lineWidth = .8;
    ctx.beginPath(); bot.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    ctx.globalAlpha = 1;
  }

  let last = 0;
  function frame(ms) {
    if (!REDUCED) requestAnimationFrame(frame);
    if (document.hidden || ms - last < 33) return;   // ~30 fps
    last = ms;
    const t = ms / 1000;
    colors();
    ctx.clearRect(0, 0, W, H);
    const cx = W * .56, cy = H * .35, L = Math.max(W, H) * 1.7;
    for (const h of HAIR) {
      const pts = path(h, t, cx, cy, L, 40);
      ctx.strokeStyle = h.blue ? C.hB : C.hI; ctx.lineWidth = .7;
      ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    }
    ctx.lineWidth = .6;
    for (let k = 1; k <= 4; k++) {
      ctx.strokeStyle = k % 2 ? C.rI : C.rB;
      ctx.beginPath(); ctx.ellipse(cx, cy, 90 * k + Math.sin(t * .4 + k) * 6, 40 * k, -.35, 0, Math.PI * 2); ctx.stroke();
    }
    for (const r of RIB2) ribbon(r, t, W * .86, H * .8, Math.max(W, H) * .55);
    for (const r of RIB) ribbon(r, t, cx, cy, L * .8);
  }
  requestAnimationFrame(frame);
})();
