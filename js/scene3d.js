/* ==========================================================================
   SCENE3D.JS — cena 3D do topo, sem bibliotecas
   --------------------------------------------------------------------------
   Mapa navegável em três camadas, desenhado em Canvas 2D com projeção em
   perspectiva própria (rotação, profundidade, sombreamento por face e
   ordenação por distância):
     L1 REDE       switch, estações, impressora, gateway e Wi-Fi de visitantes
                   → levam à experiência profissional
     L2 SERVIÇOS   AD DS, DNS, DHCP, GPO e FILE
                   → Laboratório AD, LAB-001 e os casos técnicos reais
     L3 PROJETOS   os projetos publicados, ligados ao hub do GitHub
                   → cada cubo abre o cartão do projeto
   O status de cada projeto vem de PROJECTS_DATA (data.js). Os pontos que
   correm pelas ligações são ilustrativos, não tráfego real.

   Interação
   - Arrastar (mouse ou toque) gira a cena, com inércia; parado, gira sozinha.
   - Passar o mouse destaca o elemento e mostra o destino; clicar abre.
   - Teclado: a lista .scene-nav (visível ao receber foco) faz o mesmo.

   Desempenho e acessibilidade
   - Enquadramento automático: a cena cabe no quadro em qualquer ângulo.
   - Só anima visível e com a aba ativa; DPR limitado; 30 fps em aparelhos
     modestos ou de toque.
   - prefers-reduced-motion: sem rotação automática; redesenha só ao interagir.
   - Sem canvas: a topologia em SVG (.scene-fallback) continua à vista.
   ========================================================================== */
