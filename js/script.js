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

  /* Textos da interface (o conteúdo vem de data.js ou data.en.js) */
  const LANG = (document.documentElement.lang || "pt").slice(0, 2) === "en" ? "en" : "pt";
  /* Prefixo dos caminhos: a versão em inglês fica em en/ (data-base="../") */
  const BASE = document.documentElement.dataset.base || "";
  const T = {
    pt: {
      month: ["mês", "meses"], year: ["ano", "anos"], and: "e", untilNow: " · até hoje", current: "atual",
      menuOpen: "Abrir menu", menuClose: "Fechar menu", education: "Formação",
      coverAlt: (t) => `Capa de ${t}: diagrama da arquitetura real do projeto`, imageOf: "Imagem de",
      arch: "Arquitetura", shot: "Captura real", problem: "Problema:", details: "Detalhes técnicos",
      built: "O que existe", tests: "Testes", limits: "Limitações", repo: "Repositório", of: "de", demo: "Demo ao vivo",
      notPublic: "código não público", notPublished: "não publicado", preparing: "repositório em preparação", youAreHere: "você está nele",
      dExp: "Experiência em TI", since: "desde", months: "meses",
      dExpSub: (span) => `${span} entre estágio de suporte e equipe de TI corporativa.`, today: "hoje", intern: "estágio AEDB",
      dProj: "Projetos públicos", onGh: "no GitHub", repos: "repositórios",
      dProjFoot: (n) => `+ ${n} sem código público (interno e especificação em grupo)`,
      dTests: "Testes e verificações", fromReadmes: "declarados nos READMEs", automated: "automatizados",
      dTestsFoot: "Inclusão 360° conta verificações de interface no Chromium; Campus AI soma Python e extensão.",
      dGh: "GitHub · atividade", checkedOn: "conferido em", commits: "commits nos repositórios públicos",
      contribs: (d) => `contribuições em ${d} dias, últimos 12 meses`, created: "conta criada",
      langsLabel: "Linguagens por número de repositórios", outOf: "de",
      ghFoot: "Linguagens contadas por repositório, sem porcentagem de bytes · fonte: API do GitHub, toda segunda-feira ·", seeProfile: "ver perfil",
      dStudy: "Estudo e documentação", onSite: "neste site", certs: (v) => `certificações · ${v} verificável`,
      labs: (d) => `labs · ${d} em documentação`, cases: "casos técnicos reais",
      dStudySub: "Status declarado em tudo: o que está em andamento aparece como WIP, em documentação ou planejado, nunca como concluído.",
      caseWord: "CASO", solved: "resolvido", cProblem: "Problema", cContext: "Contexto", cSolution: "Solução", cResult: "Resultado",
      seePlan: "Ver roteiro", seePage: "Ver página", ofLab: "do", items: "itens",
      thTech: "Tecnologia", thLevel: "Nível", thWhere: "Onde usei",
      verify: "Verificar no Credly", noVerify: "sem link público de verificação", pending: "nome oficial, data e link pendentes",
      copied: "Copiado", copy: "Copiar", copyFail: "Selecione e copie",
      formMissing: "Preencha nome e mensagem.", formSubject: (n) => `Contato pelo portfólio — ${n}`,
      formOpening: (e) => `Abrindo o seu aplicativo de e-mail. Se nada abrir, escreva para ${e}.`
    },
    en: {
      month: ["month", "months"], year: ["year", "years"], and: "and", untilNow: " · to date", current: "current",
      menuOpen: "Open menu", menuClose: "Close menu", education: "Education",
      coverAlt: (t) => `${t} cover: diagram of the project's real architecture`, imageOf: "Image of",
      arch: "Architecture", shot: "Real screenshot", problem: "Problem:", details: "Technical details",
      built: "What exists", tests: "Tests", limits: "Limitations", repo: "Repository", of: "of", demo: "Live demo",
      notPublic: "code not public", notPublished: "not published", preparing: "repository in preparation", youAreHere: "you are here",
      dExp: "IT experience", since: "since", months: "months",
      dExpSub: (span) => `${span} across a support internship and a corporate IT team.`, today: "today", intern: "AEDB internship",
      dProj: "Public projects", onGh: "on GitHub", repos: "repositories",
      dProjFoot: (n) => `+ ${n} without public code (internal and group specification)`,
      dTests: "Tests and checks", fromReadmes: "stated in the READMEs", automated: "automated",
      dTestsFoot: "Inclusão 360° counts UI checks in Chromium; Campus AI adds Python and extension tests.",
      dGh: "GitHub · activity", checkedOn: "checked on", commits: "commits in public repositories",
      contribs: (d) => `contributions on ${d} days, last 12 months`, created: "account created",
      langsLabel: "Languages by number of repositories", outOf: "of",
      ghFoot: "Languages counted per repository, no byte percentages · source: GitHub API, every Monday ·", seeProfile: "see profile",
      dStudy: "Study and documentation", onSite: "on this site", certs: (v) => `certifications · ${v} verifiable`,
      labs: (d) => `labs · ${d} being documented`, cases: "real support cases",
      dStudySub: "Every status is declared: work in progress shows as WIP, being documented or planned, never as done.",
      caseWord: "CASE", solved: "solved", cProblem: "Problem", cContext: "Context", cSolution: "Solution", cResult: "Result",
      seePlan: "See plan", seePage: "See page", ofLab: "for", items: "items",
      thTech: "Technology", thLevel: "Level", thWhere: "Where I used it",
      verify: "Verify on Credly", noVerify: "no public verification link", pending: "official name, date and link pending",
      copied: "Copied", copy: "Copy", copyFail: "Select and copy",
      formMissing: "Please fill in name and message.", formSubject: (n) => `Contact from portfolio — ${n}`,
      formOpening: (e) => `Opening your email app. If nothing opens, write to ${e}.`
    }
  }[LANG];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  const MONTHS_EN = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
  const now = new Date();
  /** "abr/2026" → índice absoluto de mês; "atual" → mês corrente */
  const monthIndex = (txt) => {
    const m = String(txt).trim().toLowerCase().match(/^([a-zç]{3})\/(\d{4})$/);
    if (!m) return now.getFullYear() * 12 + now.getMonth();
    const i = MONTHS.indexOf(m[1]) >= 0 ? MONTHS.indexOf(m[1]) : MONTHS_EN.indexOf(m[1]);
    return Number(m[2]) * 12 + i;
  };
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const formatSpan = (months) => {
    const y = Math.floor(months / 12), m = months % 12;
    if (!y) return plural(m, ...T.month);
    return m ? `${plural(y, ...T.year)} ${T.and} ${plural(m, ...T.month)}` : plural(y, ...T.year);
  };

  const EN_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const enDate = (iso, fallback) => { const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})$/); return m ? `${EN_MONTHS[+m[2] - 1]} ${+m[3]}, ${m[1]}` : fallback; };
  const enMonth = (iso, fallback) => { const m = String(iso || "").match(/^(\d{4})-(\d{2})$/); return m ? `${EN_MONTHS[+m[2] - 1]} ${m[1]}` : fallback; };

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
      toggle.setAttribute("aria-label", open ? T.menuClose : T.menuOpen);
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
    "Interno": "badge-accent", "Especificação": "badge-neutral", "Planejado": "badge-neutral",
    "Working": "badge-ok", "Completed": "badge-ok", "Published": "badge-ok", "Being documented": "badge-wip",
    "Internal": "badge-accent", "Specification": "badge-neutral", "Planned": "badge-neutral"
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
          <div class="job-duration">${esc(formatSpan(months))}${e.current ? T.untilNow : ""}</div>
        </div>
        <article class="card job-card spot">
          <h3>${esc(e.role)}${e.current ? ` <span class="badge badge-ok">${T.current}</span>` : ""}</h3>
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
          <p class="card-kicker">${T.education}</p>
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
          <img class="is-cover" src="${esc(p.cover)}" alt="${esc(T.coverAlt(p.title))}" width="1280" height="640" loading="lazy" decoding="async">
          ${p.shot ? `
          <img class="is-shot" src="${esc(p.shot.src)}" alt="${esc(p.shot.alt)}" width="${p.shot.w}" height="${p.shot.h}" loading="lazy" decoding="async" hidden>
          <figcaption class="media-caption" hidden>${esc(p.shot.caption)}</figcaption>
          <div class="media-tabs" role="group" aria-label="${T.imageOf} ${esc(p.title)}">
            <button type="button" aria-pressed="true" data-view="cover">${T.arch}</button>
            <button type="button" aria-pressed="false" data-view="shot">${T.shot}</button>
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
          <p class="project-problem"><strong>${T.problem}</strong> ${esc(p.problem)}</p>
          ${p.metric ? `<p class="project-metric"><strong>${esc(p.metric.value)}</strong><span>${esc(p.metric.label)}</span></p>` : ""}
          ${tags(p.tech)}
          <details>
            <summary>${T.details}</summary>
            <dl>
              <div><dt>${T.built}</dt><dd><ul>${p.built.map(b => `<li>${esc(b)}</li>`).join("")}</ul></dd></div>
              <div><dt>${T.tests}</dt><dd>${esc(p.tests)}</dd></div>
              <div><dt>${T.limits}</dt><dd>${esc(p.limits)}</dd></div>
            </dl>
          </details>
          ${p.note ? `<p class="project-note">${esc(p.note)}</p>` : ""}
          <div class="project-foot">
            ${p.repo
              ? `<a class="btn" href="${esc(p.repo)}" target="_blank" rel="noopener"><svg width="18" height="18" aria-hidden="true"><use href="#i-github"/></svg>${T.repo}<span class="visually-hidden"> ${T.of} ${esc(p.title)}</span></a>`
              : `<span class="mono small muted">${/Interno|Internal/.test(p.status) ? T.notPublic : p.id === "barberflow" ? T.notPublished : T.preparing}</span>`}
            ${p.demo && p.id !== "portfolio" ? `<a class="btn" href="${esc(p.demo)}" target="_blank" rel="noopener"><svg width="16" height="16" aria-hidden="true"><use href="#i-external"/></svg>${T.demo}<span class="visually-hidden"> ${T.of} ${esc(p.title)}</span></a>` : ""}
            ${p.id === "portfolio" ? `<span class="mono small muted">${T.youAreHere}</span>` : ""}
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
    const labsDoing = labs.filter(l => !/Planejado|Planned/.test(l.status)).length;

    dash.innerHTML = `
      <article class="card tile tile-a spot reveal">
        <div class="tile-head"><span>${T.dExp}</span><span class="src">${T.since} ${esc(start.label)}</span></div>
        <div class="tile-value" data-count="${careerMonths}">${careerMonths}<small>${T.months}</small></div>
        <p class="tile-sub">${esc(T.dExpSub(formatSpan(careerMonths)))}</p>
        <div class="career-track" aria-hidden="true">
          ${segs.map((s, i) => `<span class="seg ${s.current ? "seg-b" : "seg-a"}" style="left:${s.left}%;width:${s.width}%"></span><span class="tick ${i === 0 ? "start" : ""}" style="left:${s.left}%">${esc(s.label)}</span>`).join("")}
          <span class="tick end" style="left:100%">${T.today}</span>
        </div>
        <ul class="mini-legend"><li><span class="lvl lvl-proj"></span> ${T.intern}</li><li><span class="lvl lvl-prof"></span> Transmargoo</li></ul>
      </article>

      <article class="card tile tile-b spot reveal" style="--d:70ms">
        <div class="tile-head"><span>${T.dProj}</span><span class="src">${T.onGh}</span></div>
        <div class="tile-value" data-count="${pub.length}">${pub.length}<small>${T.repos}</small></div>
        <div class="bar-stack" role="img" aria-label="${statusOrder.map(s => `${byStatus[s]} ${s}`).join(", ")}">
          ${statusOrder.map(s => `<span class="${barClass[toneOf(s)]}" style="flex:${byStatus[s]}"></span>`).join("")}
        </div>
        <ul class="mini-legend">${statusOrder.map(s => `<li><b>${byStatus[s]}</b>${esc(s.toLowerCase())}</li>`).join("")}</ul>
        <p class="tile-foot">${esc(T.dProjFoot(notPub))}</p>
      </article>

      <article class="card tile tile-c spot reveal" style="--d:140ms">
        <div class="tile-head"><span>${T.dTests}</span><span class="src">${T.fromReadmes}</span></div>
        <div class="tile-value" data-count="${testSum}">${testSum}<small>${T.automated}</small></div>
        <ul class="bars">${tested.map(p => `
          <li><span class="b-name">${esc(p.title)}</span><span class="b-track"><span class="b-fill" style="--w:${Math.max(2, (p.testCount / testMax) * 100).toFixed(1)}%"></span></span><span class="b-val">${p.testCount}</span></li>`).join("")}
        </ul>
        <p class="tile-foot">${T.dTestsFoot}</p>
      </article>

      <article class="card tile tile-d spot reveal">
        <div class="tile-head"><span>${T.dGh}</span><span class="src">${T.checkedOn} ${esc(LANG === "en" ? enDate(gh.dateISO, gh.date) : gh.date)}</span></div>
        <div class="kv">
          <div><strong data-count="${gh.commits}">${gh.commits}</strong><span>${T.commits}</span></div>
          <div><strong data-count="${gh.contributions12m}">${gh.contributions12m}</strong><span>${esc(T.contribs(gh.activeDays12m))}</span></div>
          <div><strong>${esc(LANG === "en" ? enMonth(gh.sinceISO, gh.since) : gh.since)}</strong><span>${T.created}</span></div>
        </div>
        <ul class="bars" aria-label="${T.langsLabel}">${gh.languages.map(l => `
          <li><span class="b-name">${esc(l.name)}</span><span class="b-track"><span class="b-fill" style="--w:${((l.repos / gh.publicRepos) * 100).toFixed(1)}%"></span></span><span class="b-val">${l.repos} ${T.outOf} ${gh.publicRepos}</span></li>`).join("")}
        </ul>
        <p class="tile-foot">${T.ghFoot} <a href="${esc(gh.source)}" target="_blank" rel="noopener">${T.seeProfile}</a></p>
      </article>

      <article class="card tile tile-e spot reveal" style="--d:70ms">
        <div class="tile-head"><span>${T.dStudy}</span><span class="src">${T.onSite}</span></div>
        <div class="kv">
          <div><strong data-count="${certs.length}">${certs.length}</strong><span>${esc(T.certs(certs.filter(c => c.verifyUrl).length))}</span></div>
          <div><strong data-count="${labs.length}">${labs.length}</strong><span>${esc(T.labs(labsDoing))}</span></div>
          <div><strong data-count="${casos.length}">${casos.length}</strong><span>${T.cases}</span></div>
        </div>
        <p class="tile-sub">${T.dStudySub}</p>
      </article>`;
  }

  /* Casos técnicos */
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
        <div class="case-top"><span>${T.caseWord}-${String(i + 1).padStart(2, "0")}</span><span class="badge badge-ok">${T.solved}</span></div>
        <h3>${esc(c.title)}</h3>
        ${caseDiagram(c)}
        <dl>
          <div><dt>${T.cProblem}</dt><dd>${esc(c.problem)}</dd></div>
          <div><dt>${T.cContext}</dt><dd>${esc(c.context)}</dd></div>
          <div><dt>${T.cSolution}</dt><dd>${esc(c.solution)}</dd></div>
          <div class="is-result"><dt>${T.cResult}</dt><dd class="case-result">${esc(c.result)}</dd></div>
        </dl>
        ${tags(c.tech)}
      </article>`).join("");
  }

  /* Laboratórios */
  const labsEl = $("#labs-container");
  if (labsEl && has("LABS_DATA")) {
    labsEl.innerHTML = LABS_DATA.map((l, i) => `
      <article class="lab reveal${/Planejado|Planned/.test(l.status) ? " is-planned" : ""}" id="${esc(l.code.toLowerCase())}" ${delay(i)}>
        <div class="lab-code">${esc(l.code)}<small>${esc(l.date)}</small></div>
        <div>
          <h3>${esc(l.title)}</h3>
          <p>${esc(l.description)}</p>
          ${l.env ? `<p class="lab-env">${esc(l.env)}</p>` : ""}
        </div>
        <div class="lab-meta">
          ${badge(l.status)}
          <a href="${esc(l.page)}">${/Planejado|Planned/.test(l.status) ? T.seePlan : T.seePage}<span class="visually-hidden"> ${T.ofLab} ${esc(l.code)}</span></a>
          ${l.repo ? `<a href="${esc(l.repo)}" target="_blank" rel="noopener">${T.repo}<span class="visually-hidden"> ${T.ofLab} ${esc(l.code)}</span></a>` : ""}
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
      ? `<span class="stack-ico"><img src="${BASE}assets/icons/${esc(it.icon)}.svg" alt="" width="28" height="28" loading="lazy" decoding="async"></span>`
      : it.mono ? `<span class="stack-mono" aria-hidden="true">${esc(it.mono)}</span>`
      : `<span class="stack-ico"><svg aria-hidden="true"><use href="#i-${esc(it.glyph)}"/></svg></span>`;
    stackEl.innerHTML = STACK_DATA.map((g, gi) => `
      <section class="card stack-group reveal" data-group="${esc(g.id)}" aria-labelledby="stk-${esc(g.id)}" ${delay(gi)}>
        <div class="stack-bar" aria-hidden="true"><span class="dots"><i></i><i></i><i></i></span><span class="cmd">$ ls <b>${esc(g.path)}/</b></span><span class="count">${g.items.length} ${T.items}</span></div>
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
          <thead><tr><th scope="col">${T.thTech}</th><th scope="col">${T.thLevel}</th><th scope="col">${T.thWhere}</th></tr></thead>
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
        ${seal(c.issuer) ? `<span class="cert-seal" aria-hidden="true"><img src="${BASE}assets/icons/${seal(c.issuer)}.svg" alt="" width="30" height="30" loading="lazy"></span>` : ""}
        <p class="card-kicker">${esc(c.issuer)}</p>
        <h3>${esc(c.name)}</h3>
        ${c.detail ? `<p class="muted small">${esc(c.detail)}</p>` : ""}
        <p class="cert-foot">${c.verifyUrl
          ? `<a href="${esc(c.verifyUrl)}" target="_blank" rel="noopener">${T.verify} <svg width="14" height="14" aria-hidden="true"><use href="#i-external"/></svg><span class="visually-hidden"> ${esc(c.name)}</span></a>`
          : `<span class="pending">${c.detail ? T.noVerify : T.pending}</span>`}</p>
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
        if (label) label.textContent = T.copied;
      } catch (e) {
        if (label) label.textContent = T.copyFail;
      }
      setTimeout(() => { btn.classList.remove("is-done"); if (label) label.textContent = T.copy; }, 2200);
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
        feedback.textContent = T.formMissing;
        feedback.classList.add("error");
        (!name ? $("#contact-name") : $("#contact-message")).focus();
        return;
      }
      const params = new URLSearchParams({
        subject: subject || T.formSubject(name),
        body: `${message}\n\n— ${name}`
      }).toString().replace(/\+/g, "%20");
      window.location.href = `mailto:${PROFILE_DATA.email}?${params}`;
      feedback.textContent = T.formOpening(PROFILE_DATA.email);
    });
  }
});
