/* ==========================================================================
   SCRIPT.JS — Portfólio Pedro Henrique da Silva Pereira
   1. Utilidades           5. Renderização a partir de data.js
   2. Tema                 6. Entrada ao rolar e contadores
   3. Menu e link ativo    7. Inclinação 3D e luz do cursor
   4. Header e progresso   8. Copiar e-mail e formulário (mailto)
   Sem bibliotecas externas. Os dados renderizados vêm apenas de data.js;
   a entrada do visitante nunca é inserida como HTML.
   Também é carregado nas páginas internas (labs/ e blog/), sem data.js:
   cada bloco verifica se o elemento ou o dado existe antes de agir.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* 1. Utilidades -------------------------------------------------------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  /* Dados globais de data.js (ausentes nas páginas internas). */
  const DATA = {
    CAREER_START: typeof CAREER_START !== "undefined",
    CASOS_TECNICOS_DATA: typeof CASOS_TECNICOS_DATA !== "undefined",
    CERTIFICATIONS_DATA: typeof CERTIFICATIONS_DATA !== "undefined",
    EDUCATION_DATA: typeof EDUCATION_DATA !== "undefined",
    EXPERIENCE_DATA: typeof EXPERIENCE_DATA !== "undefined",
    GITHUB_SNAPSHOT: typeof GITHUB_SNAPSHOT !== "undefined",
    LABS_DATA: typeof LABS_DATA !== "undefined",
    PROFILE_DATA: typeof PROFILE_DATA !== "undefined",
    PROJECTS_DATA: typeof PROJECTS_DATA !== "undefined",
    STACK_DATA: typeof STACK_DATA !== "undefined",
    STACK_LEVELS: typeof STACK_LEVELS !== "undefined",
    TECH_GROUPS: typeof TECH_GROUPS !== "undefined",
  };
  const has = (name) => DATA[name] === true;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  const now = new Date();
  /** "abr/2026" → índice absoluto de mês; "atual" → mês corrente */
  const monthIndex = (txt) => {
    const m = String(txt).trim().toLowerCase().match(/^([a-zç]{3})\/(\d{4})$/);
    if (!m) return now.getFullYear() * 12 + now.getMonth();
    return Number(m[2]) * 12 + MONTHS.indexOf(m[1]);
  };
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const formatSpan = (months) => {
    const y = Math.floor(months / 12), m = months % 12;
    if (!y) return plural(m, "mês", "meses");
    return m ? `${plural(y, "ano", "anos")} e ${plural(m, "mês", "meses")}` : plural(y, "ano", "anos");
  };

  /* 2. Tema -------------------------------------------------------------- */
  const THEME_KEY = "portfolio-theme";
  const root = document.documentElement;
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  const currentTheme = () => root.getAttribute("data-theme") || (systemDark.matches ? "dark" : "light");
  $$("[data-theme-toggle]").forEach(btn => {
    const sync = () => btn.setAttribute("aria-pressed", String(currentTheme() === "dark"));
    sync();
    btn.addEventListener("click", () => {
      const next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* sem storage */ }
      sync();
      document.dispatchEvent(new CustomEvent("themechange", { detail: next }));
    });
  });
  systemDark.addEventListener?.("change", () => document.dispatchEvent(new CustomEvent("themechange")));

  $$(".current-year").forEach(el => { el.textContent = now.getFullYear(); });

  /* 3. Menu mobile e link ativo ----------------------------------------- */
  const nav = $("#site-nav");
  const toggle = $(".nav-toggle");
  if (nav && toggle) {
    const setOpen = (open) => {
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    };
    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { setOpen(false); toggle.focus(); } });
    document.addEventListener("click", e => { if (nav.classList.contains("open") && !nav.contains(e.target) && !toggle.contains(e.target)) setOpen(false); });
  }

  const navLinks = $$(".site-nav a[href^='#']");
  if (navLinks.length && "IntersectionObserver" in window) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id === "certificacoes" ? "stack" : entry.target.id;
        navLinks.forEach(link => {
          const active = link.getAttribute("href") === `#${id}`;
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current", "true"); else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(s => obs.observe(s));
  }

  /* 4. Header e barra de progresso -------------------------------------- */
  const header = $(".site-header");
  const progress = $(".scroll-progress");
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 8);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.setProperty("--progress", max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
    }
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* 5. Renderização ------------------------------------------------------ */
  const STATUS_CLASS = {
    "Funcional": "badge-ok", "Concluído": "badge-ok", "Concluída": "badge-ok", "Publicado": "badge-ok",
    "WIP": "badge-wip", "Em documentação": "badge-wip", "Em andamento": "badge-wip",
    "Interno": "badge-accent", "Especificação": "badge-neutral", "Planejado": "badge-neutral"
  };
  const TONE = { "badge-ok": "ok", "badge-wip": "wip" };
  const badge = (status) => `<span class="badge ${STATUS_CLASS[status] || "badge-neutral"}">${esc(status)}</span>`;
  const toneOf = (status) => TONE[STATUS_CLASS[status]] || "neutral";
  const tags = (list) => `<ul class="tags" aria-label="Tecnologias">${list.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`;
  const delay = (i) => `style="--d:${Math.min(i, 6) * 70}ms"`;

  /* Experiência */
  const exp = $("#experience-container");
  if (exp && has("EXPERIENCE_DATA")) {
    exp.innerHTML = EXPERIENCE_DATA.map((e, i) => {
      const [start, end] = e.period.split(/\s+[—–-]\s+/);
      const months = Math.max(1, monthIndex(end) - monthIndex(start));
      return `
      <li class="job reveal${e.current ? " is-current" : ""}" ${delay(i)}>
        <span class="job-node" aria-hidden="true"></span>
        <div class="job-when">
          <div class="job-period">${esc(e.period)}</div>
          <div class="job-duration">${esc(formatSpan(months))}${e.current ? " · até hoje" : ""}</div>
        </div>
        <article class="card job-card spot">
          <h3>${esc(e.role)}${e.current ? ' <span class="badge badge-ok">atual</span>' : ""}</h3>
          <p class="job-company">${esc(e.company)}</p>
          <p class="job-summary">${esc(e.summary)}</p>
          <ul>${e.activities.map(a => `<li>${esc(a)}</li>`).join("")}</ul>
        </article>
      </li>`;
    }).join("");
  }

  const edu = $("#education-container");
  if (edu && has("EDUCATION_DATA")) {
    edu.innerHTML = EDUCATION_DATA.map(e => `
      <article class="card edu reveal">
        <span class="edu-icon" aria-hidden="true">SI</span>
        <div>
          <p class="card-kicker">Formação</p>
          <h3>${esc(e.title)}</h3>
          <p>${esc(e.org)} · ${esc(e.period)}</p>
        </div>
      </article>`).join("");
  }

  /* Projetos */
  const projectCard = (p, i) => {
    const tone = toneOf(p.status);
    const media = p.cover ? `
        <figure class="project-media">
          <img class="is-cover" src="${esc(p.cover)}" alt="Capa de ${esc(p.title)}: diagrama da arquitetura real do projeto" width="1280" height="640" loading="lazy" decoding="async">
          ${p.shot ? `
          <img class="is-shot" src="${esc(p.shot.src)}" alt="${esc(p.shot.alt)}" width="${p.shot.w}" height="${p.shot.h}" loading="lazy" decoding="async" hidden>
          <figcaption class="media-caption" hidden>${esc(p.shot.caption)}</figcaption>
          <div class="media-tabs" role="group" aria-label="Imagem de ${esc(p.title)}">
            <button type="button" aria-pressed="true" data-view="cover">Arquitetura</button>
            <button type="button" aria-pressed="false" data-view="shot">Captura real</button>
          </div>` : ""}
        </figure>` : "";
    return `
      <article class="card project spot${p.cover ? " tilt project--featured" : ""} reveal" id="projeto-${esc(p.id)}" data-tone="${tone}" ${delay(i % 2)}>
        ${media}
        <div class="project-body">
          <div class="project-head">
            <div>
              ${p.code ? `<p class="project-code"><b>${esc(p.code)}</b> · ${String(i + 1).padStart(2, "0")}</p>` : ""}
              <h3>${esc(p.title)}</h3>
              <p class="project-kind">${esc(p.kind)}</p>
            </div>
            ${badge(p.status)}
          </div>
          <p class="project-summary">${esc(p.summary)}</p>
          <p class="project-problem"><strong>Problema:</strong> ${esc(p.problem)}</p>
          ${p.metric ? `<p class="project-metric"><strong>${esc(p.metric.value)}</strong><span>${esc(p.metric.label)}</span></p>` : ""}
          ${tags(p.tech)}
          <details>
            <summary>Detalhes técnicos</summary>
            <dl>
              <div><dt>O que existe</dt><dd><ul>${p.built.map(b => `<li>${esc(b)}</li>`).join("")}</ul></dd></div>
              <div><dt>Testes</dt><dd>${esc(p.tests)}</dd></div>
              <div><dt>Limitações</dt><dd>${esc(p.limits)}</dd></div>
            </dl>
          </details>
          ${p.note ? `<p class="project-note">${esc(p.note)}</p>` : ""}
          <div class="project-foot">
            ${p.repo
              ? `<a class="btn" href="${esc(p.repo)}" target="_blank" rel="noopener"><svg width="18" height="18" aria-hidden="true"><use href="#i-github"/></svg>Repositório<span class="visually-hidden"> de ${esc(p.title)}</span></a>`
              : `<span class="mono small muted">${p.status === "Interno" ? "código não público" : p.id === "barberflow" ? "não publicado" : "repositório em preparação"}</span>`}
            ${p.demo && p.id !== "portfolio" ? `<a class="btn" href="${esc(p.demo)}" target="_blank" rel="noopener"><svg width="16" height="16" aria-hidden="true"><use href="#i-external"/></svg>Demo ao vivo<span class="visually-hidden"> de ${esc(p.title)}</span></a>` : ""}
            ${p.id === "portfolio" ? `<span class="mono small muted">você está nele</span>` : ""}
          </div>
        </div>
      </article>`;
  };

  const proj = $("#projects-container");
  if (proj && has("PROJECTS_DATA")) {
    proj.innerHTML = PROJECTS_DATA.filter(p => p.featured).map(projectCard).join("");
    const others = $("#projects-others");
    if (others) others.innerHTML = PROJECTS_DATA.filter(p => !p.featured).map((p, i) => projectCard({ ...p, code: null }, i)).join("");

    /* Alternância Arquitetura / Captura real */
    proj.addEventListener("click", (e) => {
      const btn = e.target.closest(".media-tabs button");
      if (!btn) return;
      const fig = btn.closest(".project-media");
      const showShot = btn.dataset.view === "shot";
      fig.querySelector(".is-cover").hidden = showShot;
      fig.querySelector(".is-shot").hidden = !showShot;
      fig.querySelector(".media-caption").hidden = !showShot;
      fig.querySelectorAll(".media-tabs button").forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
    });
  }

  /* Painel: tudo calculado a partir de data.js */
  const dash = $("#dashboard-container");
  if (dash && has("PROJECTS_DATA") && has("GITHUB_SNAPSHOT")) {
    const pub = PROJECTS_DATA.filter(p => p.repo);
    const notPub = PROJECTS_DATA.length - pub.length;
    const byStatus = {};
    pub.forEach(p => { byStatus[p.status] = (byStatus[p.status] || 0) + 1; });
    const statusOrder = Object.keys(byStatus).sort((a, b) => ["ok", "wip", "neutral"].indexOf(toneOf(a)) - ["ok", "wip", "neutral"].indexOf(toneOf(b)));
    const barClass = { ok: "bar-ok", wip: "bar-wip", neutral: "bar-neutral" };

    const tested = PROJECTS_DATA.filter(p => p.testCount).sort((a, b) => b.testCount - a.testCount);
    const testSum = tested.reduce((s, p) => s + p.testCount, 0);
    const testMax = Math.max(...tested.map(p => p.testCount));

    const start = has("CAREER_START") ? CAREER_START : { year: 2025, month: 2, label: "fev/2025" };
    const startIdx = start.year * 12 + (start.month - 1);
    const nowIdx = now.getFullYear() * 12 + now.getMonth();
    const careerMonths = Math.max(1, nowIdx - startIdx);
    const jobs = has("EXPERIENCE_DATA") ? [...EXPERIENCE_DATA].reverse() : [];
    const segs = jobs.map(j => {
      const [a, b] = j.period.split(/\s+[—–-]\s+/);
      const s = Math.max(0, monthIndex(a) - startIdx), e = Math.min(careerMonths, monthIndex(b) - startIdx);
      return { left: (s / careerMonths) * 100, width: Math.max(2, ((e - s) / careerMonths) * 100), current: j.current, label: a };
    });

    const gh = GITHUB_SNAPSHOT;
    const certs = has("CERTIFICATIONS_DATA") ? CERTIFICATIONS_DATA : [];
    const labs = has("LABS_DATA") ? LABS_DATA : [];
    const casos = has("CASOS_TECNICOS_DATA") ? CASOS_TECNICOS_DATA : [];
    const labsDoing = labs.filter(l => l.status !== "Planejado").length;

    dash.innerHTML = `
      <article class="card tile tile-a spot reveal">
        <div class="tile-head"><span>Experiência em TI</span><span class="src">desde ${esc(start.label)}</span></div>
        <div class="tile-value" data-count="${careerMonths}">${careerMonths}<small>meses</small></div>
        <p class="tile-sub">${esc(formatSpan(careerMonths))} entre estágio de suporte e equipe de TI corporativa.</p>
        <div class="career-track" aria-hidden="true">
          ${segs.map((s, i) => `<span class="seg ${s.current ? "seg-b" : "seg-a"}" style="left:${s.left}%;width:${s.width}%"></span><span class="tick ${i === 0 ? "start" : ""}" style="left:${s.left}%">${esc(s.label)}</span>`).join("")}
          <span class="tick end" style="left:100%">hoje</span>
        </div>
        <ul class="mini-legend"><li><span class="lvl lvl-proj"></span> estágio AEDB</li><li><span class="lvl lvl-prof"></span> Transmargoo</li></ul>
      </article>

      <article class="card tile tile-b spot reveal" style="--d:70ms">
        <div class="tile-head"><span>Projetos públicos</span><span class="src">no GitHub</span></div>
        <div class="tile-value" data-count="${pub.length}">${pub.length}<small>repositórios</small></div>
        <div class="bar-stack" role="img" aria-label="${statusOrder.map(s => `${byStatus[s]} ${s}`).join(", ")}">
          ${statusOrder.map(s => `<span class="${barClass[toneOf(s)]}" style="flex:${byStatus[s]}"></span>`).join("")}
        </div>
        <ul class="mini-legend">${statusOrder.map(s => `<li><b>${byStatus[s]}</b>${esc(s.toLowerCase())}</li>`).join("")}</ul>
        <p class="tile-foot">+ ${notPub} sem código público (interno e especificação em grupo)</p>
      </article>

      <article class="card tile tile-c spot reveal" style="--d:140ms">
        <div class="tile-head"><span>Testes e verificações</span><span class="src">declarados nos READMEs</span></div>
        <div class="tile-value" data-count="${testSum}">${testSum}<small>automatizados</small></div>
        <ul class="bars">${tested.map(p => `
          <li><span class="b-name">${esc(p.title)}</span><span class="b-track"><span class="b-fill" style="--w:${Math.max(2, (p.testCount / testMax) * 100).toFixed(1)}%"></span></span><span class="b-val">${p.testCount}</span></li>`).join("")}
        </ul>
        <p class="tile-foot">Inclusão 360° conta verificações de interface no Chromium; Campus AI soma Python e extensão.</p>
      </article>

      <article class="card tile tile-d spot reveal">
        <div class="tile-head"><span>GitHub · atividade</span><span class="src">retrato de ${esc(gh.date)}</span></div>
        <div class="kv">
          <div><strong data-count="${gh.commits}">${gh.commits}</strong><span>commits nos repositórios públicos</span></div>
          <div><strong data-count="${gh.contributions12m}">${gh.contributions12m}</strong><span>contribuições em ${gh.activeDays12m} dias, últimos 12 meses</span></div>
          <div><strong>${esc(gh.since)}</strong><span>conta criada</span></div>
        </div>
        <ul class="bars" aria-label="Linguagens por número de repositórios">${gh.languages.map(l => `
          <li><span class="b-name">${esc(l.name)}</span><span class="b-track"><span class="b-fill" style="--w:${((l.repos / gh.publicRepos) * 100).toFixed(1)}%"></span></span><span class="b-val">${l.repos} de ${gh.publicRepos}</span></li>`).join("")}
        </ul>
        <p class="tile-foot">Linguagens contadas por repositório, sem porcentagem de bytes · fonte: API do GitHub · <a href="${esc(gh.source)}" target="_blank" rel="noopener">ver perfil</a></p>
      </article>

      <article class="card tile tile-e spot reveal" style="--d:70ms">
        <div class="tile-head"><span>Estudo e documentação</span><span class="src">neste site</span></div>
        <div class="kv">
          <div><strong data-count="${certs.length}">${certs.length}</strong><span>certificações · ${certs.filter(c => c.verifyUrl).length} verificável</span></div>
          <div><strong data-count="${labs.length}">${labs.length}</strong><span>labs · ${labsDoing} em documentação</span></div>
          <div><strong data-count="${casos.length}">${casos.length}</strong><span>casos técnicos reais</span></div>
        </div>
        <p class="tile-sub">Status declarado em tudo: o que está em andamento aparece como WIP, em documentação ou planejado, nunca como concluído.</p>
      </article>`;
  }

  /* Casos técnicos */
  const LANG = (document.documentElement.lang || "pt").slice(0, 2);
  const caseDiagram = (c) => {
    const d = c.diagram && window.CASE_DIAGRAMS && window.CASE_DIAGRAMS.render(c.diagram, LANG);
    if (!d) return "";
    return `
        <figure class="case-dg" data-state="before">
          <div class="dg-tabs" role="group" aria-label="${esc(d.label.before)} / ${esc(d.label.after)}">
            <button type="button" data-dg="before" aria-pressed="true">${esc(d.label.before)}</button>
            <button type="button" data-dg="after" aria-pressed="false">${esc(d.label.after)}</button>
          </div>
          <div class="dg-stage"><div class="dg-pane dg-before">${d.before}</div><div class="dg-pane dg-after" aria-hidden="true">${d.after}</div></div>
        </figure>`;
  };
  const casosEl = $("#casos-container");
  if (casosEl) casosEl.addEventListener("click", (e) => {
    const b = e.target.closest(".dg-tabs button");
    if (!b) return;
    const fig = b.closest(".case-dg");
    fig.dataset.state = b.dataset.dg;
    fig.querySelectorAll(".dg-tabs button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    fig.querySelector(".dg-before").setAttribute("aria-hidden", String(b.dataset.dg !== "before"));
    fig.querySelector(".dg-after").setAttribute("aria-hidden", String(b.dataset.dg !== "after"));
  });
  if (casosEl && has("CASOS_TECNICOS_DATA")) {
    casosEl.innerHTML = CASOS_TECNICOS_DATA.map((c, i) => `
      <article class="card case spot reveal" id="caso-${String(i + 1).padStart(2, "0")}" ${delay(i)}>
        <div class="case-top"><span>CASO-${String(i + 1).padStart(2, "0")}</span><span class="badge badge-ok">resolvido</span></div>
        <h3>${esc(c.title)}</h3>
        ${caseDiagram(c)}
        <dl>
          <div><dt>Problema</dt><dd>${esc(c.problem)}</dd></div>
          <div><dt>Contexto</dt><dd>${esc(c.context)}</dd></div>
          <div><dt>Solução</dt><dd>${esc(c.solution)}</dd></div>
          <div class="is-result"><dt>Resultado</dt><dd class="case-result">${esc(c.result)}</dd></div>
        </dl>
        ${tags(c.tech)}
      </article>`).join("");
  }

  /* Laboratórios */
  const labsEl = $("#labs-container");
  if (labsEl && has("LABS_DATA")) {
    labsEl.innerHTML = LABS_DATA.map((l, i) => `
      <article class="lab reveal${l.status === "Planejado" ? " is-planned" : ""}" id="${esc(l.code.toLowerCase())}" ${delay(i)}>
        <div class="lab-code">${esc(l.code)}<small>${esc(l.date)}</small></div>
        <div>
          <h3>${esc(l.title)}</h3>
          <p>${esc(l.description)}</p>
          ${l.env ? `<p class="lab-env">${esc(l.env)}</p>` : ""}
        </div>
        <div class="lab-meta">
          ${badge(l.status)}
          <a href="${esc(l.page)}">${l.status === "Planejado" ? "Ver roteiro" : "Ver página"}<span class="visually-hidden"> do ${esc(l.code)}</span></a>
          ${l.repo ? `<a href="${esc(l.repo)}" target="_blank" rel="noopener">Repositório<span class="visually-hidden"> do ${esc(l.code)}</span></a>` : ""}
        </div>
      </article>`).join("");
  }

  /* Stack */
  const legend = $("#level-legend");
  if (legend && has("STACK_LEVELS")) {
    legend.innerHTML = Object.entries(STACK_LEVELS).map(([k, v]) => `<li><span class="lvl lvl-${k}"></span>${esc(v.label)}</li>`).join("");
  }
  const stackEl = $("#stack-container");
  if (stackEl && has("STACK_DATA")) {
    const icon = (it) => it.icon
      ? `<span class="stack-ico"><img src="assets/icons/${esc(it.icon)}.svg" alt="" width="28" height="28" loading="lazy" decoding="async"></span>`
      : it.mono ? `<span class="stack-mono" aria-hidden="true">${esc(it.mono)}</span>`
      : `<span class="stack-ico"><svg aria-hidden="true"><use href="#i-${esc(it.glyph)}"/></svg></span>`;
    stackEl.innerHTML = STACK_DATA.map((g, gi) => `
      <section class="card stack-group reveal" data-group="${esc(g.id)}" aria-labelledby="stk-${esc(g.id)}" ${delay(gi)}>
        <div class="stack-bar" aria-hidden="true"><span class="dots"><i></i><i></i><i></i></span><span class="cmd">$ ls <b>${esc(g.path)}/</b></span><span class="count">${g.items.length} itens</span></div>
        <h3 id="stk-${esc(g.id)}">${esc(g.title)}</h3>
        <ul class="stack-tiles">${g.items.map(it => `
          <li class="stack-tile is-${esc(it.level)}"${it.note ? ` title="${esc(it.note)}"` : ""}>
            ${icon(it)}
            <span class="stack-name">${esc(it.name)}</span>
            <span class="stack-lvl"><span class="lvl lvl-${esc(it.level)}" aria-hidden="true"></span>${esc(STACK_LEVELS[it.level].short)}</span>
          </li>`).join("")}
        </ul>
      </section>`).join("");
  }

  const tech = $("#tech-container");
  if (tech && has("TECH_GROUPS")) {
    tech.innerHTML = TECH_GROUPS.map(g => `
      <div class="tech-group">
        <h3>${esc(g.title)}</h3>
        <table class="tech-table">
          <thead><tr><th scope="col">Tecnologia</th><th scope="col">Nível</th><th scope="col">Onde usei</th></tr></thead>
          <tbody>${g.items.map(i => {
            const lvl = TECH_STATUS_LEVELS[i.statusKey];
            return `<tr><td>${esc(i.name)}</td><td><span class="badge ${lvl.className}">${esc(lvl.label)}</span></td><td>${esc(i.whereUsed)}</td></tr>`;
          }).join("")}</tbody>
        </table>
      </div>`).join("");
  }

  /* Certificações */
  const certsEl = $("#cert-container");
  if (certsEl && has("CERTIFICATIONS_DATA")) {
    const seal = (issuer) => /aws/i.test(issuer) ? "aws" : /cisco/i.test(issuer) ? "cisco" : null;
    certsEl.innerHTML = CERTIFICATIONS_DATA.map((c, i) => `
      <article class="card cert spot reveal${c.verifyUrl ? " is-verified" : ""}" ${delay(i)}>
        ${seal(c.issuer) ? `<span class="cert-seal" aria-hidden="true"><img src="assets/icons/${seal(c.issuer)}.svg" alt="" width="30" height="30" loading="lazy"></span>` : ""}
        <p class="card-kicker">${esc(c.issuer)}</p>
        <h3>${esc(c.name)}</h3>
        ${c.detail ? `<p class="muted small">${esc(c.detail)}</p>` : ""}
        <p class="cert-foot">${c.verifyUrl
          ? `<a href="${esc(c.verifyUrl)}" target="_blank" rel="noopener">Verificar no Credly <svg width="14" height="14" aria-hidden="true"><use href="#i-external"/></svg><span class="visually-hidden"> ${esc(c.name)}</span></a>`
          : `<span class="pending">${c.detail ? "sem link público de verificação" : "nome oficial, data e link pendentes"}</span>`}</p>
      </article>`).join("");
  }

  /* 6. Entrada ao rolar e contadores ------------------------------------- */
  const animateCount = (el) => {
    const target = Number(el.dataset.count);
    const suffix = el.querySelector("small") ? el.querySelector("small").outerHTML : "";
    if (!Number.isFinite(target) || reduceMotion.matches || target < 4) return;
    const t0 = performance.now(), dur = 1100;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - k, 3);
      el.innerHTML = Math.round(target * eased) + suffix;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        entry.target.querySelectorAll("[data-count]").forEach(animateCount);
        io.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add("is-in"));
  }

  /* 7. Inclinação 3D e luz que segue o cursor ---------------------------- */
  const spots = $$(".spot");
  spots.forEach(el => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
  const enableTilt = () => finePointer.matches && !reduceMotion.matches;
  $$(".tilt").forEach(el => {
    const MAX = 3.2;
    let raf = 0;
    el.addEventListener("pointermove", (e) => {
      if (!enableTilt()) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.classList.add("is-tilting");
        el.style.setProperty("--ry", `${(px * MAX * 2).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${(-py * MAX * 2).toFixed(2)}deg`);
      });
    });
    el.addEventListener("pointerleave", () => {
      cancelAnimationFrame(raf);
      el.classList.remove("is-tilting");
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    });
  });

  /* 8. Copiar e-mail ------------------------------------------------------ */
  $$("[data-copy]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const label = btn.querySelector(".copy-label");
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.classList.add("is-done");
        if (label) label.textContent = "Copiado";
      } catch (e) {
        if (label) label.textContent = "Selecione e copie";
      }
      setTimeout(() => { btn.classList.remove("is-done"); if (label) label.textContent = "Copiar"; }, 2200);
    });
  });

  /* Formulário: monta um e-mail no cliente do visitante ------------------ */
  const form = $("#contact-form");
  if (form && has("PROFILE_DATA")) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#contact-name").value.trim();
      const subject = $("#contact-subject").value.trim();
      const message = $("#contact-message").value.trim();
      const feedback = $("#form-feedback");
      feedback.classList.remove("error");
      if (!name || !message) {
        feedback.textContent = "Preencha nome e mensagem.";
        feedback.classList.add("error");
        (!name ? $("#contact-name") : $("#contact-message")).focus();
        return;
      }
      const params = new URLSearchParams({
        subject: subject || `Contato pelo portfólio — ${name}`,
        body: `${message}\n\n— ${name}`
      }).toString().replace(/\+/g, "%20");
      window.location.href = `mailto:${PROFILE_DATA.email}?${params}`;
      feedback.textContent = `Abrindo o seu aplicativo de e-mail. Se nada abrir, escreva para ${PROFILE_DATA.email}.`;
    });
  }
});
