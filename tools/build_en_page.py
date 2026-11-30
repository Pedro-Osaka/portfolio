"""Gera en/index.html e en/resumo.html a partir das páginas em português.

Uso: python tools/build_en_page.py
Troca os textos fixos (tabela PAIRS), aponta caminhos relativos para ../ e
carrega js/data.en.js no lugar de js/data.js. Rode depois de mudar o HTML em
português; o conteúdo dinâmico vem de js/data.en.js (tools/build_en_data.js).
Falha se algum trecho da tabela não for encontrado, para não sair meio traduzido.
"""
from __future__ import annotations
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://pedro-osaka.github.io/portfolio/"

COMMON = [
    ('<html lang="pt-BR">', '<html lang="en" data-base="../">'),
    ("Pular para o conteúdo", "Skip to content"),
    ('<span class="brand-role">suporte · infra · automação</span>', '<span class="brand-role">support · infra · automation</span>'),
    ('aria-label="Alternar tema claro ou escuro"', 'aria-label="Toggle light or dark theme"'),
    ("Aberto a oportunidades · estágio ou emprego", "Open to opportunities · internship or job"),
]

INDEX = [
    ('<meta property="og:locale" content="pt_BR">', '<meta property="og:locale" content="en_US">'),
    ("<title>Pedro Henrique da Silva Pereira | Suporte e Infraestrutura de TI</title>", "<title>Pedro Henrique da Silva Pereira | IT Support and Infrastructure</title>"),
    ('content="Portfólio de Pedro Henrique da Silva Pereira: suporte e infraestrutura de TI (Windows, Active Directory, GPO, redes) e projetos de automação e sistemas em Python e JavaScript."',
     'content="Portfolio of Pedro Henrique da Silva Pereira: IT support and infrastructure (Windows, Active Directory, GPO, networking) and automation and systems projects in Python and JavaScript."'),
    (f'<link rel="canonical" href="{SITE}">', f'<link rel="canonical" href="{SITE}en/">'),
    (f'<meta property="og:url" content="{SITE}">', f'<meta property="og:url" content="{SITE}en/">'),
    ('<meta property="og:title" content="Pedro Henrique da Silva Pereira | Suporte e Infraestrutura de TI">', '<meta property="og:title" content="Pedro Henrique da Silva Pereira | IT Support and Infrastructure">'),
    ('<meta property="og:description" content="Suporte e Infraestrutura de TI | Automação e Sistemas. Experiência, projetos, casos técnicos e certificações.">',
     '<meta property="og:description" content="IT Support and Infrastructure | Automation and Systems. Experience, projects, support cases and certifications.">'),
    ('<meta property="og:image:alt" content="Pedro Henrique da Silva Pereira — Suporte e Infraestrutura de TI | Automação e Sistemas">', '<meta property="og:image:alt" content="Pedro Henrique da Silva Pereira — IT Support and Infrastructure | Automation and Systems">'),
    ('<meta name="twitter:title" content="Pedro Henrique da Silva Pereira | Suporte e Infraestrutura de TI">', '<meta name="twitter:title" content="Pedro Henrique da Silva Pereira | IT Support and Infrastructure">'),
    ('<meta name="twitter:description" content="Suporte e Infraestrutura de TI | Automação e Sistemas.">', '<meta name="twitter:description" content="IT Support and Infrastructure | Automation and Systems.">'),
    ('"jobTitle": "Jovem Aprendiz de TI"', '"jobTitle": "IT Apprentice"'),
    ('"description": "Estudante de Sistemas de Informação com experiência em suporte técnico, Windows Server, Active Directory, GPO e redes, e projetos de automação em Python e JavaScript."',
     '"description": "Information Systems student with experience in technical support, Windows Server, Active Directory, GPO and networking, and automation projects in Python and JavaScript."'),
    ('"url": "https://pedro-osaka.github.io/portfolio/"', '"url": "https://pedro-osaka.github.io/portfolio/en/"'),
    ('"knowsAbout": ["Suporte técnico", "Windows Server", "Active Directory", "Group Policy", "Redes TCP/IP", "Python", "JavaScript", "AWS"]',
     '"knowsAbout": ["Technical support", "Windows Server", "Active Directory", "Group Policy", "TCP/IP networking", "Python", "JavaScript", "AWS"]'),
    ('aria-label="Pedro Henrique, início"', 'aria-label="Pedro Henrique, home"'),
    ('aria-label="Navegação principal"', 'aria-label="Main navigation"'),
    ('<li><a href="#sobre">Sobre</a></li>', '<li><a href="#sobre">About</a></li>'),
    ('<li><a href="#experiencia">Experiência</a></li>', '<li><a href="#experiencia">Experience</a></li>'),
    ('<li><a href="#projetos">Projetos</a></li>', '<li><a href="#projetos">Projects</a></li>'),
    ('<li><a href="#painel">Painel</a></li>', '<li><a href="#painel">Dashboard</a></li>'),
    ('<li><a href="#casos">Casos</a></li>', '<li><a href="#casos">Cases</a></li>'),
    ('<li><a href="#contato">Contato</a></li>', '<li><a href="#contato">Contact</a></li>'),
    ('aria-label="GitHub de Pedro (abre em nova aba)"', 'aria-label="Pedro\'s GitHub (opens in a new tab)"'),
    ('aria-label="Abrir menu"', 'aria-label="Open menu"'),
    ('<p class="hero-headline">Suporte e Infraestrutura de TI <span class="sep" aria-hidden="true">/</span> Automação e Sistemas</p>',
     '<p class="hero-headline">IT Support and Infrastructure <span class="sep" aria-hidden="true">/</span> Automation and Systems</p>'),
    ("""            Atuo na equipe de suporte e infraestrutura de TI de uma empresa de transporte, com Windows,
            Active Directory, GPO e redes. Quando um problema se repete, escrevo uma ferramenta para resolvê-lo:
            projetos em Python e JavaScript, com testes e documentação.""",
     """            I work on the IT support and infrastructure team of a transportation company, with Windows,
            Active Directory, GPO and networking. When a problem keeps coming back, I write a tool to solve it:
            projects in Python and JavaScript, with tests and documentation."""),
    ('aria-label="Especialidades"', 'aria-label="Specialties"'),
    ('<li>Redes</li>', '<li>Networking</li>'),
    ("</svg>Portfólio</a>", "</svg>Portfolio</a>"),
    ('<use href="#i-mail"/></svg>E-mail</a>', '<use href="#i-mail"/></svg>Email</a>'),
    ('</svg>Currículo <span class="btn-hint">PDF</span>', '</svg>Résumé <span class="btn-hint">PDF · PT</span>'),
    ('<p class="hero-alt">Com pressa? <a href="../resumo.html">Veja o resumo em 30 segundos →</a></p>', '<p class="hero-alt">In a hurry? <a href="resumo.html">See the 30-second summary →</a></p>'),
    ('<a class="lang-switch mono" href="../en/" hreflang="en" lang="en" aria-label="Read in English">EN</a>', '<a class="lang-switch mono" href="../" hreflang="pt-BR" lang="pt-BR" aria-label="Ler em português">PT</a>'),
    ('<span class="viewport-hint">arraste · clique para abrir</span>', '<span class="viewport-hint">drag · click to open</span>'),
    ('aria-label="Mapa 3D em três camadas: rede (switch, estações e Wi-Fi de visitantes isolado), serviços Windows (AD DS, DNS, DHCP, GPO e servidor de arquivos) e os projetos publicados. Use a lista Explorar o mapa, logo a seguir, para abrir cada item."',
     'aria-label="3D map in three layers: network (switch, workstations and an isolated guest Wi-Fi), Windows services (AD DS, DNS, DHCP, GPO and file server) and the published projects. Use the Explore the map list that follows to open each item."'),
    ('<text class="ht-l" x="345" y="240">visitantes</text>', '<text class="ht-l" x="345" y="240">guests</text>'),
    ("<span><i class=\"lg lg-line\"></i>em uso</span>", "<span><i class=\"lg lg-line\"></i>in use</span>"),
    ("isolado / planejado</span>", "isolated / planned</span>"),
    ("tráfego ilustrativo</span>", "illustrative traffic</span>"),
    ('<i class="lg lg-led"></i>pronto</span>', '<i class="lg lg-led"></i>ready</span>'),
    ('<i class="lg lg-led lg-led-wip"></i>em andamento</span>', '<i class="lg lg-led lg-led-wip"></i>in progress</span>'),
    ("<dt>Atuação</dt><dd>Jovem Aprendiz · equipe de TI</dd><dd class=\"meta-sub\">Transmargoo · desde abr/2026</dd>",
     "<dt>Role</dt><dd>IT Apprentice · IT team</dd><dd class=\"meta-sub\">Transmargoo · since Apr 2026</dd>"),
    ("<dt>Formação</dt><dd>Sistemas de Informação</dd><dd class=\"meta-sub\">4º período · Faculdade Dom Bosco (AEDB)</dd>",
     "<dt>Education</dt><dd>Information Systems</dd><dd class=\"meta-sub\">4th semester · Faculdade Dom Bosco (AEDB)</dd>"),
    ("<dt>Base</dt><dd>Resende, RJ</dd><dd class=\"meta-sub\">Sul Fluminense ou remoto</dd>",
     "<dt>Location</dt><dd>Resende, RJ, Brazil</dd><dd class=\"meta-sub\">On-site in the region or remote</dd>"),
    ("<dt>Foco</dt><dd>Suporte · Infraestrutura · Redes</dd><dd class=\"meta-sub\">próximo passo: cibersegurança</dd>",
     "<dt>Focus</dt><dd>Support · Infrastructure · Networking</dd><dd class=\"meta-sub\">next step: cybersecurity</dd>"),
    ('alt="Foto de Pedro Henrique da Silva Pereira"', 'alt="Photo of Pedro Henrique da Silva Pereira"'),
    ('<figcaption class="mono">Resende, RJ</figcaption>', '<figcaption class="mono">Resende, RJ · Brazil</figcaption>'),
    ('<p class="eyebrow"><span>01</span>Sobre</p>', '<p class="eyebrow"><span>01</span>About</p>'),
    ('<h2 id="sobre-title">Duas frentes que se complementam</h2>', '<h2 id="sobre-title">Two sides that complement each other</h2>'),
    ("""            Sou estudante de Sistemas de Informação na Faculdade Dom Bosco (AEDB). Comecei no suporte dos
            laboratórios de informática da faculdade e hoje sou Jovem Aprendiz na equipe de TI da Transmargoo,
            onde atendo usuários, mantenho estações e servidores Windows e participo da gestão de Active Directory e GPO.""",
     """            I study Information Systems at Faculdade Dom Bosco (AEDB). I started in support at the college computer
            labs and today I am an IT Apprentice (Jovem Aprendiz) on the IT team at Transmargoo, where I support users,
            maintain Windows workstations and servers and help manage Active Directory and GPO."""),
    ("<h3>Infraestrutura e suporte</h3>", "<h3>Infrastructure and support</h3>"),
    ("<p>Minha trajetória principal: atendimento N1/N2, hardware, Windows e Windows Server, Active Directory, GPO, DHCP/DNS e redes.</p>",
     "<p>My main track: level 1/2 support, hardware, Windows and Windows Server, Active Directory, GPO, DHCP/DNS and networking.</p>"),
    ("<h3>Desenvolvimento e automação</h3>", "<h3>Development and automation</h3>"),
    ("<p>Ferramentas que resolvem problemas que encontro no dia a dia: um utilitário de manutenção Windows, um assistente acadêmico e um sistema de relatórios.</p>",
     "<p>Tools that solve problems I run into day to day: a Windows maintenance utility, an academic assistant and a reporting system.</p>"),
    ("""            Uso assistentes de IA (Claude Code, Codex) no desenvolvimento. As decisões, a validação por testes e a revisão são minhas,
            e cada projeto informa o que foi testado e o que ainda falta.""",
     """            I use AI assistants (Claude Code, Codex) in development. The decisions, test validation and review are mine,
            and every project states what was tested and what is still missing."""),
    ('<p class="eyebrow"><span>02</span>Experiência</p>', '<p class="eyebrow"><span>02</span>Experience</p>'),
    ('<h2 id="exp-title">Experiência e formação</h2>', '<h2 id="exp-title">Experience and education</h2>'),
    ("O que fiz em cada função, com período. Sem cargos inflados: aprendiz e estagiário, com as entregas reais de cada um.",
     "What I did in each role, with dates. No inflated titles: apprentice and intern, with the real work of each."),
    ('<p class="eyebrow"><span>03</span>Projetos</p>', '<p class="eyebrow"><span>03</span>Projects</p>'),
    ('<h2 id="proj-title">Projetos</h2>', '<h2 id="proj-title">Projects</h2>'),
    ("Cada projeto mostra o problema, o que foi construído, como foi testado e as limitações atuais. Os status refletem o estado real do código.",
     "Each project shows the problem, what was built, how it was tested and its current limitations. Statuses reflect the actual state of the code."),
    ('aria-label="Legenda de status"', 'aria-label="Status legend"'),
    ("</span>pronto para uso</li>", "</span>ready to use</li>"),
    ("</span>em desenvolvimento ou documentação</li>", "</span>in development or being documented</li>"),
    ("</span>especificação ou interno</li>", "</span>specification or internal</li>"),
    ('<h3 class="group-title">Outros projetos</h3>', '<h3 class="group-title">Other projects</h3>'),
    ("Todos os repositórios no GitHub <svg", "All repositories on GitHub <svg"),
    ('<p class="eyebrow"><span>04</span>Painel</p>', '<p class="eyebrow"><span>04</span>Dashboard</p>'),
    ('<h2 id="painel-title">Painel</h2>', '<h2 id="painel-title">Dashboard</h2>'),
    ("Indicadores calculados a partir do conteúdo deste site e dos READMEs dos projetos. Os números do GitHub vêm da API toda segunda-feira, com a data da última conferência.",
     "Indicators computed from this site's content and the project READMEs. GitHub numbers come from the API every Monday, with the date of the last check."),
    ('<p class="eyebrow"><span>05</span>Casos técnicos</p>', '<p class="eyebrow"><span>05</span>Support cases</p>'),
    ('<h2 id="casos-title">Casos técnicos</h2>', '<h2 id="casos-title">Support cases</h2>'),
    ("Ocorrências reais de suporte em ambiente corporativo, descritas sem nomes, setores ou dados internos.",
     "Real support incidents in a corporate environment, described without names, departments or internal data."),
    ('<p class="eyebrow"><span>06</span>Laboratórios</p>', '<p class="eyebrow"><span>06</span>Labs</p>'),
    ('<h2 id="labs-title">Laboratórios</h2>', '<h2 id="labs-title">Labs</h2>'),
    ("Ambiente próprio de estudo em máquinas virtuais. Só aparece como concluído o que tiver evidências documentadas.",
     "My own study environment on virtual machines (lab pages are in Portuguese). Only what has documented evidence shows as done."),
    ('<h2 id="stack-title">Tecnologias e onde as usei</h2>', '<h2 id="stack-title">Technologies and where I used them</h2>'),
    ("O nível diz onde cada tecnologia foi usada de fato: no trabalho, nos meus projetos, em curso concluído ou ainda em estudo.",
     "The level says where each technology was actually used: at work, in my projects, in a completed course, or still being studied."),
    ('aria-label="Legenda de níveis"', 'aria-label="Level legend"'),
    ("<summary>Onde usei cada tecnologia, em detalhe</summary>", "<summary>Where I used each technology, in detail</summary>"),
    ('<p class="eyebrow"><span>08</span>Certificações</p>', '<p class="eyebrow"><span>08</span>Certifications</p>'),
    ('<h2 id="cert-title">Certificações</h2>', '<h2 id="cert-title">Certifications</h2>'),
    ("Cursos concluídos. Só tem link quando há verificação pública.", "Completed courses. Linked only when there is public verification."),
    ('<p class="eyebrow"><span>09</span>Contato</p>', '<p class="eyebrow"><span>09</span>Contact</p>'),
    ('<h2 id="contato-title">Vamos conversar?</h2>', '<h2 id="contato-title">Let\'s talk?</h2>'),
    ("Aberto a oportunidades de estágio e emprego em suporte técnico, infraestrutura e redes, na região Sul Fluminense ou remotas.",
     "Open to internships and jobs in technical support, infrastructure and networking, in the Sul Fluminense region (Rio de Janeiro state, Brazil) or remote."),
    ("<strong>E-mail</strong>", "<strong>Email</strong>"),
    ('aria-label="Copiar endereço de e-mail"', 'aria-label="Copy email address"'),
    ('<span class="copy-label">Copiar</span>', '<span class="copy-label">Copy</span>'),
    ('download>Baixar o currículo em PDF</a> · sem telefone, por privacidade.', 'download>Download the résumé (PDF, in Portuguese)</a> · no phone number, for privacy.'),
    ("<h3>Escrever uma mensagem</h3>", "<h3>Write a message</h3>"),
    ("O formulário abre o seu aplicativo de e-mail com a mensagem pronta. Nada é armazenado neste site.", "The form opens your email app with the message ready. Nothing is stored on this site."),
    ('<label for="contact-name">Nome</label>', '<label for="contact-name">Name</label>'),
    ('<label for="contact-subject">Assunto</label>', '<label for="contact-subject">Subject</label>'),
    ('placeholder="Ex.: Vaga de estágio em suporte"', 'placeholder="E.g.: IT support internship"'),
    ('<label for="contact-message">Mensagem</label>', '<label for="contact-message">Message</label>'),
    ('Abrir no e-mail <svg', 'Open in email <svg'),
    ("HTML, CSS e JavaScript · cena 3D em canvas, sem bibliotecas · GitHub Pages", "HTML, CSS and JavaScript · 3D scene on canvas, no libraries · GitHub Pages"),
    ('<a href="../resumo.html">Resumo em 30 s</a> · <a href="#inicio">Voltar ao topo ↑</a>', '<a href="resumo.html">30-second summary</a> · <a href="#inicio">Back to top ↑</a>'),
    ('<script src="../js/data.js"></script>', '<script src="../js/data.en.js"></script>'),
]

