/* Interactive toy models. Plain canvas, no libraries.
   Each demo is self-contained and only runs while it is on screen. */
{
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const rnd = (() => { let s = 20261130; return () => (s = s * 16807 % 2147483647) / 2147483647; })();
const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
const C = { deep: "#0a4d72", bg: "#083b58", dna: "#3ff0d2", dna2: "#1fc4b0", coral: "#ff4f6d", gold: "#ffc83d", violet: "#a78bff", white: "#ffffff" };

/* canvas + loop helper: DPR sizing, pause off-screen, play/pause */
function stage(canvas, frame) {
  const ctx = canvas.getContext("2d");
  const st = { ctx, W: 0, H: 0, running: !RM, visible: false, t: 0 };
  const size = () => {
    const r = canvas.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    st.W = r.width; st.H = r.height;
    canvas.width = Math.max(1, r.width * d); canvas.height = Math.max(1, r.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    st.onresize && st.onresize();
    frame(st, true);
  };
  const ro = new ResizeObserver(size); ro.observe(canvas);
  const io = new IntersectionObserver(es => { st.visible = es[0].isIntersecting; }); io.observe(canvas);
  const tick = () => { if (st.running && st.visible && st.W) { st.t++; frame(st, false); } requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
  st.redraw = () => st.W && frame(st, true);
  return st;
}
function playButton(btn, st) {
  if (!btn) return;
  const label = () => btn.textContent = st.running ? "Pause" : "Run";
  btn.addEventListener("click", () => { st.running = !st.running; label(); });
  label();
}

/* ============ 1. HERO: proteins searching along a double helix ============ */
const hero = document.getElementById("hero-canvas");
if (hero) {
  let rot = 0, drag = null, found = 0;
  const BP = 10.5; let NB = 90;
  const prots = Array.from({ length: 4 }, (_, i) => ({ s: rnd() * NB, bound: i % 2 === 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, flash: 0 }));
  const crowd = Array.from({ length: 46 }, () => ({ x: rnd(), y: rnd(), r: 3 + rnd() * 9, v: (rnd() - .5) * .0004 }));
  let target = 60;
  const geo = st => {
    const wide = false, big = st.W >= 460;
    const x0 = -20, x1 = st.W + 20;
    const R = Math.max(26, Math.min(st.H * .085, 48));
    const dx = R * .3;
    NB = Math.max(20, Math.round((x1 - x0) / dx));
    return { x0, x1, cy: st.H * .79, R, dx, wide, big };
  };
  /* chromatin fibre folding into domains, left of the helix */
  const PN = 72, PD = i => Math.floor(i / 18), PCOL = ["#3ff0d2", "#ff4f6d", "#a78bff", "#ffc83d"];
  let PX = [], pf = 0, psc = 0, prot = 0;
  const pinit = () => { PX = []; let a = [0, 0, 0]; for (let i = 0; i < PN; i++) { PX.push(a.slice()); const u = Math.random() * 6.28, v = Math.acos(2 * Math.random() - 1) * .6; a = [a[0] + Math.cos(v), a[1] + Math.sin(v) * Math.cos(u), a[2] + Math.sin(v) * Math.sin(u)]; } pf = 0; };
  const PF = Array.from({ length: PN }, () => [0, 0, 0]);
  const pstep = eps => {
    for (const f of PF) f[0] = f[1] = f[2] = 0;
    for (let i = 0; i < PN; i++) for (let j = i + 1; j < PN; j++) {
      const d0 = PX[j][0] - PX[i][0], d1 = PX[j][1] - PX[i][1], d2 = PX[j][2] - PX[i][2], r = Math.sqrt(d0 * d0 + d1 * d1 + d2 * d2) || 1e-6;
      let f = 0;
      if (j === i + 1) f += 60 * (r - 1);
      if (r < 1) f -= 40 * (1 - r);
      else if (j > i + 2 && r < 2.4 && PD(i) === PD(j)) f += eps * 3 * (2.4 - r) * (r - 1) / 1.4;
      F0(i, j, f, d0, d1, d2, r);
    }
    for (let i = 0; i < PN; i++) for (let k = 0; k < 3; k++) PX[i][k] += Math.max(-.3, Math.min(.3, PF[i][k] * .006)) + .055 * gauss();
  };
  const F0 = (i, j, f, d0, d1, d2, r) => { PF[i][0] += f * d0 / r; PF[i][1] += f * d1 / r; PF[i][2] += f * d2 / r; PF[j][0] -= f * d0 / r; PF[j][1] -= f * d1 / r; PF[j][2] -= f * d2 / r; };
  pinit(); for (let k = 0; k < 2500; k++) pstep(1.7); pf = 450;
  const drawPolymer = (ctx, st, g, still) => {
    const box = g.fbox;
    const bw = box[2] - box[0], bh = box[3] - box[1];
    let phase = "Folding into domains";
    if (!still) {
      pf++; const cyc = pf % 1300;
      const eps = cyc < 450 ? 1.7 * cyc / 450 : cyc < 1050 ? 1.7 : 0;
      if (cyc >= 1050) phase = "Unfolding";
      for (let k = 0; k < 8; k++) pstep(eps);
      if (!drag) prot += .004;
    }
    if (pf % 1300 >= 1050) phase = "Unfolding";
    let cx = 0, cy = 0, cz = 0; for (const p of PX) { cx += p[0]; cy += p[1]; cz += p[2]; } cx /= PN; cy /= PN; cz /= PN;
    let ex = 0; for (const p of PX) ex += (p[0] - cx) ** 2 + (p[1] - cy) ** 2 + (p[2] - cz) ** 2; ex = Math.sqrt(ex / PN) * 1.45;
    const tsc = Math.min(bw, bh) / (2 * ex + 2); psc = psc ? psc + (tsc - psc) * .03 : tsc;
    const ang = prot + rot * .5, cr = Math.cos(ang), sr = Math.sin(ang), mx = (box[0] + box[2]) / 2, my = (box[1] + box[3]) / 2 + 10;
    const P = PX.map((p, i) => { const x = p[0] - cx, z = p[2] - cz; return { x: mx + (x * cr - z * sr) * psc, y: my + (p[1] - cy) * psc, z: x * sr + z * cr, i }; });
    ctx.save(); ctx.beginPath(); ctx.rect(box[0] + 2, box[1] + 26, bw - 4, bh - 28); ctx.clip();
    ctx.lineCap = "round"; ctx.lineWidth = Math.max(2, psc * .28);
    for (let i = 0; i < PN - 1; i++) { ctx.strokeStyle = PCOL[PD(i)] + "88"; ctx.beginPath(); ctx.moveTo(P[i].x, P[i].y); ctx.lineTo(P[i + 1].x, P[i + 1].y); ctx.stroke(); }
    [...P].sort((a, b) => a.z - b.z).forEach(p => {
      const r = Math.max(3.5, psc * .46) * (1 + p.z / (ex * 3 + 4));
      ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.fillStyle = PCOL[PD(p.i)]; ctx.fill();
      ctx.beginPath(); ctx.arc(p.x - r * .3, p.y - r * .32, r * .38, 0, 7); ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.fill();
    });
    ctx.restore();
    ctx.font = "500 13px Inter, sans-serif"; ctx.fillStyle = "rgba(255,255,255,.78)";
    ctx.fillText(g.big ? "Chromatin: " + phase.toLowerCase() : "Chromatin domains", box[0] + 10, box[1] + 18);
  };
  /* the nucleus: chromosome territories as confined polymers */
  const TK = 6, TN = 34, TCOL = ["#3ff0d2", "#ff4f6d", "#a78bff", "#ffc83d", "#6cc8ff", "#ff8ad8"];
  const terr = Array.from({ length: TK }, (_, k) => {
    const a = k / TK * 6.283 + .4, rr = .5, c = [Math.cos(a) * rr, Math.sin(a) * rr];
    let x = c[0], y = c[1], an = rnd() * 6.28; const b = [];
    for (let i = 0; i < TN; i++) { b.push([x, y]); an += gauss() * 1.2; x += Math.cos(an) * .075; y += Math.sin(an) * .075; }
    return { c, b };
  });
  const nstep = () => {
    for (const t of terr) {
      const B = t.b;
      for (let i = 0; i < TN; i++) {
        const p = B[i]; let fx = .007 * (t.c[0] - p[0]), fy = .007 * (t.c[1] - p[1]);
        for (const j of [i - 1, i + 1]) { const q = B[j]; if (!q) continue; const dx = q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy) || 1e-6, f = .3 * (d - .075) / d; fx += f * dx; fy += f * dy; }
        for (let j = 0; j < TN; j++) { if (Math.abs(j - i) < 2) continue; const q = B[j], dx = p[0] - q[0], dy = p[1] - q[1], d = Math.hypot(dx, dy); if (d < .07 && d > 0) { fx += .25 * (.07 - d) * dx / d; fy += .25 * (.07 - d) * dy / d; } }
        p[0] += fx + gauss() * .006; p[1] += fy + gauss() * .006;
        const r = Math.hypot(p[0], p[1]); if (r > .88) { p[0] *= .88 / r; p[1] *= .88 / r; }
      }
    }
  };
  for (let k = 0; k < 200; k++) nstep();
  const pores = Array.from({ length: 30 }, (_, i) => i / 30 * 6.283 + rnd() * .1);
  const layout = (st, g) => {
    if (g.wide) { g.nx = st.W * .17; g.ny = st.H * .23; g.nr = Math.min(st.W * .11, st.H * .155); g.fbox = [st.W * .36, st.H * .07, st.W * .6, st.H * .4]; }
    else { g.nr = Math.min(st.W * .2, st.H * .21); g.nx = st.W * .05 + g.nr; g.ny = st.H * .06 + g.nr + 4; g.fbox = [st.W * .53, st.H * .05, st.W - 14, st.H * .54]; }
  };
  const drawNucleus = (ctx, st, g, still) => {
    if (!still) for (let k = 0; k < 2; k++) nstep();
    const { nx, ny, nr } = g;
    const gr = ctx.createRadialGradient(nx - nr * .3, ny - nr * .3, nr * .1, nx, ny, nr);
    gr.addColorStop(0, "rgba(255,255,255,.16)"); gr.addColorStop(1, "rgba(255,255,255,.04)");
    ctx.beginPath(); ctx.arc(nx, ny, nr, 0, 7); ctx.fillStyle = gr; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = "rgba(160,230,255,.7)"; ctx.stroke();
    ctx.fillStyle = "rgba(4,40,64,.45)"; ctx.beginPath(); ctx.ellipse(nx + nr * .08, ny + nr * .05, nr * .16, nr * .12, .5, 0, 7); ctx.fill();
    for (const a of pores) { ctx.beginPath(); ctx.arc(nx + Math.cos(a) * nr, ny + Math.sin(a) * nr, 2.6, 0, 7); ctx.fillStyle = "#ffffff"; ctx.fill(); }
    terr.forEach((t, k) => {
      ctx.strokeStyle = TCOL[k]; ctx.globalAlpha = .55; ctx.lineWidth = Math.max(2, nr * .035); ctx.lineJoin = "round";
      ctx.beginPath(); t.b.forEach(([x, y], i) => i ? ctx.lineTo(nx + x * nr, ny + y * nr) : ctx.moveTo(nx + x * nr, ny + y * nr)); ctx.stroke();
      ctx.globalAlpha = 1; ctx.fillStyle = TCOL[k];
      t.b.forEach(([x, y], i) => { if (i % 2) return; ctx.beginPath(); ctx.arc(nx + x * nr, ny + y * nr, Math.max(2.2, nr * .03), 0, 7); ctx.fill(); });
    });
    /* zoom: a square in the nucleus magnified into the chromatin panel, and the panel into the DNA */
    const zs = nr * .2, zx = nx + nr * .32, zy = ny - nr * .38, b = g.fbox;
    ctx.setLineDash([4, 5]); ctx.lineWidth = 1.3; ctx.strokeStyle = "rgba(255,255,255,.55)";
    ctx.strokeRect(zx, zy, zs, zs);
    ctx.beginPath(); ctx.moveTo(zx + zs, zy); ctx.lineTo(b[0], b[1]); ctx.moveTo(zx + zs, zy + zs); ctx.lineTo(b[0], b[3]); ctx.stroke();
    ctx.setLineDash([]); ctx.strokeStyle = "rgba(255,255,255,.28)"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(b[0], b[1], b[2] - b[0], b[3] - b[1], 14) : ctx.rect(b[0], b[1], b[2] - b[0], b[3] - b[1]); ctx.stroke();
    ctx.setLineDash([4, 5]); ctx.strokeStyle = "rgba(255,255,255,.4)"; ctx.lineWidth = 1.3; ctx.beginPath();
    if (g.wide) { const mx = b[2], my = (b[1] + b[3]) / 2; ctx.moveTo(mx, my - 20); ctx.lineTo(g.x0 - 6, g.cy - g.R * 1.3); ctx.moveTo(mx, my + 20); ctx.lineTo(g.x0 - 6, g.cy + g.R * 1.3); }
    else { ctx.moveTo(b[0] + 20, b[3]); ctx.lineTo(st.W * .12, g.cy - g.R - 12); ctx.moveTo(b[2] - 20, b[3]); ctx.lineTo(st.W * .9, g.cy - g.R - 38); }
    ctx.stroke(); ctx.setLineDash([]);
    ctx.font = "500 13px Inter, sans-serif"; ctx.fillStyle = "rgba(255,255,255,.85)";
    const lab = g.big ? "Genome: ~2 m of DNA in a ~10 µm nucleus" : "Genome in a nucleus";
    ctx.fillText(lab, Math.max(12, nx - nr), ny + nr + 24);
  };
  const axisY = (g, i, t) => g.cy + Math.sin(i * .05 + t * .004) * g.R * .55;
  const pt = (g, i, strand, t) => {
    const th = i / BP * 2 * Math.PI + rot + (strand ? 2.4 : 0);
    return { x: g.x0 + i * g.dx, y: axisY(g, i, t) + Math.sin(th) * g.R, z: Math.cos(th) };
  };
  const st = stage(hero, (st, still) => {
    const { ctx, W, H, t } = st, g = geo(st);
    if (target > NB - 4) target = Math.floor(NB * .7);
    for (const p of prots) if (p.s > NB) p.s = NB * rnd();
    if (!still && !drag) rot += .012;
    ctx.clearRect(0, 0, W, H);
    layout(st, g);
    drawNucleus(ctx, st, g, still);
    drawPolymer(ctx, st, g, still);
    ctx.font = "500 13px Inter, sans-serif"; ctx.fillStyle = "rgba(255,255,255,.78)";
    ctx.textAlign = "right"; ctx.fillText(g.big ? "DNA: a protein searching for its target" : "DNA: protein search", st.W - 16, g.cy - g.R - 20); ctx.textAlign = "start";
    /* crowders: background macromolecules */
    for (const c of crowd) {
      if (!still) { c.x += c.v; if (c.x < -.05) c.x = 1.05; if (c.x > 1.05) c.x = -.05; }
      ctx.beginPath(); ctx.arc(c.x * W, c.y * H, c.r, 0, 7); ctx.fillStyle = "rgba(63,240,210,.07)"; ctx.fill();
    }
    /* collect drawables, sort by depth */
    const items = [];
    for (let i = 0; i <= NB; i++) {
      const a = pt(g, i, 0, t), b = pt(g, i, 1, t);
      items.push({ z: (a.z + b.z) / 2 - .01, k: "rung", a, b, i });
      items.push({ z: a.z, k: "bead", p: a, s: 0 }); items.push({ z: b.z, k: "bead", p: b, s: 1 });
      if (i < NB) { const a2 = pt(g, i + 1, 0, t), b2 = pt(g, i + 1, 1, t);
        items.push({ z: (a.z + a2.z) / 2 - .02, k: "seg", a, b: a2, s: 0 }); items.push({ z: (b.z + b2.z) / 2 - .02, k: "seg", a: b, b: b2, s: 1 }); }
    }
    /* proteins */
    for (const p of prots) {
      if (!still) {
        if (p.bound) {
          p.s += gauss() * .35;
          if (p.s < 0 || p.s > NB || rnd() < .006) { p.bound = false; p.vx = gauss() * 2; p.vy = -(1 + rnd() * 2); }
          if (Math.abs(p.s - target) < .8) { found++; p.flash = 40; target = Math.floor(10 + rnd() * (NB - 20)); p.bound = false; p.vy = -3; }
        } else {
          p.vx = p.vx * .96 + gauss() * .35; p.vy = p.vy * .96 + gauss() * .35;
          p.x += p.vx; p.y += p.vy;
          if (p.x < g.x0 || p.x > W) p.vx *= -1, p.x = Math.max(g.x0, Math.min(W, p.x));
          const ylo = Math.max(40, g.cy - g.R * 2.5), yhi = g.cy + g.R * 2.5; if (p.y < ylo || p.y > yhi) p.vy *= -1, p.y = Math.max(ylo, Math.min(yhi, p.y));
          const i = (p.x - g.x0) / g.dx;
          if (i > 0 && i < NB && Math.abs(p.y - axisY(g, i, t)) < g.R * .9 && rnd() < .08) { p.bound = true; p.s = i; }
        }
        if (p.flash) p.flash--;
      }
      if (p.bound) {
        const th = p.s / BP * 2 * Math.PI + rot + 1.2; /* rotation-coupled sliding: follows the groove */
        p.x = g.x0 + p.s * g.dx; p.y = axisY(g, p.s, t) + Math.sin(th) * g.R * .55; p.z = Math.cos(th) * 1.1;
      } else p.z = .3;
      items.push({ z: p.z, k: "prot", p });
    }
    items.sort((u, v) => u.z - v.z);
    const BASE = ["#3ff0d2", "#5fc7d9", "#9fe8b8", "#c8f0ea"];
    for (const it of items) {
      const sh = .45 + .55 * (it.z + 1) / 2;
      if (it.k === "rung") {
        const tg = it.i === target;
        ctx.strokeStyle = tg ? C.gold : BASE[it.i * 7 % 4]; ctx.globalAlpha = tg ? 1 : .2 + .45 * sh; ctx.lineWidth = tg ? 4 : 2.2;
        ctx.beginPath(); ctx.moveTo(it.a.x, it.a.y); ctx.lineTo(it.b.x, it.b.y); ctx.stroke(); ctx.globalAlpha = 1;
      } else if (it.k === "seg") {
        ctx.strokeStyle = it.s ? `rgba(31,196,176,${.3 + .7 * sh})` : `rgba(210,255,246,${.3 + .7 * sh})`; ctx.lineWidth = g.R * .1 + 1.5; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(it.a.x, it.a.y); ctx.lineTo(it.b.x, it.b.y); ctx.stroke();
      } else if (it.k === "bead") {
        const r = (g.R * .075 + 2) * (.75 + .35 * sh);
        ctx.beginPath(); ctx.arc(it.p.x, it.p.y, r, 0, 7);
        ctx.fillStyle = it.s ? `rgba(31,196,176,${.35 + .65 * sh})` : `rgba(210,255,246,${.35 + .65 * sh})`; ctx.fill();
      } else {
        const p = it.p, r = g.R * .3 + 5;
        if (p.flash) { ctx.beginPath(); ctx.arc(p.x, p.y, r + (40 - p.flash) * 1.5, 0, 7); ctx.strokeStyle = `rgba(255,200,61,${p.flash / 40})`; ctx.lineWidth = 3; ctx.stroke(); }
        const gr = ctx.createRadialGradient(p.x - r * .35, p.y - r * .35, r * .1, p.x, p.y, r);
        gr.addColorStop(0, "#ffb3c0"); gr.addColorStop(1, p.bound ? C.coral : "#d93655");
        ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.fillStyle = gr; ctx.fill();
      }
    }
    const fe = document.getElementById("hero-found"); if (fe) fe.textContent = found;
  });
  hero.addEventListener("pointerdown", e => { drag = e.clientX; hero.setPointerCapture(e.pointerId); });
  hero.addEventListener("pointermove", e => { if (drag !== null) { rot += (e.clientX - drag) * .01; drag = e.clientX; if (!st.running) st.redraw(); } });
  hero.addEventListener("pointerup", () => drag = null);
  if (RM) { const b = document.getElementById("hero-play"); if (b) { b.hidden = false; playButton(b, st); } }
}

/* ============ 2. Facilitated diffusion: 3D diffusion + 1D sliding ============ */
const fd = document.getElementById("fd-canvas");
if (fd) {
  const $ = id => document.getElementById(id);
  const slide = $("fd-slide"), crowdIn = $("fd-crowd");
  let walkers = [], crowders = [], times = [], slideSteps = 0, allSteps = 0, dna = [];
  const NW = 10, CAP = 7, TW = 0.018;
  const yDNA = (x, st) => st.H * .5 + Math.sin(x / st.W * 2 * Math.PI * 1.5) * st.H * .16;
  const build = st => {
    dna = []; for (let x = 0; x <= st.W; x += 4) dna.push([x, yDNA(x, st)]);
    const n = Math.round(+crowdIn.value / 100 * (st.W * st.H) / 650);
    crowders = Array.from({ length: n }, () => {
      let c; do c = { x: Math.random() * st.W, y: Math.random() * st.H, r: 7 + Math.random() * 7 }; while (Math.abs(c.y - yDNA(c.x, st)) < c.r + 6);
      return c;
    });
    walkers = Array.from({ length: NW }, () => spawn(st)); times = []; slideSteps = allSteps = 0;
  };
  const free = (x, y) => crowders.every(c => (x - c.x) ** 2 + (y - c.y) ** 2 > c.r * c.r);
  const spawn = st => { let w; do w = { x: Math.random() * st.W, y: Math.random() * st.H, b: false, s: 0, t: 0, trail: [] }; while (!free(w.x, w.y) || Math.abs(w.y - yDNA(w.x, st)) < 30); return w; };
  const step = st => {
    const res = +slide.value, koff = res > 0 ? 1 / (res * 6) : 1, tx = st.W * .78;
    for (let k = 0; k < NW; k++) {
      const w = walkers[k]; w.t++; allSteps++;
      if (w.b) {
        slideSteps++;
        w.x += gauss() * 2.2; w.y = yDNA(w.x, st);
        if (Math.random() < koff || w.x < 0 || w.x > st.W) { w.b = false; w.y += (Math.random() < .5 ? -1 : 1) * (CAP + 2); }
      } else {
        const nx = w.x + gauss() * 5, ny = w.y + gauss() * 5;
        if (free(nx, ny)) { w.x = Math.max(0, Math.min(st.W, nx)); w.y = Math.max(0, Math.min(st.H, ny)); }
        if (Math.abs(w.y - yDNA(w.x, st)) < CAP) { if (res > 0) w.b = true; }
      }
      if (Math.abs(w.x - tx) < st.W * TW && Math.abs(w.y - yDNA(w.x, st)) < CAP) { times.push(w.t); if (times.length > 400) times.shift(); walkers[k] = spawn(st); }
    }
  };
  const st = stage(fd, (st, still) => {
    const { ctx, W, H } = st;
    if (!dna.length) build(st);
    if (!still) for (let i = 0; i < 40; i++) step(st);
    for (const w of walkers) { w.trail.push(w.x, w.y); if (w.trail.length > 80) w.trail.splice(0, 2); }
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    for (const c of crowders) { ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, 7); ctx.fillStyle = "rgba(167,139,255,.22)"; ctx.fill(); ctx.strokeStyle = "rgba(167,139,255,.45)"; ctx.lineWidth = 1; ctx.stroke(); }
    ctx.lineWidth = 5; ctx.strokeStyle = C.dna2; ctx.beginPath(); dna.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    ctx.lineWidth = 1.5; ctx.strokeStyle = C.dna; ctx.stroke();
    const tx = W * .78; ctx.lineWidth = 8; ctx.strokeStyle = C.gold; ctx.beginPath();
    for (let x = tx - W * TW; x <= tx + W * TW; x += 2) { const y = yDNA(x, st); x === tx - W * TW ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
    for (const w of walkers) {
      ctx.strokeStyle = w.b ? "rgba(255,79,109,.75)" : "rgba(255,255,255,.22)"; ctx.lineWidth = 1.2; ctx.beginPath();
      for (let i = 0; i < w.trail.length; i += 2) i ? ctx.lineTo(w.trail[i], w.trail[i + 1]) : ctx.moveTo(w.trail[i], w.trail[i + 1]); ctx.stroke();
      ctx.beginPath(); ctx.arc(w.x, w.y, 5, 0, 7); ctx.fillStyle = w.b ? C.coral : "#ffd3dc"; ctx.fill();
    }
    if (st.t % 10 === 0 || still) {
      const mean = times.length ? times.reduce((a, b) => a + b, 0) / times.length : 0;
      $("fd-time").textContent = times.length ? Math.round(mean).toLocaleString() : "…";
      $("fd-n").textContent = times.length;
      $("fd-frac").textContent = allSteps ? Math.round(slideSteps / allSteps * 100) + "%" : "0%";
    }
  });
  st.onresize = () => { dna = []; };
  const sync = () => { $("fd-slide-o").textContent = +slide.value ? slide.value : "off"; $("fd-crowd-o").textContent = crowdIn.value + "%"; };
  slide.addEventListener("input", () => { sync(); times = []; slideSteps = allSteps = 0; });
  crowdIn.addEventListener("input", () => { sync(); dna = []; });
  $("fd-reset").addEventListener("click", () => { dna = []; });
  sync(); playButton($("fd-play"), st);
}

/* ============ 3. Chromatin polymer + live contact map ============ */
const pc = document.getElementById("poly-canvas"), mc = document.getElementById("map-canvas");
if (pc && mc) {
  const $ = id => document.getElementById(id);
  const N = 60, dom = i => i < 20 ? 0 : i < 40 ? 1 : 2;
  const anchors = [[3, 17], [22, 38], [42, 57]];
  let X, map, rotY = 0;
  const init = () => {
    X = []; let p = [0, 0, 0];
    for (let i = 0; i < N; i++) { X.push(p.slice()); const a = Math.random() * 6.28, b = Math.acos(2 * Math.random() - 1); p = [p[0] + Math.sin(b) * Math.cos(a), p[1] + Math.sin(b) * Math.sin(a), p[2] + Math.cos(b)]; }
    map = new Float32Array(N * N);
  };
  init();
  const F = Array.from({ length: N }, () => [0, 0, 0]);
  const step = () => {
    const eps = +$("poly-tad").value / 100 * 1.6, loops = $("poly-loop").checked, dt = .006, T = 1;
    for (const f of F) f[0] = f[1] = f[2] = 0;
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const d0 = X[j][0] - X[i][0], d1 = X[j][1] - X[i][1], d2 = X[j][2] - X[i][2], r = Math.sqrt(d0 * d0 + d1 * d1 + d2 * d2) || 1e-6;
      let f = 0;
      if (j === i + 1) f += 60 * (r - 1);
      if (r < 1) f -= 40 * (1 - r);
      else if (j > i + 2 && r < 2.2 && dom(i) === dom(j)) f += eps * 3 * (2.2 - r) * (r - 1) / 1.2;
      if (loops) for (const [a, b] of anchors) if (i === a && j === b) f += 30 * (r - 1.1);
      F[i][0] += f * d0 / r; F[i][1] += f * d1 / r; F[i][2] += f * d2 / r;
      F[j][0] -= f * d0 / r; F[j][1] -= f * d1 / r; F[j][2] -= f * d2 / r;
    }
    const s = Math.sqrt(2 * T * dt);
    for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) X[i][k] += Math.max(-.3, Math.min(.3, F[i][k] * dt)) + s * gauss() * .5;
  };
  const accumulate = () => {
    for (let k = 0; k < map.length; k++) map[k] *= .995;
    for (let i = 0; i < N; i++) for (let j = i; j < N; j++) {
      const r2 = (X[j][0] - X[i][0]) ** 2 + (X[j][1] - X[i][1]) ** 2 + (X[j][2] - X[i][2]) ** 2;
      if (r2 < 2.6) { map[i * N + j] += .005; map[j * N + i] = map[i * N + j]; }
    }
  };
  const DC = ["#3ff0d2", "#ff8a6e", "#ffc83d"];
  const sp = stage(pc, (st, still) => {
    const { ctx, W, H } = st;
    if (!still) { for (let k = 0; k < 12; k++) step(); accumulate(); rotY += .006; }
    let cx = 0, cy = 0, cz = 0; for (const p of X) { cx += p[0]; cy += p[1]; cz += p[2]; } cx /= N; cy /= N; cz /= N;
    let rg = 0; for (const p of X) rg += (p[0] - cx) ** 2 + (p[1] - cy) ** 2 + (p[2] - cz) ** 2; rg = Math.sqrt(rg / N);
    const sc = Math.min(W, H) / (rg * 3.4 + 2.5), cr = Math.cos(rotY), sr = Math.sin(rotY);
    const P = X.map((p, i) => { const x = p[0] - cx, z = p[2] - cz; return { x: W / 2 + (x * cr - z * sr) * sc, y: H / 2 + (p[1] - cy) * sc, z: x * sr + z * cr, i }; });
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    ctx.lineWidth = Math.max(1.5, sc * .18); ctx.strokeStyle = "rgba(255,255,255,.25)"; ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke();
    if ($("poly-loop").checked) for (const [a, b] of anchors) { ctx.setLineDash([3, 4]); ctx.strokeStyle = "rgba(255,200,61,.7)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(P[a].x, P[a].y); ctx.lineTo(P[b].x, P[b].y); ctx.stroke(); ctx.setLineDash([]); }
    [...P].sort((a, b) => a.z - b.z).forEach(p => {
      const r = Math.max(3, sc * .42) * (1 + p.z / (rg * 6 + 4));
      ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.fillStyle = DC[dom(p.i)]; ctx.fill();
      ctx.beginPath(); ctx.arc(p.x - r * .3, p.y - r * .3, r * .35, 0, 7); ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fill();
    });
    if (st.t % 8 === 0 || still) $("poly-rg").textContent = rg.toFixed(2);
  });
  const sm = stage(mc, (st) => {
    const { ctx, W, H } = st, S = Math.min(W, H) - 34, ox = (W - S) / 2, oy = 26, c = S / N;
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    let mx = 1e-6; for (let k = 0; k < map.length; k++) if (map[k] > mx && k % (N + 1)) mx = map[k];
    ctx.fillStyle = "#fff"; ctx.fillRect(ox, oy, S, S);
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const v = Math.min(1, Math.pow(map[i * N + j] / mx, .6)); if (v < .02) continue;
      ctx.fillStyle = `rgba(214,40,20,${v})`; ctx.fillRect(ox + j * c, oy + i * c, c + .6, c + .6);
    }
    let inD = 0, outD = 0, ni = 0, no = 0;
    for (let i = 0; i < N; i++) for (let j = i + 3; j < N; j++) { if (dom(i) === dom(j)) { inD += map[i * N + j]; ni++; } else { outD += map[i * N + j]; no++; } }
    if (st.t % 8 === 0) $("poly-ratio").textContent = outD > 0 ? ((inD / ni) / (outD / no)).toFixed(1) + "×" : "…";
  });
  sm.running = sp.running;
  const pb = $("poly-play"); playButton(pb, sp); pb.addEventListener("click", () => sm.running = sp.running);
  const sync = () => $("poly-tad-o").textContent = $("poly-tad").value + "%";
  $("poly-tad").addEventListener("input", sync); sync();
  $("poly-reset").addEventListener("click", init);
}

