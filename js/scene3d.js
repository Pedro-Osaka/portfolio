/* ==========================================================================
   SCENE3D.JS — cena 3D do topo, sem bibliotecas
   --------------------------------------------------------------------------
   Infraestrutura estilizada em três camadas, desenhada em Canvas 2D com
   projeção em perspectiva própria (rotação, profundidade, sombreamento por
   face e ordenação por distância):
     L1 REDE       switch, estações, impressora, gateway e Wi-Fi de visitantes
                   (tracejado: isolado da rede interna)
     L2 SERVIÇOS   AD DS no centro, DNS, DHCP, GPO e servidor de arquivos
     L3 AUTOMAÇÃO  scripts Python e PowerShell (este tracejado: em estudo)
   Os pontos que correm pelas ligações são ilustrativos, não tráfego real.

   Desempenho e acessibilidade
   - Só anima quando a cena está visível e a aba está ativa.
   - DPR limitado; 30 fps em aparelhos modestos ou com tela de toque.
   - prefers-reduced-motion: um único quadro estático, sem rotação.
   - Sem canvas: a topologia em SVG (.scene-fallback) continua à vista.
   ========================================================================== */
(() => {
  const canvas = document.getElementById("infra-scene");
  if (!canvas) return;
  const ctx = canvas.getContext && canvas.getContext("2d");
  if (!ctx) return;
  const viewport = canvas.closest(".viewport");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const coarse = window.matchMedia("(pointer: coarse)");
  const modest = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;

  /* ---------------------------------------------------------------- cores */
  const C = {};
  const readColors = () => {
    const cs = getComputedStyle(document.documentElement);
    const v = (n, f) => (cs.getPropertyValue(n) || "").trim() || f;
    const dark = (document.documentElement.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";
    Object.assign(C, {
      dark,
      text: v("--text", "#E8ECF0"),
      muted: v("--text-muted", "#9AA7B4"),
      accent: v("--accent", "#5FB6C8"),
      petrol: "#2B8A9E",
      cyan: "#5FB6C8",
      ok: dark ? "#6CC79A" : "#1E6B45",
      wip: dark ? "#E0A030" : "#B07A10",
      face: dark ? [24, 32, 41] : [250, 252, 253],
      edge: dark ? "rgba(154,167,180,.32)" : "rgba(15,20,25,.22)",
      plate: dark ? "rgba(43,138,158,.07)" : "rgba(43,138,158,.06)",
      plateLine: dark ? "rgba(95,182,200,.35)" : "rgba(31,111,128,.35)",
      grid: dark ? "rgba(154,167,180,.08)" : "rgba(15,20,25,.07)",
      link: dark ? "rgba(95,182,200,.75)" : "rgba(31,111,128,.8)",
      dash: dark ? "rgba(154,167,180,.55)" : "rgba(75,88,102,.55)",
      labelBg: dark ? "rgba(15,20,25,.82)" : "rgba(255,255,255,.9)"
    });
  };

  /* ---------------------------------------------------------------- cena */
  const LAYERS = [
    { y: -1.32, name: "L1 · REDE" },
    { y: 0, name: "L2 · SERVIÇOS" },
    { y: 1.32, name: "L3 · AUTOMAÇÃO" }
  ];
  const H = 1.42; // meia-largura das placas

  // n: [camada, x, z, largura, profundidade, altura, rótulo, opções]
  const NODES = {
    sw:   [0, 0, 0, .78, .34, .14, "SWITCH"],
    ws1:  [0, -1.0, .8, .36, .28, .22, "WS-01"],
    ws2:  [0, -.3, .98, .36, .28, .22, "WS-02"],
    prn:  [0, .45, 1.0, .34, .28, .18, "PRN"],
    gw:   [0, .95, -.8, .42, .3, .16, "GATEWAY"],
    ap:   [0, 1.08, .42, .26, .26, .2, "WI-FI", { ghost: true }],
    dc:   [1, 0, 0, .44, .44, .78, "AD DS", { primary: true }],
    dns:  [1, -.95, -.6, .34, .34, .38, "DNS"],
    dhcp: [1, -.95, .6, .34, .34, .38, "DHCP"],
    gpo:  [1, .95, -.6, .34, .34, .38, "GPO"],
    file: [1, .95, .6, .38, .38, .46, "FILE"],
    py:   [2, -.72, .1, .36, .36, .36, "PYTHON"],
    ps1:  [2, .72, .1, .36, .36, .36, "PS1", { study: true }],
    rep:  [2, 0, -.78, .4, .3, .22, "REPORT"]
  };
  // [a, b, tracejado?, com pacotes?]
  const LINKS = [
    ["sw", "ws1", 0, 1], ["sw", "ws2", 0, 1], ["sw", "prn", 0, 0], ["sw", "gw", 0, 1], ["gw", "ap", 1, 0],
    ["dc", "dns", 0, 1], ["dc", "dhcp", 0, 1], ["dc", "gpo", 0, 1], ["dc", "file", 0, 1],
    ["py", "rep", 0, 1], ["ps1", "rep", 1, 0],
    ["sw", "dc", 0, 1], ["dc", "py", 0, 1], ["dc", "ps1", 1, 0]
  ];

  const nodes = Object.entries(NODES).map(([id, n]) => ({
    id, layer: n[0], x: n[1], z: n[2], w: n[3], d: n[4], h: n[5], label: n[6], ...(n[7] || {})
  }));
  const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
  const packets = [];
  LINKS.forEach((l, i) => {
    if (!l[3]) return;
    const count = l[0] === "sw" && l[1] === "dc" || l[0] === "dc" && l[1] === "py" ? 2 : 1;
    for (let k = 0; k < count; k++) packets.push({ link: i, t: Math.random(), speed: .18 + Math.random() * .22, dir: Math.random() > .5 ? 1 : -1 });
  });

  /* ------------------------------------------------------------- câmera */
  const cam = { yaw: -0.62, pitch: 0.52, dist: 6.2, fov: 1.0 };
  const target = { yaw: 0, pitch: 0 };
  const mouse = { yaw: 0, pitch: 0 };
  let W = 0, Hh = 0, dpr = 1, scale = 1, cx = 0, cy = 0;
  let spread = 1; // abertura das camadas na entrada (1 = posição final)
  let fade = 1;

  const project = (x, y, z) => {
    const cyw = Math.cos(cam.yaw), syw = Math.sin(cam.yaw);
    const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
    let x1 = x * cyw - z * syw;
    let z1 = x * syw + z * cyw;
    let y1 = y * cp - z1 * sp;
    let z2 = y * sp + z1 * cp;
    const zc = z2 + cam.dist;
    const f = scale / zc;
    return { x: cx + x1 * f, y: cy - y1 * f, z: zc, f };
  };
  const layerY = (i) => LAYERS[i].y * spread;

  /* --------------------------------------------------------- utilidades */
  const rgba = (rgb, a) => `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a})`;
  const shade = (rgb, k) => rgb.map(c => Math.max(0, Math.min(255, Math.round(c * k))));
  const poly = (pts) => { ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y); ctx.closePath(); };
  const LIGHT = (() => { const v = [-.45, .8, -.4]; const m = Math.hypot(...v); return v.map(c => c / m); })();

  /* ----------------------------------------------------------- desenho */
  const layerTags = [];
  const drawLayerTags = () => {
    ctx.save(); ctx.globalAlpha = fade;
    ctx.textBaseline = "top"; ctx.textAlign = "left";
    layerTags.forEach((lp, li) => {
      if (!lp) return;
      const size = Math.max(9, Math.min(11, Math.round(10 * lp.f / 120)));
      ctx.font = `500 ${size}px "JetBrains Mono", ui-monospace, monospace`;
      const tw = ctx.measureText(LAYERS[li].name).width;
      ctx.fillStyle = C.labelBg; ctx.fillRect(lp.x - 2, lp.y + 5, tw + 8, size * 1.6);
      ctx.fillStyle = C.muted; ctx.fillText(LAYERS[li].name, lp.x + 2, lp.y + 7);
    });
    ctx.restore();
  };

  const drawPlate = (li) => {
    const y = layerY(li);
    const corners = [[-H, -H], [H, -H], [H, H], [-H, H]].map(([x, z]) => project(x, y, z));
    ctx.save();
    ctx.globalAlpha = fade;
    poly(corners);
    ctx.fillStyle = C.plate; ctx.fill();
    // grade
    ctx.strokeStyle = C.grid; ctx.lineWidth = 1;
    ctx.beginPath();
    for (let g = -H + .5; g < H; g += .5) {
      const a = project(g, y, -H), b = project(g, y, H);
      const c = project(-H, y, g), d = project(H, y, g);
      ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.moveTo(c.x, c.y); ctx.lineTo(d.x, d.y);
    }
    ctx.stroke();
    // contorno com cantos acentuados
    poly(corners); ctx.strokeStyle = C.edge; ctx.lineWidth = 1; ctx.stroke();
    ctx.strokeStyle = C.plateLine; ctx.lineWidth = 1.6;
    corners.forEach((p, i) => {
      const n = corners[(i + 1) % 4], pv = corners[(i + 3) % 4];
      ctx.beginPath();
      ctx.moveTo(p.x + (pv.x - p.x) * .12, p.y + (pv.y - p.y) * .12); ctx.lineTo(p.x, p.y); ctx.lineTo(p.x + (n.x - p.x) * .12, p.y + (n.y - p.y) * .12);
      ctx.stroke();
    });
    // canto mais à esquerda na tela: o nome da camada é escrito no fim do quadro
    let li0 = 0; corners.forEach((c, i) => { if (c.x < corners[li0].x) li0 = i; });
    layerTags[li] = corners[li0];
    ctx.restore();
  };

  const linkEnds = (l) => {
    const a = byId[l[0]], b = byId[l[1]];
    const ya = layerY(a.layer), yb = layerY(b.layer);
    if (a.layer === b.layer) return [[a.x, ya + .004, a.z], [b.x, yb + .004, b.z]];
    // ligação vertical: do topo do nó de baixo à base do nó de cima
    const lo = a.layer < b.layer ? a : b, hi = lo === a ? b : a;
    return [[lo.x, layerY(lo.layer) + lo.h, lo.z], [hi.x, layerY(hi.layer), hi.z]];
  };

  const drawLinks = (filter) => {
    ctx.save(); ctx.globalAlpha = fade; ctx.lineCap = "round";
    LINKS.forEach((l) => {
      if (!filter(l)) return;
      const [A, B] = linkEnds(l);
      const p = project(...A), q = project(...B);
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
      if (l[2]) { ctx.setLineDash([4, 5]); ctx.strokeStyle = C.dash; ctx.lineWidth = 1.2; }
      else { ctx.setLineDash([]); ctx.strokeStyle = C.link; ctx.lineWidth = 1.5; }
      ctx.stroke();
    });
    ctx.setLineDash([]);
    ctx.restore();
  };

  const drawPackets = (filter) => {
    ctx.save(); ctx.globalAlpha = fade;
    packets.forEach(pk => {
      const l = LINKS[pk.link];
      if (!filter(l)) return;
      const [A, B] = linkEnds(l);
      const t = pk.dir > 0 ? pk.t : 1 - pk.t;
      const p = project(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t);
      const r = Math.max(1.6, 3.2 * p.f / 130);
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 4);
      g.addColorStop(0, "rgba(95,182,200,.55)"); g.addColorStop(1, "rgba(95,182,200,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r * 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = C.dark ? "#DFF6FB" : C.cyan; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  };

  const boxFaces = (n) => {
    const y0 = layerY(n.layer), y1 = y0 + n.h;
    const x0 = n.x - n.w / 2, x1 = n.x + n.w / 2, z0 = n.z - n.d / 2, z1 = n.z + n.d / 2;
    const v = [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]].map(p => project(...p));
    return {
      v,
      faces: [
        { i: [4, 5, 6, 7], n: [0, 1, 0] },   // topo
        { i: [0, 1, 5, 4], n: [0, 0, -1] },  // trás (z-)
        { i: [3, 7, 6, 2], n: [0, 0, 1] },   // frente (z+)
        { i: [0, 4, 7, 3], n: [-1, 0, 0] },  // esquerda
        { i: [1, 2, 6, 5], n: [1, 0, 0] }    // direita
      ]
    };
  };

  const drawNode = (n) => {
    const { v, faces } = boxFaces(n);
    ctx.save(); ctx.globalAlpha = fade;
    const base = n.primary ? (C.dark ? [22, 52, 62] : [222, 240, 244]) : C.face;
    faces.forEach(f => {
      const pts = f.i.map(k => v[k]);
      // descarte de faces de costas pelo sentido do polígono projetado
      const area = (pts[1].x - pts[0].x) * (pts[2].y - pts[0].y) - (pts[2].x - pts[0].x) * (pts[1].y - pts[0].y);
      if (area >= 0) return;
      const lam = Math.max(0, f.n[0] * LIGHT[0] + f.n[1] * LIGHT[1] + f.n[2] * LIGHT[2]);
      poly(pts);
      if (n.ghost) {
        ctx.setLineDash([3, 4]); ctx.strokeStyle = C.dash; ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]);
        return;
      }
      ctx.fillStyle = rgba(shade(base, (C.dark ? .82 : .9) + lam * (C.dark ? .55 : .14)), .97);
      ctx.fill();
      ctx.strokeStyle = n.primary ? C.cyan : n.study ? C.wip : C.edge;
      ctx.lineWidth = n.primary ? 1.4 : 1;
      if (n.study) ctx.setLineDash([3, 3]);
      ctx.stroke(); ctx.setLineDash([]);
    });
    // LED de status e "fendas" de servidor na face frontal visível
    if (!n.ghost) {
      const top = v.slice(4).reduce((a, p) => ({ x: a.x + p.x / 4, y: a.y + p.y / 4, z: a.z + p.z / 4, f: a.f + p.f / 4 }), { x: 0, y: 0, z: 0, f: 0 });
      const r = Math.max(1.4, 2.4 * top.f / 130);
      ctx.fillStyle = n.study ? C.wip : C.ok;
      ctx.beginPath(); ctx.arc(top.x, top.y, r, 0, Math.PI * 2); ctx.fill();
      if (n.h > .35) {
        ctx.strokeStyle = n.primary ? "rgba(95,182,200,.55)" : C.edge; ctx.lineWidth = 1;
        const y0 = layerY(n.layer);
        const zf = n.z + n.d / 2 + .001;
        const facing = project(n.x, y0 + n.h / 2, zf).z < project(n.x, y0 + n.h / 2, n.z - n.d / 2).z;
        const zz = facing ? zf : n.z - n.d / 2 - .001;
        for (let s = 1; s <= 3; s++) {
          const yy = y0 + n.h * (s / 4.2);
          const a = project(n.x - n.w * .32, yy, zz), b = project(n.x + n.w * .32, yy, zz);
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    ctx.restore();
  };

  const drawLabel = (n) => {
    const p = project(n.x, layerY(n.layer) + n.h + .08, n.z);
    const size = Math.max(8.5, Math.min(11.5, Math.round(10 * p.f / 128 * 10) / 10));
    ctx.save(); ctx.globalAlpha = fade;
    ctx.font = `${n.primary ? 600 : 500} ${size}px "JetBrains Mono", ui-monospace, monospace`;
    const tw = ctx.measureText(n.label).width;
    const padX = size * .55, h = size * 1.7;
    const x = p.x - tw / 2 - padX, y = p.y - h - 4;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, tw + padX * 2, h, 4); else ctx.rect(x, y, tw + padX * 2, h);
    ctx.fillStyle = C.labelBg; ctx.fill();
    ctx.strokeStyle = n.primary ? C.cyan : n.study ? C.wip : n.ghost ? C.dash : C.edge; ctx.lineWidth = 1;
    if (n.ghost || n.study) ctx.setLineDash([2, 3]);
    ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = n.primary ? C.accent : C.text; ctx.textBaseline = "middle"; ctx.textAlign = "center";
    ctx.fillText(n.label, p.x, y + h / 2 + .5);
    ctx.restore();
  };

  const render = () => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, Hh);
    const depth = (n) => project(n.x, layerY(n.layer) + n.h / 2, n.z).z;
    for (let li = 0; li < LAYERS.length; li++) {
      // ligações verticais que chegam nesta camada vindas de baixo (antes da placa translúcida)
      if (li > 0) {
        const vert = (l) => byId[l[0]].layer !== byId[l[1]].layer && Math.max(byId[l[0]].layer, byId[l[1]].layer) === li;
        drawLinks(vert); drawPackets(vert);
      }
      drawPlate(li);
      const same = (l) => byId[l[0]].layer === li && byId[l[1]].layer === li;
      drawLinks(same); drawPackets(same);
      nodes.filter(n => n.layer === li).sort((a, b) => depth(b) - depth(a)).forEach(drawNode);
    }
    nodes.slice().sort((a, b) => depth(b) - depth(a)).forEach(drawLabel);
    drawLayerTags();
  };

  /* -------------------------------------------------------- dimensões */
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    W = Math.max(1, r.width); Hh = Math.max(1, r.height);
    dpr = Math.min(window.devicePixelRatio || 1, W < 600 ? 1.5 : 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(Hh * dpr);
    scale = Math.min(W * 1.28, Hh * 1.3);
    cx = W / 2; cy = Hh * .54;
  };

  /* --------------------------------------------------------- animação */
  let running = false, visible = true, last = 0, raf = 0, t0 = 0;
  const frameGap = (modest || coarse.matches) ? 1000 / 30 : 0;
  const baseYaw = -0.55, basePitch = 0.4;

  const tick = (now) => {
    raf = requestAnimationFrame(tick);
    if (frameGap && now - last < frameGap) return;
    const dt = Math.min(.05, (now - (last || now)) / 1000);
    last = now;
    const el = (now - t0) / 1000;
    // entrada: camadas se aproximam e aparecem
    const k = Math.min(1, el / 1.6), e = 1 - Math.pow(1 - k, 3);
    spread = 1 + (1 - e) * .55; fade = .15 + .85 * e;
    // rotação lenta + paralaxe do cursor, com amortecimento
    mouse.yaw += (target.yaw - mouse.yaw) * Math.min(1, dt * 3.2);
    mouse.pitch += (target.pitch - mouse.pitch) * Math.min(1, dt * 3.2);
    cam.yaw = baseYaw + Math.sin(el * .16) * .42 + mouse.yaw;
    cam.pitch = basePitch + mouse.pitch;
    packets.forEach(pk => { pk.t = (pk.t + pk.speed * dt) % 1; });
    render();
  };
  const start = () => {
    if (running || reduceMotion.matches || !visible || document.hidden) return;
    running = true; last = 0; if (!t0) t0 = performance.now();
    raf = requestAnimationFrame(tick);
  };
  const stop = () => { running = false; cancelAnimationFrame(raf); };
  const still = () => { // quadro único: movimento reduzido
    spread = 1; fade = 1; cam.yaw = baseYaw + .22; cam.pitch = basePitch;
    render();
  };

  const onPointer = (e) => {
    if (coarse.matches || reduceMotion.matches) return;
    const nx = e.clientX / window.innerWidth - .5, ny = e.clientY / window.innerHeight - .5;
    target.yaw = nx * .7; target.pitch = Math.max(-.14, Math.min(.18, ny * .36));
  };

  const init = () => {
    readColors(); resize();
    viewport && viewport.classList.add("has-3d");
    if (reduceMotion.matches) still(); else start();
  };

  window.addEventListener("pointermove", onPointer, { passive: true });
  if ("ResizeObserver" in window) new ResizeObserver(() => { resize(); if (!running) still(); }).observe(canvas);
  else window.addEventListener("resize", () => { resize(); if (!running) still(); });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible ? start() : stop(); }, { threshold: 0.01 }).observe(canvas);
  }
  document.addEventListener("visibilitychange", () => { document.hidden ? stop() : start(); });
  document.addEventListener("themechange", () => { readColors(); if (!running) still(); });
  reduceMotion.addEventListener?.("change", () => { if (reduceMotion.matches) { stop(); still(); } else start(); });

  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(init, init);
})();