RESUMO = [
    ("<title>Resumo em 30 segundos | Pedro Henrique da Silva Pereira</title>", "<title>30-second summary | Pedro Henrique da Silva Pereira</title>"),
    ('content="Resumo rápido de Pedro Henrique da Silva Pereira: Jovem Aprendiz de TI (suporte e infraestrutura Windows, Active Directory, GPO e redes), projetos e contato."',
     'content="Quick summary of Pedro Henrique da Silva Pereira: IT Apprentice (Windows support and infrastructure, Active Directory, GPO and networking), projects and contact."'),
    (f'<link rel="canonical" href="{SITE}resumo.html">', f'<link rel="canonical" href="{SITE}en/resumo.html">'),
    ('<meta property="og:title" content="Pedro Henrique da Silva Pereira — resumo em 30 segundos">', '<meta property="og:title" content="Pedro Henrique da Silva Pereira — 30-second summary">'),
    ('<meta property="og:description" content="Suporte e Infraestrutura de TI | Automação e Sistemas. Experiência, entregas, projetos e contato.">',
     '<meta property="og:description" content="IT Support and Infrastructure | Automation and Systems. Experience, results, projects and contact.">'),
    (f'<meta property="og:url" content="{SITE}resumo.html">', f'<meta property="og:url" content="{SITE}en/resumo.html">'),
    ('<a class="lang-switch mono" href="../en/resumo.html" hreflang="en" lang="en" aria-label="Read in English">EN</a>',
     '<a class="lang-switch mono" href="../resumo.html" hreflang="pt-BR" lang="pt-BR" aria-label="Ler em português">PT</a>'),
    ('<a class="btn" href="../index.html">Portfólio completo</a>', '<a class="btn" href="index.html">Full portfolio</a>'),
    ('<p class="hero-headline">Suporte e Infraestrutura de TI <span class="sep" aria-hidden="true">/</span> Automação e Sistemas</p>',
     '<p class="hero-headline">IT Support and Infrastructure <span class="sep" aria-hidden="true">/</span> Automation and Systems</p>'),
    ('<p class="rs-meta mono">Resende, RJ · Sul Fluminense ou remoto · Sistemas de Informação, 4º período (AEDB)</p>',
     '<p class="rs-meta mono">Resende, RJ, Brazil · on-site in the region or remote · Information Systems, 4th semester (AEDB)</p>'),
    ('download>Currículo <span class="btn-hint">PDF</span></a>', 'download>Résumé <span class="btn-hint">PDF · PT</span></a>'),
    (">E-mail</a>", ">Email</a>"),
    ('<p class="card-kicker">Agora</p>', '<p class="card-kicker">Now</p>'),
    ('<h2 id="rs-now">Jovem Aprendiz · equipe de TI</h2>', '<h2 id="rs-now">IT Apprentice · IT team</h2>'),
    ('<p class="muted">Transmargoo Turismo e Fretamento · <span class="mono">abr/2026 — atual</span></p>', '<p class="muted">Transmargoo Turismo e Fretamento · <span class="mono">Apr 2026 — present</span></p>'),
    ('<p class="card-kicker rs-sub">Antes</p>', '<p class="card-kicker rs-sub">Before</p>'),
    ('<p><strong>Estagiário de Suporte Técnico</strong> · laboratórios da Faculdade Dom Bosco (AEDB) · <span class="mono">fev/2025 — abr/2026</span></p>',
     '<p><strong>Technical Support Intern</strong> · Faculdade Dom Bosco (AEDB) computer labs · <span class="mono">Feb 2025 — Apr 2026</span></p>'),
    ('<p class="card-kicker">3 entregas reais</p>', '<p class="card-kicker">3 real results</p>'),
    ('<h2 id="rs-deliv">O que já resolvi</h2>', '<h2 id="rs-deliv">What I have solved</h2>'),
    ("<li>Restabeleci um servidor Windows Server após queda de energia, apoiando a retomada dos sistemas internos.</li>",
     "<li>Restored a Windows Server machine after a power outage, helping bring internal systems back online.</li>"),
    ("<li>Corrigi um conflito de IP entre roteador e gateway e configurei o Wi-Fi de visitantes isolado da rede interna.</li>",
     "<li>Fixed an IP conflict between router and gateway and set up a guest Wi-Fi isolated from the internal network.</li>"),
    ("<li>Participo da gestão de usuários e permissões no Active Directory e de GPOs de padronização de estações.</li>",
     "<li>Help manage users and permissions in Active Directory and GPOs that standardize workstations.</li>"),
    ('<h2 id="rs-stack">Onde já usei</h2>', '<h2 id="rs-stack">Where I have used it</h2>'),
    ('aria-hidden="true"></span>No trabalho</dt><dd>Windows e Windows Server · Active Directory · GPO · DNS e DHCP · TCP/IP e Wi-Fi · hardware · suporte N1</dd>',
     'aria-hidden="true"></span>At work</dt><dd>Windows and Windows Server · Active Directory · GPO · DNS and DHCP · TCP/IP and Wi-Fi · hardware · level 1 support</dd>'),
    ('aria-hidden="true"></span>Em projetos próprios</dt>', 'aria-hidden="true"></span>In my own projects</dt>'),
    ('aria-hidden="true"></span>Curso concluído</dt><dd>AWS Cloud Foundations · Fundamentos de Redes (Cisco) · Introdução à Cibersegurança (Cisco)</dd>',
     'aria-hidden="true"></span>Completed course</dt><dd>AWS Cloud Foundations · Networking Fundamentals (Cisco) · Introduction to Cybersecurity (Cisco)</dd>'),
    ('aria-hidden="true"></span>Em estudo</dt>', 'aria-hidden="true"></span>Studying</dt>'),
    ('<p class="card-kicker">Projetos</p>', '<p class="card-kicker">Projects</p>'),
    ('<h2 id="rs-proj">Para olhar primeiro</h2>', '<h2 id="rs-proj">Look at these first</h2>'),
    ('href="../index.html#projeto-kaizen-tech"', 'href="index.html#projeto-kaizen-tech"'),
    ('href="../index.html#projeto-fleet-report-demo"', 'href="index.html#projeto-fleet-report-demo"'),
    ('href="../index.html#projeto-lab-active-directory"', 'href="index.html#projeto-lab-active-directory"'),
    ('<span class="badge badge-ok">Funcional</span><br><span class="muted small">Utilitário de manutenção Windows com relatório do atendimento em PDF · 14 testes automatizados</span>',
     '<span class="badge badge-ok">Working</span><br><span class="muted small">Windows maintenance utility with a PDF service report · 14 automated tests</span>'),
    ('<span class="badge badge-ok">Funcional</span><br><span class="muted small">Importação conferida de planilhas e relatórios em XLSX e PDF · 20 testes pytest · dados fictícios</span>',
     '<span class="badge badge-ok">Working</span><br><span class="muted small">Checked spreadsheet import and XLSX and PDF reports · 20 pytest tests · fictitious data</span>'),
    ("<strong>Laboratório Active Directory</strong>", "<strong>Active Directory Lab</strong>"),
    ('<span class="badge badge-wip">Em documentação</span><br><span class="muted small">Domínio Windows Server 2019 em VirtualBox, com scripts PowerShell somente leitura para evidências</span>',
     '<span class="badge badge-wip">Being documented</span><br><span class="muted small">Windows Server 2019 domain on VirtualBox, with read-only PowerShell scripts for evidence</span>'),
    ('<p class="rs-foot small muted">Tudo aqui tem detalhe e evidência no <a href="../index.html">portfólio completo</a>. Uso assistentes de IA no desenvolvimento; as decisões, os testes e a revisão são meus.</p>',
     '<p class="rs-foot small muted">Everything here has details and evidence in the <a href="index.html">full portfolio</a>. I use AI assistants in development; the decisions, tests and review are mine.</p>'),
    ('<a href="../index.html">Portfólio completo</a>', '<a href="index.html">Full portfolio</a>'),
    ('<a href="../index.html" class="brand">', '<a href="index.html" class="brand">'),
]

def relink(html: str) -> str:
    # caminhos relativos → ../ (exceto âncoras, URLs absolutas, mailto e data:)
    return re.sub(r'(href|src)="(?!https?:|#|mailto:|data:|\.\./)([^"]+)"', r'\1="../\2"', html)

def build(src: str, dst: str, pairs: list[tuple[str, str]], lang_link: str) -> None:
    html = (ROOT / src).read_text(encoding="utf-8")
    html = relink(html)
    for a, b in COMMON + pairs:
        if a not in html:
            sys.exit(f"[{src}] trecho não encontrado: {a[:90]}")
        html = html.replace(a, b)
    html = html.replace("</head>", f"{lang_link}\n</head>", 1)
    (ROOT / dst).write_text(html, encoding="utf-8")
    print(f"{dst} gerado")

if __name__ == "__main__":
    (ROOT / "en").mkdir(exist_ok=True)
    build("index.html", "en/index.html", INDEX, "")
    build("resumo.html", "en/resumo.html", RESUMO, "")