/* ============ 4. Condensates: lattice model of sticky disordered proteins ============ */
const ls = document.getElementById("llps-canvas");
if (ls) {
  const $ = id => document.getElementById(id);
  const GW = 72, GH = 48; let G;
  const fill = () => { const phi = +$("llps-c").value / 100; G = new Uint8Array(GW * GH); for (let k = 0; k < G.length; k++) G[k] = Math.random() < phi ? 1 : 0; };
  fill();
  const idx = (x, y) => ((y + GH) % GH) * GW + (x + GW) % GW;
  const nb = (x, y) => G[idx(x + 1, y)] + G[idx(x - 1, y)] + G[idx(x, y + 1)] + G[idx(x, y - 1)];
  const D = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const sweep = () => {
    const J = +$("llps-j").value / 100 * 1.2;
    for (let n = 0; n < GW * GH; n++) {
      const x = Math.random() * GW | 0, y = Math.random() * GH | 0; if (!G[idx(x, y)]) continue;
      const [dx, dy] = D[Math.random() * 4 | 0], x2 = x + dx, y2 = y + dy; if (G[idx(x2, y2)]) continue;
      const before = nb(x, y); G[idx(x, y)] = 0; const after = nb(x2, y2); G[idx(x, y)] = 1;
      const dE = -J * (after - before);
      if (dE <= 0 || Math.random() < Math.exp(-dE)) { G[idx(x, y)] = 0; G[idx(x2, y2)] = 1; }
    }
  };
  const largest = () => {
    const seen = new Uint8Array(G.length); let best = 0, tot = 0;
    for (let k = 0; k < G.length; k++) {
      if (!G[k]) continue; tot++; if (seen[k]) continue;
      let sz = 0; const q = [k]; seen[k] = 1;
      while (q.length) { const c = q.pop(); sz++; const x = c % GW, y = c / GW | 0; for (const [dx, dy] of D) { const m = idx(x + dx, y + dy); if (G[m] && !seen[m]) { seen[m] = 1; q.push(m); } } }
      best = Math.max(best, sz);
    }
    return tot ? best / tot : 0;
  };
  const st = stage(ls, (st, still) => {
    const { ctx, W, H } = st;
    if (!still) sweep();
    const c = Math.max(W / GW, H / GH), ox = (W - GW * c) / 2, oy = (H - GH * c) / 2;
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) if (G[y * GW + x]) {
      const n = nb(x, y);
      ctx.fillStyle = n >= 3 ? C.violet : n >= 1 ? "rgba(167,139,255,.75)" : "rgba(255,211,220,.85)";
      ctx.beginPath(); ctx.arc(ox + x * c + c / 2, oy + y * c + c / 2, c * .42, 0, 7); ctx.fill();
    }
    if (st.t % 15 === 0 || still) $("llps-big").textContent = Math.round(largest() * 100) + "%";
  });
  const sync = () => { $("llps-j-o").textContent = (+$("llps-j").value / 100 * 1.2).toFixed(2); $("llps-c-o").textContent = $("llps-c").value + "%"; };
  $("llps-j").addEventListener("input", sync);
  $("llps-c").addEventListener("input", () => { sync(); fill(); });
  $("llps-reset").addEventListener("click", fill);
  sync(); playButton($("llps-play"), st);
}