(() => {
  const canvas = document.getElementById("infra-scene");
  if (!canvas) return;
  const ctx = canvas.getContext && canvas.getContext("2d");
  if (!ctx) return;
  const viewport = canvas.closest(".viewport");
  const wrap = canvas.parentElement;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const coarse = window.matchMedia("(pointer: coarse)");
  const modest = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  const PROJECTS = typeof PROJECTS_DATA !== "undefined" ? PROJECTS_DATA : [];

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
      labelBg: dark ? "rgba(15,20,25,.84)" : "rgba(255,255,255,.92)",
      hot: dark ? "rgba(95,182,200,.22)" : "rgba(43,138,158,.16)"
    });
  };

  /* ---------------------------------------------------------------- cena */
  const LAYERS = [
    { y: -1.32, name: "L1 · REDE" },
    { y: 0, name: "L2 · SERVIÇOS" },
    { y: 1.32, name: "L3 · PROJETOS" }
  ];
  const H = 1.42; // meia-largura das placas

  const project = (id) => PROJECTS.find(p => p.id === id);
  const tone = (status) => /Funcional|Conclu|Publicado/.test(status || "") ? "ok" : /WIP|documenta|andamento/.test(status || "") ? "wip" : "neutral";

  /* Cada nó: camada, posição, tamanho, rótulo e o destino do clique.
     proj: id em PROJECTS_DATA (título e status vêm de lá). */
  const NODES = [
    { id: "sw",   layer: 0, x: 0,     z: -.1,  w: .78, d: .34, h: .14, label: "SWITCH",  href: "#experiencia", title: "Rede e cabeamento", sub: "Cabeamento e crimpagem nos laboratórios da AEDB" },
    { id: "ws1",  layer: 0, x: -1.0,  z: .8,   w: .36, d: .28, h: .22, label: "WS-01",   href: "#experiencia", title: "Estações Windows", sub: "Atendimento N1 e manutenção de estações" },
    { id: "ws2",  layer: 0, x: -.42,  z: 1.02, w: .36, d: .28, h: .22, label: "WS-02",   href: "#experiencia", title: "Estações Windows", sub: "Atendimento N1 e manutenção de estações" },
    { id: "prn",  layer: 0, x: .4,    z: 1.0,  w: .34, d: .28, h: .18, label: "PRN",     href: "#experiencia", title: "Impressoras e periféricos", sub: "Suporte no dia a dia da Transmargoo" },
    { id: "gw",   layer: 0, x: .95,   z: -.8,  w: .42, d: .3,  h: .16, label: "GATEWAY", href: "#experiencia", title: "Gateway", sub: "Correção de conflito de IP entre roteador e gateway" },
    { id: "ap",   layer: 0, x: 1.08,  z: .38,  w: .26, d: .26, h: .2,  label: "WI-FI",   href: "#experiencia", title: "Wi-Fi de visitantes", sub: "Isolado da rede interna", ghost: true },
    { id: "dc",   layer: 1, x: 0,     z: 0,    w: .44, d: .44, h: .78, label: "AD DS",   href: "#projeto-lab-active-directory", proj: "lab-active-directory", primary: true },
    { id: "dns",  layer: 1, x: -.95,  z: -.6,  w: .34, d: .34, h: .38, label: "DNS",     href: "#lab-001", title: "LAB-001 · Domínio AD", sub: "DNS e DHCP no laboratório em VirtualBox", status: "Em documentação" },
    { id: "dhcp", layer: 1, x: -.95,  z: .6,   w: .34, d: .34, h: .38, label: "DHCP",    href: "#caso-02", title: "Caso técnico", sub: "Conflito de IP após a entrada de novos equipamentos", status: "Resolvido" },
    { id: "gpo",  layer: 1, x: .95,   z: -.6,  w: .34, d: .34, h: .38, label: "GPO",     href: "#caso-01", title: "Caso técnico", sub: "Logon lento causado por GPOs sobrepostas", status: "Resolvido" },
    { id: "file", layer: 1, x: .95,   z: .6,   w: .38, d: .38, h: .46, label: "FILE",    href: "#caso-03", title: "Caso técnico", sub: "Acesso indevido a uma pasta compartilhada", status: "Resolvido" },
    { id: "hub",  layer: 2, x: 0,     z: 0,    w: .34, d: .34, h: .14, label: "GITHUB",  href: "#projetos", title: "Projetos no GitHub", sub: "Todos os projetos, com status declarado", hub: true },
    { id: "kzn",  layer: 2, x: -.98,  z: .55,  w: .38, d: .38, h: .38, label: "KAIZEN",  href: "#projeto-kaizen-tech", proj: "kaizen-tech" },
    { id: "flt",  layer: 2, x: -.98,  z: -.62, w: .38, d: .38, h: .32, label: "FLEET",   href: "#projeto-fleet-report-demo", proj: "fleet-report-demo" },
    { id: "cai",  layer: 2, x: .98,   z: -.62, w: .38, d: .38, h: .36, label: "CAMPUS AI", href: "#projeto-campus-ai", proj: "campus-ai" },
    { id: "i360", layer: 2, x: .98,   z: .55,  w: .38, d: .38, h: .3,  label: "INCLUSÃO 360°", href: "#projeto-inclusao-360", proj: "inclusao-360" },
    { id: "prt",  layer: 2, x: 0,     z: 1.05, w: .38, d: .3,  h: .24, label: "PORTFÓLIO", href: "#projeto-portfolio", proj: "portfolio" }
  ];
  NODES.forEach(n => {
    const p = n.proj && project(n.proj);
    if (p) { n.title = p.title; n.sub = p.summary.split(/[.:]/)[0]; n.status = p.status; }
    n.tone = n.status ? (n.status === "Resolvido" ? "ok" : tone(n.status)) : "ok";
    if (n.layer === 2 && !n.hub) n.study = n.tone === "wip";
  });
  const byId = Object.fromEntries(NODES.map(n => [n.id, n]));

  // [a, b, tracejado?, com pacotes?]
  const LINKS = [
    ["sw", "ws1", 0, 1], ["sw", "ws2", 0, 1], ["sw", "prn", 0, 0], ["sw", "gw", 0, 1], ["gw", "ap", 1, 0],
    ["dc", "dns", 0, 1], ["dc", "dhcp", 0, 1], ["dc", "gpo", 0, 1], ["dc", "file", 0, 1],
    ["hub", "kzn", 0, 1], ["hub", "flt", 0, 1], ["hub", "cai", 0, 1], ["hub", "i360", 0, 1], ["hub", "prt", 0, 0],
    ["sw", "dc", 0, 1], ["dc", "hub", 0, 1]
  ];
  LINKS.forEach(l => { if (byId[l[1]] && byId[l[1]].study) { l[2] = 1; l[3] = 0; } });
  const packets = [];
  LINKS.forEach((l, i) => {
    if (!l[3]) return;
    const count = byId[l[0]].layer !== byId[l[1]].layer ? 2 : 1;
    for (let k = 0; k < count; k++) packets.push({ link: i, t: Math.random(), speed: .16 + Math.random() * .2, dir: Math.random() > .5 ? 1 : -1 });
  });

  /* ------------------------------------------------------------- câmera */
  const BASE_YAW = -0.55, BASE_PITCH = 0.42;
  const cam = { yaw: BASE_YAW, pitch: BASE_PITCH, dist: 6.2 };
  const view = { auto: 0, dragYaw: 0, dragPitch: 0, velYaw: 0, parYaw: 0, parPitch: 0, tParYaw: 0, tParPitch: 0 };
  let W = 0, Hh = 0, dpr = 1, scale = 1, cx = 0, cy = 0;
  let spread = 1, fade = 1;
  let hover = null;          // nó sob o cursor ou com foco do teclado
  let lastInteract = -1e9;   // pausa a rotação automática após interação

  const proj3 = (x, y, z) => {
    const cyw = Math.cos(cam.yaw), syw = Math.sin(cam.yaw);
    const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
    const x1 = x * cyw - z * syw;
    const z1 = x * syw + z * cyw;
    const y1 = y * cp - z1 * sp;
    const z2 = y * sp + z1 * cp;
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
  const MONO = '"JetBrains Mono", ui-monospace, monospace';

  /* -------------------------------------------------- enquadramento */
  // Amostra vários ângulos e ajusta escala e centro para nada sair do quadro.
  const fit = () => {
    const keep = { yaw: cam.yaw, pitch: cam.pitch }, keepScale = scale, keepSpread = spread;
    scale = 1; cx = 0; cy = 0; spread = 1;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    const pts = [];
    LAYERS.forEach((_, li) => { [[-H, -H], [H, -H], [H, H], [-H, H]].forEach(([x, z]) => pts.push([x, layerY(li), z])); });
    NODES.forEach(n => pts.push([n.x, layerY(n.layer) + n.h + .32, n.z])); // inclui rótulos
    for (let a = 0; a < 24; a++) {
      for (const pitch of [BASE_PITCH - .16, BASE_PITCH + .2]) {
        cam.yaw = (a / 24) * Math.PI * 2; cam.pitch = pitch;
        pts.forEach(p => { const q = proj3(...p); minX = Math.min(minX, q.x); maxX = Math.max(maxX, q.x); minY = Math.min(minY, q.y); maxY = Math.max(maxY, q.y); });
      }
    }
    cam.yaw = keep.yaw; cam.pitch = keep.pitch; spread = keepSpread; void keepScale;
    const padX = 14, padY = 12;
    scale = Math.min((W - padX * 2) / (maxX - minX), (Hh - padY * 2) / (maxY - minY));
    cx = W / 2 - ((minX + maxX) / 2) * scale;
    cy = Hh / 2 - ((minY + maxY) / 2) * scale;
  };

  /* ----------------------------------------------------------- desenho */
  const layerTags = [];
  const hits = []; // caixas clicáveis do quadro atual

  const drawPlate = (li) => {
    const y = layerY(li);
    const corners = [[-H, -H], [H, -H], [H, H], [-H, H]].map(([x, z]) => proj3(x, y, z));
    ctx.save();
    ctx.globalAlpha = fade;
    poly(corners);
    ctx.fillStyle = C.plate; ctx.fill();
    ctx.strokeStyle = C.grid; ctx.lineWidth = 1;
    ctx.beginPath();
    for (let g = -H + .5; g < H; g += .5) {
      const a = proj3(g, y, -H), b = proj3(g, y, H);
      const c = proj3(-H, y, g), d = proj3(H, y, g);
      ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.moveTo(c.x, c.y); ctx.lineTo(d.x, d.y);
    }
    ctx.stroke();
    poly(corners); ctx.strokeStyle = C.edge; ctx.lineWidth = 1; ctx.stroke();
    ctx.strokeStyle = C.plateLine; ctx.lineWidth = 1.6;
    corners.forEach((p, i) => {
      const n = corners[(i + 1) % 4], pv = corners[(i + 3) % 4];
      ctx.beginPath();
      ctx.moveTo(p.x + (pv.x - p.x) * .12, p.y + (pv.y - p.y) * .12); ctx.lineTo(p.x, p.y); ctx.lineTo(p.x + (n.x - p.x) * .12, p.y + (n.y - p.y) * .12);
      ctx.stroke();
    });
    let li0 = 0; corners.forEach((c, i) => { if (c.x < corners[li0].x) li0 = i; });
    layerTags[li] = corners[li0];
    ctx.restore();
  };

  const drawLayerTags = () => {
    ctx.save(); ctx.globalAlpha = fade; ctx.textBaseline = "top"; ctx.textAlign = "left";
    layerTags.forEach((lp, li) => {
      if (!lp) return;
      const size = Math.max(9, Math.min(11, Math.round(10 * lp.f / 120)));
      ctx.font = `500 ${size}px ${MONO}`;
      const tw = ctx.measureText(LAYERS[li].name).width;
      const x = Math.max(4, Math.min(W - tw - 10, lp.x - 2));
      ctx.fillStyle = C.labelBg; ctx.fillRect(x, lp.y + 5, tw + 8, size * 1.6);
      ctx.fillStyle = C.muted; ctx.fillText(LAYERS[li].name, x + 4, lp.y + 7);
    });
    ctx.restore();
  };

  const linkEnds = (l) => {
    const a = byId[l[0]], b = byId[l[1]];
    if (a.layer === b.layer) return [[a.x, layerY(a.layer) + .004, a.z], [b.x, layerY(b.layer) + .004, b.z]];
    const lo = a.layer < b.layer ? a : b, hi = lo === a ? b : a;
    return [[lo.x, layerY(lo.layer) + lo.h, lo.z], [hi.x, layerY(hi.layer), hi.z]];
  };
  const isHotLink = (l) => hover && (l[0] === hover.id || l[1] === hover.id);

  const drawLinks = (filter) => {
    ctx.save(); ctx.globalAlpha = fade; ctx.lineCap = "round";
    LINKS.forEach((l) => {
      if (!filter(l)) return;
      const [A, B] = linkEnds(l);
      const p = proj3(...A), q = proj3(...B);
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
      if (l[2]) { ctx.setLineDash([4, 5]); ctx.strokeStyle = C.dash; ctx.lineWidth = 1.2; }
      else { ctx.setLineDash([]); ctx.strokeStyle = C.link; ctx.lineWidth = isHotLink(l) ? 2.6 : 1.5; }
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
      const p = proj3(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t);
      const r = Math.max(1.6, 3.2 * p.f / 130);
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 4);
      g.addColorStop(0, "rgba(95,182,200,.55)"); g.addColorStop(1, "rgba(95,182,200,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r * 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = C.dark ? "#DFF6FB" : C.cyan; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  };

  const FACES = [
    { i: [4, 5, 6, 7], n: [0, 1, 0] }, { i: [0, 1, 5, 4], n: [0, 0, -1] }, { i: [3, 7, 6, 2], n: [0, 0, 1] },
    { i: [0, 4, 7, 3], n: [-1, 0, 0] }, { i: [1, 2, 6, 5], n: [1, 0, 0] }
  ];
  const lift = (n) => (n.lift || 0);

  const drawNode = (n) => {
    const y0 = layerY(n.layer) + lift(n), y1 = y0 + n.h;
    const x0 = n.x - n.w / 2, x1 = n.x + n.w / 2, z0 = n.z - n.d / 2, z1 = n.z + n.d / 2;
    const v = [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]].map(p => proj3(...p));
    const hot = hover === n;
    ctx.save(); ctx.globalAlpha = fade;
    const base = n.primary || hot ? (C.dark ? [22, 52, 62] : [222, 240, 244]) : n.hub ? (C.dark ? [18, 40, 48] : [236, 246, 248]) : C.face;
    if (hot) { // halo no chão
      const c = proj3(n.x, layerY(n.layer) + .002, n.z);
      const r = Math.max(n.w, n.d) * c.f * 1.1;
      const g = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, r);
      g.addColorStop(0, C.hot); g.addColorStop(1, "rgba(95,182,200,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(c.x, c.y, r, r * .55, 0, 0, Math.PI * 2); ctx.fill();
    }
    FACES.forEach(f => {
      const pts = f.i.map(k => v[k]);
      const area = (pts[1].x - pts[0].x) * (pts[2].y - pts[0].y) - (pts[2].x - pts[0].x) * (pts[1].y - pts[0].y);
      if (area >= 0) return;
      const lam = Math.max(0, f.n[0] * LIGHT[0] + f.n[1] * LIGHT[1] + f.n[2] * LIGHT[2]);
      poly(pts);
      if (n.ghost) {
        ctx.setLineDash([3, 4]); ctx.strokeStyle = hot ? C.cyan : C.dash; ctx.lineWidth = hot ? 1.5 : 1; ctx.stroke(); ctx.setLineDash([]);
        return;
      }
      ctx.fillStyle = rgba(shade(base, (C.dark ? .82 : .9) + lam * (C.dark ? .55 : .14)), .97);
      ctx.fill();
      ctx.strokeStyle = hot || n.primary ? C.cyan : n.study ? C.wip : C.edge;
      ctx.lineWidth = hot ? 1.8 : n.primary ? 1.4 : 1;
      if (n.study && !hot) ctx.setLineDash([3, 3]);
      ctx.stroke(); ctx.setLineDash([]);
    });
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, zs = 0;
    v.forEach(p => { minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y); zs += p.z; });
    hits.push({ n, x0: minX, x1: maxX, y0: minY, y1: maxY, z: zs / 8 });
    if (!n.ghost) {
      const top = v.slice(4).reduce((a, p) => ({ x: a.x + p.x / 4, y: a.y + p.y / 4, f: a.f + p.f / 4 }), { x: 0, y: 0, f: 0 });
      const r = Math.max(1.4, 2.4 * top.f / 130);
      ctx.fillStyle = n.tone === "wip" ? C.wip : n.tone === "neutral" ? C.muted : C.ok;
      ctx.beginPath(); ctx.arc(top.x, top.y, r, 0, Math.PI * 2); ctx.fill();
      if (n.h > .35) {
        ctx.strokeStyle = n.primary || hot ? "rgba(95,182,200,.55)" : C.edge; ctx.lineWidth = 1;
        const zf = n.z + n.d / 2 + .001, zb = n.z - n.d / 2 - .001;
        const zz = proj3(n.x, y0 + n.h / 2, zf).z < proj3(n.x, y0 + n.h / 2, zb).z ? zf : zb;
        for (let s = 1; s <= 3; s++) {
          const yy = y0 + n.h * (s / 4.2);
          const a = proj3(n.x - n.w * .32, yy, zz), b = proj3(n.x + n.w * .32, yy, zz);
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    ctx.restore();
  };

  const drawLabel = (n) => {
    const p = proj3(n.x, layerY(n.layer) + lift(n) + n.h + .08, n.z);
    const hot = hover === n;
    const size = Math.max(8.5, Math.min(11.5, Math.round(10 * p.f / 128 * 10) / 10)) * (hot ? 1.12 : 1);
    ctx.save(); ctx.globalAlpha = fade;
    ctx.font = `${n.primary || hot || n.layer === 2 ? 600 : 500} ${size}px ${MONO}`;
    const tw = ctx.measureText(n.label).width;
    const padX = size * .55, h = size * 1.7;
    const x = p.x - tw / 2 - padX, y = p.y - h - 4;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, tw + padX * 2, h, 4); else ctx.rect(x, y, tw + padX * 2, h);
    ctx.fillStyle = hot ? (C.dark ? "rgba(23,58,68,.95)" : "rgba(222,240,244,.98)") : C.labelBg; ctx.fill();
    ctx.strokeStyle = hot || n.primary ? C.cyan : n.study ? C.wip : n.ghost ? C.dash : C.edge; ctx.lineWidth = 1;
    if ((n.ghost || n.study) && !hot) ctx.setLineDash([2, 3]);
    ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = n.primary || hot ? C.accent : C.text; ctx.textBaseline = "middle"; ctx.textAlign = "center";
    ctx.fillText(n.label, p.x, y + h / 2 + .5);
    ctx.restore();
    hits.push({ n, x0: x, x1: x + tw + padX * 2, y0: y, y1: y + h, z: p.z - 10 }); // rótulo tem prioridade
  };

  const render = () => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, Hh);
    hits.length = 0;
    const depth = (n) => proj3(n.x, layerY(n.layer) + n.h / 2, n.z).z;
    for (let li = 0; li < LAYERS.length; li++) {
      if (li > 0) {
        const vert = (l) => byId[l[0]].layer !== byId[l[1]].layer && Math.max(byId[l[0]].layer, byId[l[1]].layer) === li;
        drawLinks(vert); drawPackets(vert);
      }
      drawPlate(li);
      const same = (l) => byId[l[0]].layer === li && byId[l[1]].layer === li;
      drawLinks(same); drawPackets(same);
      NODES.filter(n => n.layer === li).sort((a, b) => depth(b) - depth(a)).forEach(drawNode);
    }
    NODES.slice().sort((a, b) => depth(b) - depth(a)).forEach(drawLabel);
    drawLayerTags();
    positionTip();
  };

  /* ------------------------------------------------------ dica (DOM) */
  const tip = document.createElement("div");
  tip.className = "scene-tip";
  tip.setAttribute("aria-hidden", "true");
  wrap.appendChild(tip);
  let tipFor = null;
  const fillTip = (n) => {
    if (tipFor === n) return;
    tipFor = n;
    if (!n) { tip.classList.remove("is-on"); return; }
    const cls = n.tone === "wip" ? "badge-wip" : n.tone === "neutral" ? "badge-neutral" : "badge-ok";
    const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    tip.innerHTML = `<span class="st-title">${esc(n.title || n.label)}</span>${n.status ? `<span class="badge ${cls}">${esc(n.status)}</span>` : ""}<span class="st-sub">${esc(n.sub || "")}</span><span class="st-go mono">${coarse.matches ? "toque" : "clique"} para abrir →</span>`;
    tip.classList.add("is-on");
  };
  const positionTip = () => {
    if (!tipFor) return;
    const p = proj3(tipFor.x, layerY(tipFor.layer) + tipFor.h + .08, tipFor.z);
    const tw = tip.offsetWidth || 220, th = tip.offsetHeight || 80;
    let x = p.x - tw / 2, y = p.y - th - 40;
    if (y < 6) y = proj3(tipFor.x, layerY(tipFor.layer), tipFor.z).y + 16;
    x = Math.max(6, Math.min(W - tw - 6, x));
    tip.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
  };

  /* ----------------------------------------------------- navegação */
  const go = (n) => {
    const el = document.querySelector(n.href);
    if (!el) return;
    el.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: n.href.startsWith("#projeto") || n.href.startsWith("#caso") ? "center" : "start" });
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
    el.classList.remove("is-target"); void el.offsetWidth; el.classList.add("is-target");
    setTimeout(() => el.classList.remove("is-target"), 2600);
    try { history.replaceState(null, "", n.href); } catch (e) { /* ignore */ }
  };

  const pick = (x, y) => {
    let best = null;
    hits.forEach(h => { if (x >= h.x0 - 4 && x <= h.x1 + 4 && y >= h.y0 - 4 && y <= h.y1 + 4 && (!best || h.z < best.z)) best = h; });
    return best ? best.n : null;
  };

  /* -------------------------------------------------------- dimensões */
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    W = Math.max(1, r.width); Hh = Math.max(1, r.height);
    dpr = Math.min(window.devicePixelRatio || 1, W < 600 ? 1.5 : 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(Hh * dpr);
    fit();
  };

  /* --------------------------------------------------------- animação */
  let running = false, visible = true, last = 0, raf = 0, t0 = 0, pending = false;
  const frameGap = (modest || coarse.matches) ? 1000 / 30 : 0;
  const AUTO_SPEED = 0.07; // rad/s: uma volta a cada ~90 s

  const step = (now, dt) => {
    const el = (now - t0) / 1000;
    const k = Math.min(1, el / 1.4), e = 1 - Math.pow(1 - k, 3);
    spread = 1 + (1 - e) * .5; fade = .15 + .85 * e;
    const idle = now - lastInteract > 3500 && !dragging && !hover;
    if (!reduceMotion.matches && idle) view.auto += AUTO_SPEED * dt;
    // inércia do arraste
    if (!dragging) { view.dragYaw += view.velYaw * dt; view.velYaw *= Math.pow(0.04, dt); }
    // paralaxe suave do cursor
    const a = Math.min(1, dt * 4);
    view.parYaw += (view.tParYaw - view.parYaw) * a;
    view.parPitch += (view.tParPitch - view.parPitch) * a;
    cam.yaw = BASE_YAW + view.auto + view.dragYaw + view.parYaw;
    cam.pitch = Math.max(.18, Math.min(.82, BASE_PITCH + view.dragPitch + view.parPitch));
    if (!reduceMotion.matches) packets.forEach(pk => { pk.t = (pk.t + pk.speed * dt) % 1; });
  };
  const tick = (now) => {
    raf = requestAnimationFrame(tick);
    if (frameGap && now - last < frameGap) return;
    const dt = Math.min(.05, (now - (last || now)) / 1000);
    last = now;
    step(now, dt);
    render();
  };
  const start = () => {
    if (running || reduceMotion.matches || !visible || document.hidden) return;
    running = true; last = 0; if (!t0) t0 = performance.now();
    raf = requestAnimationFrame(tick);
  };
  const stop = () => { running = false; cancelAnimationFrame(raf); };
  // movimento reduzido ou parado: redesenha só quando algo muda
  const requestRender = () => {
    if (running || pending) return;
    pending = true;
    requestAnimationFrame((now) => {
      pending = false;
      if (!t0) t0 = now - 5000;
      step(now, 1 / 60);
      render();
      if (Math.abs(view.velYaw) > .02 && reduceMotion.matches) { view.velYaw = 0; }
    });
  };

  /* ------------------------------------------------------- interação */
  let dragging = false, downX = 0, downY = 0, lastX = 0, lastY = 0, lastT = 0, moved = 0, pointerId = null;
  const local = (e) => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const setHover = (n) => {
    if (hover === n) return;
    hover = n; fillTip(n);
    canvas.style.cursor = dragging ? "grabbing" : n ? "pointer" : "grab";
    requestRender();
  };

  canvas.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    dragging = true; moved = 0; pointerId = e.pointerId;
    downX = lastX = e.clientX; downY = lastY = e.clientY; lastT = performance.now();
    view.velYaw = 0; lastInteract = performance.now();
    if (e.pointerType === "mouse") { canvas.setPointerCapture(e.pointerId); canvas.style.cursor = "grabbing"; }
  });
  canvas.addEventListener("pointermove", (e) => {
    const p = local(e);
    if (dragging && e.pointerId === pointerId) {
      const dx = e.clientX - lastX, dy = e.clientY - lastY, t = performance.now();
      moved = Math.max(moved, Math.hypot(e.clientX - downX, e.clientY - downY));
      if (moved > 4) {
        if (e.pointerType !== "mouse" && Math.abs(e.clientY - downY) > Math.abs(e.clientX - downX) * 1.2 && moved < 24) return; // deixa rolar a página no toque
        view.dragYaw += dx * .0085;
        view.dragPitch = Math.max(-.24, Math.min(.4, view.dragPitch + dy * .004));
        view.velYaw = dx * .0085 / Math.max(.008, (t - lastT) / 1000);
        lastInteract = t;
        setHover(null);
        requestRender();
      }
      lastX = e.clientX; lastY = e.clientY; lastT = t;
      return;
    }
    if (e.pointerType === "mouse") setHover(pick(p.x, p.y));
  });
  const end = (e) => {
    if (!dragging || e.pointerId !== pointerId) return;
    dragging = false;
    if (canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
    if (performance.now() - lastT > 90) view.velYaw = 0; // soltou parado: sem inércia
    view.velYaw = Math.max(-3, Math.min(3, view.velYaw));
    if (moved <= 6 && e.type === "pointerup") {
      const p = local(e); const n = pick(p.x, p.y);
      if (n) go(n);
    }
    lastInteract = performance.now();
    canvas.style.cursor = hover ? "pointer" : "grab";
    if (reduceMotion.matches) view.velYaw = 0;
    requestRender();
  };
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);
  canvas.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse" && !dragging) { setHover(null); } });

  // paralaxe leve com o cursor sobre a janela (só mouse)
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || reduceMotion.matches || dragging) return;
    view.tParYaw = (e.clientX / window.innerWidth - .5) * .35;
    view.tParPitch = Math.max(-.08, Math.min(.1, (e.clientY / window.innerHeight - .5) * .2));
  }, { passive: true });

  // lista para teclado e leitores de tela
  const nav = document.createElement("ul");
  nav.className = "scene-nav";
  nav.setAttribute("aria-label", "Explorar o mapa");
  nav.innerHTML = NODES.filter(n => n.href).map(n => `<li><a href="${n.href}" data-node="${n.id}">${n.label} — ${(n.title || "").replace(/</g, "&lt;")}</a></li>`).join("");
  wrap.appendChild(nav);
  nav.addEventListener("focusin", (e) => { const a = e.target.closest("a"); if (a) { lastInteract = performance.now(); setHover(byId[a.dataset.node]); } });
  nav.addEventListener("focusout", () => setHover(null));
  nav.addEventListener("click", (e) => { const a = e.target.closest("a"); if (!a) return; e.preventDefault(); go(byId[a.dataset.node]); });

  /* -------------------------------------------------------------- início */
  const init = () => {
    readColors(); resize();
    viewport && viewport.classList.add("has-3d");
    canvas.style.cursor = "grab";
    if (reduceMotion.matches) { t0 = performance.now() - 5000; requestRender(); } else start();
  };

  if ("ResizeObserver" in window) new ResizeObserver(() => { resize(); requestRender(); }).observe(canvas);
  else window.addEventListener("resize", () => { resize(); requestRender(); });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible ? start() : stop(); }, { threshold: 0.01 }).observe(canvas);
  }
  document.addEventListener("visibilitychange", () => { document.hidden ? stop() : start(); });
  document.addEventListener("themechange", () => { readColors(); requestRender(); });
  reduceMotion.addEventListener?.("change", () => { if (reduceMotion.matches) { stop(); requestRender(); } else start(); });

  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(init, init);
})();