/* ============ 5. Page-header background: a drifting chromatin fibre ============ */
document.querySelectorAll("canvas.fibre").forEach(cv => {
  const N = 160, right = cv.classList.contains("right"); let P = null, box;
  stage(cv, (st, still) => {
    const { ctx, W, H } = st;
    if (!P || still) {
      box = right && W > 760 ? [W * .58, 16, W - 16, H - 16] : [16, 16, W - 16, H - 16];
      const [a, b, c, d] = box; P = []; let x = (a + c) / 2, y = (b + d) / 2, ang = 0;
      for (let i = 0; i < N; i++) { P.push([x, y]); ang += gauss() * .7; let nx = x + Math.cos(ang) * 11, ny = y + Math.sin(ang) * 11;
        if (nx < a || nx > c) { ang = Math.PI - ang; nx = x; } if (ny < b || ny > d) { ang = -ang; ny = y; } x = nx; y = ny; }
    }
    if (!still) for (let i = 1; i < N - 1; i++) for (let k = 0; k < 2; k++) P[i][k] += gauss() * .35 + (P[i - 1][k] + P[i + 1][k] - 2 * P[i][k]) * .12;
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(63,240,210,.4)"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    P.forEach(([x, y], i) => { if (i % 3) return; ctx.beginPath(); ctx.arc(x, y, 5.5, 0, 7); ctx.fillStyle = i % 39 === 0 ? "rgba(255,79,109,.9)" : "rgba(63,240,210,.55)"; ctx.fill(); });
  });
});

/* ============ 6. Chromatin genealogy: contact maps along a lineage ============ */
const gt = document.getElementById("gen-tree"), gm = document.getElementById("gen-map");
if (gt && gm) {
  const $ = id => document.getElementById(id);
  const NB2 = 48;
  /* each cell: name, parent index, domain boundaries, tree position (0..1) */
  const cells = [
    { n: "Stem cell", p: -1, b: [0, 10, 20, 30, 40, 48], x: .5, y: .14 },
    { n: "Progenitor A", p: 0, b: [0, 20, 30, 40, 48], x: .27, y: .44 },
    { n: "Progenitor B", p: 0, b: [0, 10, 20, 25, 30, 40, 48], x: .73, y: .44 },
    { n: "Cell type A1", p: 1, b: [0, 20, 30, 48], x: .13, y: .8 },
    { n: "Cell type A2", p: 1, b: [0, 8, 20, 30, 36, 40, 48], x: .4, y: .8 },
    { n: "Cell type B1", p: 2, b: [0, 10, 25, 30, 40, 48], x: .6, y: .8 },
    { n: "Cell type B2", p: 2, b: [0, 10, 14, 20, 25, 30, 44, 48], x: .87, y: .8 }
  ];
  const mapOf = b => {
    const m = new Float32Array(NB2 * NB2), dom = i => b.findIndex((e, k) => i >= e && i < b[k + 1]);
    for (let i = 0; i < NB2; i++) for (let j = 0; j < NB2; j++) {
      const d = Math.abs(i - j); let v = 1 / (d + 1) ** .9;
      if (dom(i) === dom(j)) v *= 4;
      m[i * NB2 + j] = v;
    }
    for (let k = 0; k < b.length - 1; k++) { const a = b[k], c = b[k + 1] - 1; if (c - a > 3) { m[a * NB2 + c] += .6; m[c * NB2 + a] += .6; } }
    return m;
  };
  cells.forEach(c => { c.m = mapOf(c.b); c.oe = c.m.map((v, k) => Math.log(v * (Math.abs((k / NB2 | 0) - k % NB2) + 1) ** .9)); });
  const corr = (a, b) => { let n = a.length, sa = 0, sb = 0; for (let k = 0; k < n; k++) { sa += a[k]; sb += b[k]; } sa /= n; sb /= n; let c = 0, va = 0, vb = 0; for (let k = 0; k < n; k++) { const x = a[k] - sa, y = b[k] - sb; c += x * y; va += x * x; vb += y * y; } return c / Math.sqrt(va * vb); };
  let sel = 4, auto = 0;
  const pos = (st, c) => [16 + c.x * (st.W - 32), 30 + c.y * (st.H - 50)];
  const tst = stage(gt, (st, still) => {
    const { ctx, W, H } = st;
    if (!still && st.running && st.t % 110 === 0) { sel = (sel + 1) % cells.length; sm2.redraw(); info(); }
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(160,230,255,.6)"; ctx.lineWidth = 2;
    cells.forEach(c => { if (c.p < 0) return; const [x1, y1] = pos(st, cells[c.p]), [x2, y2] = pos(st, c); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.bezierCurveTo(x1, (y1 + y2) / 2, x2, (y1 + y2) / 2, x2, y2); ctx.stroke(); });
    ctx.font = "500 12.5px Inter, sans-serif"; ctx.textAlign = "center";
    cells.forEach((c, i) => {
      const [x, y] = pos(st, c), on = i === sel, onP = i === cells[sel].p;
      ctx.beginPath(); ctx.arc(x, y, on ? 14 : 10, 0, 7); ctx.fillStyle = on ? C.coral : onP ? C.gold : "#a0e6ff"; ctx.fill();
      if (on) { ctx.lineWidth = 3; ctx.strokeStyle = "#fff"; ctx.stroke(); ctx.lineWidth = 2; ctx.strokeStyle = "rgba(160,230,255,.6)"; }
      ctx.fillStyle = "rgba(255,255,255,.88)";
      const lab = W < 300 ? c.n.replace("Cell type ", "").replace("Progenitor ", "P").replace("Stem cell", "Stem") : c.n;
      ctx.fillText(lab, x, y + (c.y > .7 ? 30 : -20));
    });
    ctx.textAlign = "start";
  });
  tst.running = false;
  const sm2 = stage(gm, st => {
    const { ctx, W, H } = st, S = Math.min(W, H) - 36, ox = (W - S) / 2, oy = 28, c = S / NB2;
    const A = cells[sel].m, P = cells[sel].p >= 0 ? cells[cells[sel].p].m : A;
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H); ctx.fillStyle = "#fff"; ctx.fillRect(ox, oy, S, S);
    for (let i = 0; i < NB2; i++) for (let j = 0; j < NB2; j++) {
      const v = (j >= i ? A : P)[i * NB2 + j], a = Math.min(1, Math.pow(v / 1.2, .6));
      ctx.fillStyle = j >= i ? `rgba(214,30,60,${a})` : `rgba(10,90,140,${a})`; ctx.fillRect(ox + j * c, oy + i * c, c + .5, c + .5);
    }
  });
  sm2.running = false;
  const info = () => {
    const c = cells[sel];
    $("gen-name").textContent = c.n; $("gen-dom").textContent = c.b.length - 1;
    $("gen-sim").textContent = c.p < 0 ? "root" : corr(c.oe, cells[c.p].oe).toFixed(2);
    tst.redraw();
  };
  gt.addEventListener("click", e => {
    const r = gt.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
    let best = -1, bd = 900; cells.forEach((c, i) => { const [x, y] = pos(tst, c), d = (x - mx) ** 2 + (y - my) ** 2; if (d < bd) { bd = d; best = i; } });
    if (best >= 0) { sel = best; sm2.redraw(); info(); }
  });
  const pb = $("gen-play");
  pb.addEventListener("click", () => { tst.running = !tst.running; pb.textContent = tst.running ? "Pause" : "Run"; });
  setTimeout(info, 50);
}

/* ============ 7. Chromatin rheology: locus MSD on a Rouse chain ============ */
const rc = document.getElementById("rh-chain"), rm = document.getElementById("rh-msd");
if (rc && rm) {
  const $ = id => document.getElementById(id);
  const RN = 48, MID = 24, L = 1600, DT = .1, NS = Math.sqrt(2 * DT), TR = [], M = 13;
  for (let i = 12; i <= 36; i += 2) TR.push(i);
  let X, hist, hn, teth, msd = [], alpha = null, trail = [], sm3 = null;
  const reset = () => {
    X = []; let x = 0, y = 0; for (let i = 0; i < RN; i++) { X.push([x, y]); x += gauss(); y += gauss(); }
    const cx = X.reduce((a, p) => a + p[0], 0) / RN, cy = X.reduce((a, p) => a + p[1], 0) / RN; X.forEach(p => { p[0] -= cx; p[1] -= cy; });
    const n = +$("rh-teth").value; teth = [];
    for (let k = 0; k < n; k++) { const i = Math.round((k + .5) / n * (RN - 1)); teth.push([i, X[i][0], X[i][1]]); }
    hist = new Float32Array(L * 2 * M); hn = 0; msd = []; alpha = null; trail = [];
    for (let k = 0; k < 400; k++) step();
    hn = 0; for (let k = 0; k < 900; k++) step();
    compute(); const ae = $("rh-alpha"); if (ae) ae.textContent = alpha === null ? "…" : alpha.toFixed(2);
    if (sm3) sm3.redraw();
  };
  const step = () => {
    const F = X.map(() => [0, 0]);
    for (let i = 0; i < RN; i++) for (let k = 0; k < 2; k++) { if (i > 0) F[i][k] += X[i - 1][k] - X[i][k]; if (i < RN - 1) F[i][k] += X[i + 1][k] - X[i][k]; }
    for (const [i, ax, ay] of teth) { F[i][0] += .35 * (ax - X[i][0]); F[i][1] += .35 * (ay - X[i][1]); }
    for (let i = 0; i < RN; i++) { X[i][0] += F[i][0] * DT + NS * gauss(); X[i][1] += F[i][1] * DT + NS * gauss(); }
    const s = hn % L; for (let q = 0; q < M; q++) { hist[(s * M + q) * 2] = X[TR[q]][0]; hist[(s * M + q) * 2 + 1] = X[TR[q]][1]; } hn++;
  };
  const compute = () => {
    const n = Math.min(hn, L); if (n < 60) return;
    const lags = []; for (let l = 1; l < n / 3; l = Math.max(l + 1, Math.round(l * 1.25))) lags.push(l);
    msd = lags.map(l => { let s = 0, c = 0; for (let o = 0; o + l < n; o += 4) { const a = (hn - n + o) % L, b = (hn - n + o + l) % L; for (let q = 0; q < M; q++) { const ia = (a * M + q) * 2, ib = (b * M + q) * 2; s += (hist[ib] - hist[ia]) ** 2 + (hist[ib + 1] - hist[ia + 1]) ** 2; c++; } } return [l * DT, s / c]; });
    let pts = msd.filter(([t]) => t >= 2 && t <= 50).map(([t, m]) => [Math.log(t), Math.log(m)]);
    if (pts.length < 4) pts = msd.filter(([t]) => t >= .5 && t <= 10).map(([t, m]) => [Math.log(t), Math.log(m)]);
    if (pts.length > 3) { const mx = pts.reduce((a, p) => a + p[0], 0) / pts.length, my = pts.reduce((a, p) => a + p[1], 0) / pts.length; let num = 0, den = 0; pts.forEach(([x, y]) => { num += (x - mx) * (y - my); den += (x - mx) ** 2; }); alpha = num / den; }
  };
  reset();
  const sc = stage(rc, (st, still) => {
    const { ctx, W, H } = st;
    if (!still) { for (let k = 0; k < 12; k++) step(); trail.push([X[MID][0], X[MID][1]]); if (trail.length > 160) trail.shift(); }
    if (!still && st.t % 15 === 0) { compute(); sm3.redraw(); $("rh-alpha").textContent = alpha === null ? "…" : alpha.toFixed(2); }
    let cx = 0, cy = 0; X.forEach(p => { cx += p[0]; cy += p[1]; }); cx /= RN; cy /= RN;
    let rg = 0; X.forEach(p => rg += (p[0] - cx) ** 2 + (p[1] - cy) ** 2); rg = Math.sqrt(rg / RN);
    const k = Math.min(W, H) / (rg * 5 + 4), T = (x, y) => [W / 2 + (x - cx) * k, H / 2 + 10 + (y - cy) * k];
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    for (const [i, ax, ay] of teth) { const [x1, y1] = T(ax, ay), [x2, y2] = T(X[i][0], X[i][1]); ctx.strokeStyle = "rgba(255,200,61,.8)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.fillStyle = C.gold; ctx.fillRect(x1 - 4, y1 - 4, 8, 8); }
    ctx.strokeStyle = "rgba(63,240,210,.7)"; ctx.lineWidth = 2.5; ctx.beginPath(); X.forEach((p, i) => { const [x, y] = T(p[0], p[1]); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke();
    X.forEach(p => { const [x, y] = T(p[0], p[1]); ctx.beginPath(); ctx.arc(x, y, 3.2, 0, 7); ctx.fillStyle = C.dna; ctx.fill(); });
    ctx.strokeStyle = "rgba(255,79,109,.55)"; ctx.lineWidth = 1.2; ctx.beginPath(); trail.forEach(([a, b], i) => { const [x, y] = T(a, b); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke();
    const [mx, my] = T(X[MID][0], X[MID][1]); ctx.beginPath(); ctx.arc(mx, my, 7, 0, 7); ctx.fillStyle = C.coral; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#fff"; ctx.stroke();
  });
  sm3 = stage(rm, st => {
    const { ctx, W, H } = st, m = { l: 44, r: 14, t: 34, b: 34 };
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    const t0 = Math.log10(DT), t1 = Math.log10(L / 3 * DT), y0 = -1, y1 = 2.6;
    const X1 = t => m.l + (Math.log10(t) - t0) / (t1 - t0) * (W - m.l - m.r), Y1 = v => H - m.b - (Math.log10(v) - y0) / (y1 - y0) * (H - m.t - m.b);
    ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(m.l, m.t); ctx.lineTo(m.l, H - m.b); ctx.lineTo(W - m.r, H - m.b); ctx.stroke();
    ctx.font = "13px Inter, sans-serif"; ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.fillText("lag time (log)", W - m.r - 92, H - 12);
    ctx.save(); ctx.translate(16, H / 2 + 30); ctx.rotate(-Math.PI / 2); ctx.fillText("MSD (log)", 0, 0); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(m.l, m.t, W - m.l - m.r, H - m.t - m.b); ctx.clip();
    const ref = (a, c, col, lab) => { const ta = DT, tb = L / 3 * DT; ctx.setLineDash([5, 5]); ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X1(ta), Y1(c * ta ** a)); ctx.lineTo(X1(tb), Y1(c * tb ** a)); ctx.stroke(); ctx.setLineDash([]); const tl = 10 ** (t0 + (t1 - t0) * (a === 1 ? .62 : .2)); ctx.lineWidth = 4; ctx.strokeStyle = C.bg; ctx.strokeText(lab, X1(tl) + 6, Y1(c * tl ** a) - 12); ctx.fillStyle = col; ctx.fillText(lab, X1(tl) + 6, Y1(c * tl ** a) - 12); };
    ref(1, .6, "rgba(255,255,255,.6)", "α = 1, free");
    ref(.5, 1.1, "rgba(255,200,61,.95)", "α = 0.5, Rouse");
    if (msd.length) { ctx.strokeStyle = C.coral; ctx.lineWidth = 3; ctx.beginPath(); msd.forEach(([t, v], i) => i ? ctx.lineTo(X1(t), Y1(v)) : ctx.moveTo(X1(t), Y1(v))); ctx.stroke(); }
    ctx.restore();
  });
  sm3.running = false;
  const sync = () => $("rh-teth-o").textContent = $("rh-teth").value;
  $("rh-teth").addEventListener("input", () => { sync(); reset(); });
  $("rh-reset").addEventListener("click", reset);
  sync(); playButton($("rh-play"), sc);
}

/* ============ 8. MaxEnt inference of a contact map (Gaussian polymer, exact averages) ============ */
const mmc = document.getElementById("me-maps"), mec = document.getElementById("me-ens");
if (mmc && mec) {
  const $ = id => document.getElementById(id);
  const N = 36, RC2 = 2.2;
  let St, Sm, lamT, lam, Pt, Pm, Cov, chol, it = 0, conv = [], ens = [], rotE = 0;
  const inv = A => { /* Gauss-Jordan inverse of an N x N matrix (array of rows) */
    const n = A.length, M = A.map((r, i) => [...r, ...Array.from({ length: n }, (_, j) => +(i === j))]);
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      [M[c], M[p]] = [M[p], M[c]]; const d = M[c][c];
      for (let j = 0; j < 2 * n; j++) M[c][j] /= d;
      for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c]; if (f) for (let j = 0; j < 2 * n; j++) M[r][j] -= f * M[c][j]; }
    }
    return M.map(r => r.slice(n));
  };
  /* contact probability of every pair for spring couplings L (backbone springs included) */
  const solve = L => {
    const K = Array.from({ length: N }, () => new Array(N).fill(0));
    const add = (i, j, k) => { K[i][i] += k; K[j][j] += k; K[i][j] -= k; K[j][i] -= k; };
    for (let i = 0; i < N - 1; i++) add(i, i + 1, 1);
    for (let i = 0; i < N; i++) for (let j = i + 2; j < N; j++) if (L[i][j]) add(i, j, L[i][j]);
    for (let i = 0; i < N; i++) K[i][i] += 1e-3;
    const C = inv(K), P = Array.from({ length: N }, () => new Array(N).fill(1)), S2 = Array.from({ length: N }, () => new Array(N).fill(0));
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (i !== j) { const s2 = C[i][i] + C[j][j] - 2 * C[i][j]; P[i][j] = (1 + 2 * s2 / RC2) ** -1.5; S2[i][j] = s2; }
    return { P, C, S2 };
  };
  const cholesky = A => { const L = A.map(r => r.map(() => 0)); for (let i = 0; i < N; i++) for (let j = 0; j <= i; j++) { let s = A[i][j]; for (let k = 0; k < j; k++) s -= L[i][k] * L[j][k]; L[i][j] = i === j ? Math.sqrt(Math.max(s, 1e-9)) : s / L[j][j]; } return L; };
  const zeros = () => Array.from({ length: N }, () => new Array(N).fill(0));
  const newTarget = () => {
    lamT = zeros();
    const cuts = [0]; let c = 0; while (c < N) { c += 7 + Math.floor(Math.random() * 7); cuts.push(Math.min(c, N)); }
    for (let k = 0; k < cuts.length - 1; k++) {
      const a = cuts[k], b = cuts[k + 1], e = .05 + Math.random() * .1;
      for (let i = a; i < b; i++) for (let j = i + 2; j < b; j++) lamT[i][j] = e;
      if (b - a > 5 && Math.random() < .8) lamT[a][b - 1] = .9;
    }
    { const r = solve(lamT); Pt = r.P; St = r.S2; } restart();
  };
  const corr = () => { let xs = [], ys = []; for (let d = 2; d < N - 2; d++) { let mt = 0, mm = 0; for (let i = 0; i + d < N; i++) { mt += Math.log(Pt[i][i + d]); mm += Math.log(Pm[i][i + d]); } mt /= N - d; mm /= N - d; for (let i = 0; i + d < N; i++) { xs.push(Math.log(Pt[i][i + d]) - mt); ys.push(Math.log(Pm[i][i + d]) - mm); } }
    const mx = xs.reduce((a, b) => a + b) / xs.length, my = ys.reduce((a, b) => a + b) / ys.length; let c = 0, vx = 0, vy = 0; xs.forEach((x, k) => { c += (x - mx) * (ys[k] - my); vx += (x - mx) ** 2; vy += (ys[k] - my) ** 2; }); return c / Math.sqrt(vx * vy); };
  const update = () => { const r = solve(lam); Pm = r.P; Sm = r.S2; Cov = r.C; chol = cholesky(Cov); };
  const restart = () => { lam = zeros(); it = 0; conv = []; update(); conv.push(corr()); };
  const fitStep = () => {
    for (let i = 0; i < N; i++) for (let j = i + 2; j < N; j++) lam[i][j] = Math.max(0, Math.min(3, lam[i][j] + Math.max(-.02, Math.min(.02, .05 * (Sm[i][j] - St[i][j]) / St[i][j]))));
    it++; update(); conv.push(corr());
  };
  const sample = () => { const z = [0, 1, 2].map(() => Array.from({ length: N }, gauss)); return Array.from({ length: N }, (_, i) => [0, 1, 2].map(d => { let v = 0; for (let k = 0; k <= i; k++) v += chol[i][k] * z[d][k]; return v; })); };
  newTarget();
  const heat = (ctx, M, x, y, S, f) => { const c = S / N; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { ctx.fillStyle = f(M[i][j], i, j); ctx.fillRect(x + j * c, y + i * c, c + .5, c + .5); } };
  const sMaps = stage(mmc, (st, still) => {
    const { ctx, W, H } = st;
    if (!still && it < 150 && st.t % 2 === 0) { fitStep(); $("me-it").textContent = it; $("me-r").textContent = conv[conv.length - 1].toFixed(3); }
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    const S = Math.min((W - 40) / 3, H - 64), y = 32, gap = (W - 3 * S) / 4;
    let lo = 1e9, hi = -1e9; for (let i = 0; i < N; i++) for (let j = i + 2; j < N; j++) { const l = Math.log(Pt[i][j]); lo = Math.min(lo, l); hi = Math.max(hi, l); }
    const red = v => `rgba(214,30,60,${Math.min(1, Math.max(0, (Math.log(v) - lo) / (hi - lo)))})`;
    ctx.fillStyle = "#fff"; [0, 1, 2].forEach(k => ctx.fillRect(gap + k * (S + gap), y, S, S));
    heat(ctx, Pt, gap, y, S, red);
    heat(ctx, lam, gap * 2 + S, y, S, (v, i, j) => { const u = j > i ? v : lam[j][i]; return `rgba(30,90,220,${Math.min(1, u / .25)})`; });
    heat(ctx, Pm, gap * 3 + 2 * S, y, S, red);
    ctx.font = "13px Inter, sans-serif"; ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.textAlign = "center";
    const labs = S > 120 ? ["Target contact map", "Inferred interactions λ", "Model contact map"] : ["Target", "Inferred λ", "Model"];
    labs.forEach((l, k) => ctx.fillText(l, gap + k * (S + gap) + S / 2, y + S + 20));
    ctx.textAlign = "start";
  });
  const sEns = stage(mec, (st, still) => {
    const { ctx, W, H } = st;
    if (!still) { rotE += .01; if (st.t % 8 === 0) { ens.push(sample()); if (ens.length > 6) ens.shift(); } }
    if (!ens.length) ens.push(sample());
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    const cr = Math.cos(rotE), sr = Math.sin(rotE), sc = Math.min(W, H) / 13;
    ens.forEach((X, e) => {
      const cx = X.reduce((a, p) => a + p[0], 0) / N, cy = X.reduce((a, p) => a + p[1], 0) / N, cz = X.reduce((a, p) => a + p[2], 0) / N;
      const P = X.map(p => [W / 2 + ((p[0] - cx) * cr - (p[2] - cz) * sr) * sc, H / 2 - 14 + (p[1] - cy) * sc]);
      const a = (e + 1) / ens.length, last = e === ens.length - 1;
      ctx.strokeStyle = last ? "rgba(95,242,214,.95)" : `rgba(160,220,255,${a * .3})`; ctx.lineWidth = last ? 3 : 1.5;
      ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
      if (last) P.forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y, 3.4, 0, 7); ctx.fillStyle = "#5ff2d6"; ctx.fill(); });
    });
    { const gx = 14, gh = 34, gy = H - gh - 10, gw = W - 28; ctx.strokeStyle = "rgba(255,255,255,.25)"; ctx.lineWidth = 1; ctx.strokeRect(gx, gy, gw, gh); ctx.font = "12.5px Inter, sans-serif"; ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillText("agreement over iterations", gx + 6, gy - 6);
      ctx.strokeStyle = C.gold; ctx.lineWidth = 2; ctx.beginPath(); conv.forEach((r, k) => { const X = gx + k / 150 * gw, Y = gy + gh - Math.max(0, (r + 1) / 2) * gh; k ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke(); }
  });
  const play = $("me-play");
  const sync = () => { play.textContent = sMaps.running ? "Pause" : "Run"; sEns.running = sMaps.running; };
  play.addEventListener("click", () => { sMaps.running = !sMaps.running; sync(); });
  $("me-reset").addEventListener("click", () => { restart(); $("me-it").textContent = 0; $("me-r").textContent = conv[0].toFixed(3); sMaps.redraw(); });
  $("me-new").addEventListener("click", () => { newTarget(); ens = []; $("me-it").textContent = 0; $("me-r").textContent = conv[0].toFixed(3); sMaps.redraw(); });
  sync(); $("me-r").textContent = conv[0].toFixed(3);
}

/* ============ 9. HOME HERO: a neural network generating a folding chromatin fibre ============ */
const aih = document.getElementById("ai-hero");
if (aih) {
  const LAY = [4, 6, 6, 5], COL = ["#5ff2d6", "#f0436a", "#a78bff", "#ffc83d"];
  const N = 84, D = i => Math.floor(i / 21);
  let X = [], f = 0, rot = 0, drag = null, sc = 0;
  const init = () => { X = []; let a = [0, 0, 0]; for (let i = 0; i < N; i++) { X.push(a.slice()); const u = Math.random() * 6.28, v = Math.acos(2 * Math.random() - 1) * .6; a = [a[0] + Math.cos(v), a[1] + Math.sin(v) * Math.cos(u), a[2] + Math.sin(v) * Math.sin(u)]; } };
  const F = Array.from({ length: N }, () => [0, 0, 0]);
  const step = eps => {
    for (const q of F) q[0] = q[1] = q[2] = 0;
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const d0 = X[j][0] - X[i][0], d1 = X[j][1] - X[i][1], d2 = X[j][2] - X[i][2], r = Math.sqrt(d0 * d0 + d1 * d1 + d2 * d2) || 1e-6;
      let k = 0;
      if (j === i + 1) k += 60 * (r - 1);
      if (r < 1) k -= 40 * (1 - r);
      else if (j > i + 2 && r < 2.4 && D(i) === D(j)) k += eps * 3 * (2.4 - r) * (r - 1) / 1.4;
      F[i][0] += k * d0 / r; F[i][1] += k * d1 / r; F[i][2] += k * d2 / r; F[j][0] -= k * d0 / r; F[j][1] -= k * d1 / r; F[j][2] -= k * d2 / r;
    }
    for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) X[i][k] += Math.max(-.3, Math.min(.3, F[i][k] * .006)) + .055 * gauss();
  };
  init(); for (let k = 0; k < 2200; k++) step(1.7); f = 500;
  const pulses = [];
  const st = stage(aih, (st, still) => {
    const { ctx, W, H } = st, wide = W > 520;
    /* network on the left (or top on phones), fibre on the right (or bottom) */
    const net = wide ? { x0: W * .06, x1: W * .44, y0: H * .16, y1: H * .84 } : { x0: W * .08, x1: W * .92, y0: H * .05, y1: H * .38 };
    const fib = wide ? { cx: W * .74, cy: H * .5, s: Math.min(W * .26, H * .42) } : { cx: W * .5, cy: H * .72, s: Math.min(W * .4, H * .25) };
    const nodes = LAY.map((n, l) => Array.from({ length: n }, (_, k) => wide
      ? [net.x0 + (net.x1 - net.x0) * l / (LAY.length - 1), net.y0 + (net.y1 - net.y0) * (k + .5) / n]
      : [net.x0 + (net.x1 - net.x0) * (k + .5) / n, net.y0 + (net.y1 - net.y0) * l / (LAY.length - 1)]));
    if (!still) {
      f++; const cyc = f % 1400, eps = cyc < 450 ? 1.7 * cyc / 450 : cyc < 1100 ? 1.7 : 0;
      for (let k = 0; k < 8; k++) step(eps);
      if (!drag) rot += .005;
      if (Math.random() < .35) { const l = Math.random() * (LAY.length - 1) | 0; pulses.push({ l, a: Math.random() * LAY[l] | 0, b: Math.random() * LAY[l + 1] | 0, t: 0 }); }
      for (const p of pulses) p.t += .03;
      while (pulses.length && pulses[0].t > 1) pulses.shift();
    }
    ctx.clearRect(0, 0, W, H);
    /* soft glow behind the network */
    const gx = (net.x0 + net.x1) / 2, gy = (net.y0 + net.y1) / 2, gr = ctx.createRadialGradient(gx, gy, 10, gx, gy, Math.min(W, H) * .42);
    gr.addColorStop(0, "rgba(167,139,255,.22)"); gr.addColorStop(1, "rgba(167,139,255,0)"); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(gx, gy, Math.min(W, H) * .42, 0, 7); ctx.fill();
    ctx.lineWidth = 1; ctx.strokeStyle = "rgba(170,210,255,.18)";
    for (let l = 0; l < LAY.length - 1; l++) for (const a of nodes[l]) for (const b of nodes[l + 1]) { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    for (const p of pulses) { const a = nodes[p.l][p.a], b = nodes[p.l + 1][p.b], x = a[0] + (b[0] - a[0]) * p.t, y = a[1] + (b[1] - a[1]) * p.t; ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fillStyle = `rgba(255,200,61,${1 - p.t * .6})`; ctx.fill(); }
    nodes.forEach((layer, l) => layer.forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fillStyle = l === LAY.length - 1 ? "#5ff2d6" : "#e8e2ff"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "rgba(167,139,255,.9)"; ctx.stroke(); }));
    /* the fibre */
    let cx = 0, cy = 0, cz = 0; for (const p of X) { cx += p[0]; cy += p[1]; cz += p[2]; } cx /= N; cy /= N; cz /= N;
    let rg = 0; for (const p of X) rg += (p[0] - cx) ** 2 + (p[1] - cy) ** 2 + (p[2] - cz) ** 2; rg = Math.sqrt(rg / N);
    const tsc = fib.s / (rg * 1.15 + 1); sc = sc ? sc + (tsc - sc) * .03 : tsc;
    const cr = Math.cos(rot), sr = Math.sin(rot);
    const P = X.map((p, i) => { const x = p[0] - cx, z = p[2] - cz; return { x: fib.cx + (x * cr - z * sr) * sc, y: fib.cy + (p[1] - cy) * sc, z: x * sr + z * cr, i }; });
    /* output nodes feed the structure */
    ctx.setLineDash([3, 6]); ctx.lineWidth = 1.2;
    nodes[LAY.length - 1].forEach(([x, y], k) => { const t = P[Math.floor((k + .5) / LAY[LAY.length - 1] * N)]; ctx.strokeStyle = COL[D(t.i)] + "88"; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(t.x, t.y); ctx.stroke(); });
    ctx.setLineDash([]);
    ctx.lineCap = "round"; ctx.lineWidth = Math.max(2, sc * .26);
    for (let i = 0; i < N - 1; i++) { ctx.strokeStyle = COL[D(i)] + "99"; ctx.beginPath(); ctx.moveTo(P[i].x, P[i].y); ctx.lineTo(P[i + 1].x, P[i + 1].y); ctx.stroke(); }
    [...P].sort((a, b) => a.z - b.z).forEach(p => { const r = Math.max(3.5, sc * .44) * (1 + p.z / (rg * 3 + 4)); ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.fillStyle = COL[D(p.i)]; ctx.fill(); ctx.beginPath(); ctx.arc(p.x - r * .3, p.y - r * .32, r * .36, 0, 7); ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.fill(); });
  });
  aih.addEventListener("pointerdown", e => { drag = e.clientX; aih.setPointerCapture(e.pointerId); });
  aih.addEventListener("pointermove", e => { if (drag !== null) { rot += (e.clientX - drag) * .01; drag = e.clientX; if (!st.running) st.redraw(); } });
  aih.addEventListener("pointerup", () => drag = null);
}
}
