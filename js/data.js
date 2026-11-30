/* ==========================================================================
   DATA.JS — conteúdo do portfólio
   -----------------------------------------------------------------------
   Fonte única do conteúdo renderizado por script.js.
   Regra editorial: só entra aqui o que tem comprovação (código, teste,
   certificado, currículo ou confirmação do próprio Pedro). O que ainda não
   tem evidência aparece com status honesto (WIP, Em documentação, Planejado).
   ========================================================================== */

/* 1. PERFIL ---------------------------------------------------------------- */
const PROFILE_DATA = {
  name: "Pedro Henrique da Silva Pereira",
  shortName: "Pedro Henrique",
  headline: "Suporte e Infraestrutura de TI | Automação e Sistemas",
  email: "contatopedromarketinglab@gmail.com",
  linkedin: "https://www.linkedin.com/in/pedrosilva-sistemas/",
  github: "https://github.com/Pedro-Osaka",
  site: "https://pedro-osaka.github.io/portfolio/",
  resume: "assets/curriculo-pedro-henrique.pdf"
};

/* 2. TECNOLOGIAS -------------------------------------------------------------
   Cada item diz onde foi usado de fato. Níveis qualitativos, sem percentuais. */
const TECH_STATUS_LEVELS = {
  corporativo: { label: "Uso em ambiente corporativo", className: "badge-ok" },
  projeto:     { label: "Uso em projetos próprios",    className: "badge-accent" },
  fundamentos: { label: "Fundamentos (curso concluído)", className: "badge-neutral" },
  estudo:      { label: "Em estudo",                   className: "badge-wip" }
};

const TECH_GROUPS = [
  {
    title: "Infraestrutura e suporte",
    items: [
      { name: "Suporte técnico e hardware", statusKey: "corporativo",
        whereUsed: "Atendimento a usuários, manutenção de computadores, impressoras e periféricos (Transmargoo e laboratórios da AEDB)." },
      { name: "Windows e Windows Server", statusKey: "corporativo",
        whereUsed: "Retomada de um servidor após queda de energia (Transmargoo); laboratório próprio com Windows Server 2019 em VirtualBox." },
      { name: "Active Directory e GPO", statusKey: "corporativo",
        whereUsed: "Participação na gestão de usuários, acessos e permissões; GPOs para padronização de estações e mapeamento de unidades." },
      { name: "Redes: TCP/IP, DHCP, DNS, Wi-Fi", statusKey: "corporativo",
        whereUsed: "Correção de conflito de endereçamento IP, rede Wi-Fi de visitantes isolada da rede interna, cabeamento e crimpagem." },
      { name: "PowerShell", statusKey: "estudo",
        whereUsed: "Scripts de apoio (inventário de estação) e comandos chamados pelo Kaizen Tech. Repositório de scripts em preparação." }
    ]
  },
  {
    title: "Desenvolvimento e automação",
    items: [
      { name: "Python", statusKey: "projeto",
        whereUsed: "Campus AI (PySide6, Playwright), Kaizen Tech (Tkinter, winreg) e backend do TM Telemetria." },
      { name: "FastAPI e SQLite", statusKey: "projeto",
        whereUsed: "API local do TM Telemetria; persistência local do Campus AI." },
      { name: "JavaScript, TypeScript e React", statusKey: "projeto",
        whereUsed: "Inclusão 360°, extensão de navegador do Campus AI e interface do TM Telemetria." },
      { name: "Testes automatizados", statusKey: "projeto",
        whereUsed: "unittest (Campus AI) e pytest (TM Telemetria), executados localmente antes de cada entrega." }
    ]
  },
  {
    title: "Nuvem e segurança",
    items: [
      { name: "AWS", statusKey: "fundamentos",
        whereUsed: "AWS Academy Cloud Foundations (20 h); arquitetura planejada em serviços AWS no projeto BarberFlow." },
      { name: "Cibersegurança", statusKey: "fundamentos",
        whereUsed: "Cisco Networking Academy — Introduction to Cybersecurity." },
      { name: "Microsoft Azure", statusKey: "estudo",
        whereUsed: "Estudo dos fundamentos, sem projeto publicado ainda." }
    ]
  }
];

/* 3. EXPERIÊNCIA ------------------------------------------------------------- */
const EXPERIENCE_DATA = [
  {
    company: "Transmargoo Turismo e Fretamento",
    role: "Jovem Aprendiz — equipe de TI",
    period: "abr/2026 — atual",
    current: true,
    summary: "Suporte e infraestrutura em ambiente corporativo, com equipe interna e prestadores terceirizados.",
    activities: [
      "Atendimento a usuários e manutenção de computadores Windows, impressoras, softwares e conectividade; diagnóstico e solução de incidentes de hardware e rede.",
      "Participação na gestão de usuários, acessos e permissões no Active Directory; configuração de GPOs para padronização de estações, restrições e mapeamento de unidades de rede.",
      "Restabelecimento do funcionamento de um servidor Windows Server após queda de energia, apoiando a retomada dos sistemas internos.",
      "Correção de conflito de endereçamento IP entre roteador e gateway; configuração de Wi-Fi para visitantes com isolamento da rede interna.",
      "Diagnóstico de placa-mãe com defeito e reaproveitamento de componentes.",
      "Colaboração com a área de telemetria, registros operacionais e evolução do site corporativo junto à equipe de desenvolvimento terceirizada."
    ]
  },
  {
    company: "Faculdade Dom Bosco (AEDB) — laboratórios de informática",
    role: "Estagiário de Suporte Técnico",
    period: "fev/2025 — abr/2026",
    current: false,
    summary: "Suporte técnico aos laboratórios e setores da instituição.",
    activities: [
      "Atendimento N1 presencial a alunos, professores e colaboradores.",
      "Manutenção preventiva e corretiva de computadores: formatação, instalação de Windows, drivers, softwares, impressoras e periféricos.",
      "Instalação, organização e crimpagem de cabos de rede.",
      "Preparação de estações de trabalho para novos usuários e para as atividades acadêmicas.",
      "Planilhas de controle de ativos e inventário.",
      "Participação na implantação de um laboratório de informática: instalação, organização e configuração dos equipamentos."
    ]
  }
];

/* 4. PROJETOS ----------------------------------------------------------------
   status: "Funcional" | "WIP" | "Concluído" | "Publicado" | "Em documentação" | "Interno" | "Especificação"
   code: sigla exibida no cartão · metric: número verificável do README do projeto
   shot: captura real publicada no repositório do projeto (nunca simulada)
   testCount: testes/verificações automatizadas declarados no README (soma no Painel)
   repo: URL do repositório público ou null enquanto não for publicado.
   featured: aparece no grupo "Em destaque", com a capa (cover) do repositório. */
const PROJECTS_DATA = [
  {
    id: "kaizen-tech",
    testCount: 14,
    code: "KZN",
    metric: { value: "14", label: "testes automatizados" },
    shot: { src: "assets/images/shots/kaizen-tech.webp", w: 760, h: 980, alt: "Janela do Kaizen Tech com o campo Cliente, o painel de informações do sistema, os botões de manutenção e o log", caption: "Captura real · sem privilégios de administrador e sem executar ações (13/11/2026)" },
    featured: true,
    cover: "assets/images/covers/kaizen-tech.png",
    title: "Kaizen Tech",
    kind: "Suporte · Automação Windows",
    status: "Funcional",
    summary: "Ferramenta de manutenção rápida para técnicos: diagnóstico da máquina, ações de limpeza e ajuste com confirmação, e relatório do atendimento em PDF.",
    problem: "Atendimentos de manutenção repetem as mesmas verificações manuais e raramente deixam um registro para o cliente.",
    built: [
      "Painel de informações do sistema (SO, CPU, RAM, disco).",
      "Ponto de restauração antes das alterações e confirmação nas ações destrutivas.",
      "Limpeza de temporários, cache de navegadores e lixeira; verificação de disco somente leitura.",
      "Verificação de atualizações pendentes, programas de inicialização e plano de energia.",
      "Backup rápido de Desktop, Documentos e Imagens; relatório do atendimento em PDF."
    ],
    tests: "14 testes automatizados das funções auxiliares e da limpeza segura (inclusive contra junções que apontam para fora da pasta); ações de manutenção validadas manualmente em máquina própria.",
    limits: "Exige privilégio de administrador e altera configurações do Windows (registro, plano de energia). Use apenas em máquinas sob sua responsabilidade.",
    tech: ["Python", "Tkinter", "winreg", "PowerShell", "PyInstaller"],
    repo: "https://github.com/Pedro-Osaka/kaizen-tech"
  },
  {
    id: "lab-active-directory",
    code: "LAB",
    metric: { value: "10", label: "etapas no checklist · evidências em coleta" },
    featured: true,
    cover: "assets/images/covers/lab-active-directory.png",
    title: "Laboratório Active Directory",
    kind: "Infraestrutura · Windows Server",
    status: "Em documentação",
    summary: "Domínio Active Directory em VirtualBox: controlador Windows Server 2019 e estação Windows 10 em rede interna isolada, com scripts PowerShell somente leitura para coletar evidências.",
    problem: "Praticar, num ambiente isolado, as tarefas de infraestrutura Microsoft do suporte e registrar cada etapa com evidência verificável, em vez de só descrevê-la.",
    built: [
      "SERVER-DC (Windows Server 2019) e CLIENTE02 (Windows 10 22H2) na rede interna \"labrede\"; CLIENTE01 criado, ainda sem sistema instalado.",
      "Topologia e especificações extraídas da configuração real das VMs (VBoxManage).",
      "Scripts PowerShell somente leitura para coletar evidências no controlador e no cliente.",
      "Checklist de 10 etapas: AD DS, DNS, DHCP, OUs, grupos, ingresso no domínio, GPO, File Server e dcdiag."
    ],
    tests: "Scripts sem erros no parser do Windows PowerShell 5.1; o de cliente foi executado fora de domínio e registrou as falhas esperadas. O script do controlador ainda não rodou num DC.",
    limits: "Nenhuma etapa do checklist está comprovada ainda: as evidências e as capturas de tela serão coletadas nas VMs.",
    tech: ["Windows Server 2019", "Active Directory", "DNS", "PowerShell", "VirtualBox"],
    repo: "https://github.com/Pedro-Osaka/lab-active-directory",
    note: "Roteiro completo em LAB-001, na seção Laboratórios."
  },
  {
    id: "fleet-report-demo",
    testCount: 20,
    code: "FLT",
    metric: { value: "20", label: "testes pytest" },
    shot: { src: "assets/images/shots/fleet-report-demo.webp", w: 1100, h: 900, alt: "Relatório diário do Fleet Report Demo com indicadores, ranking por veículo e ocorrências por hora", caption: "Captura real do relatório diário · dados fictícios" },
    featured: true,
    cover: "assets/images/covers/fleet-report-demo.png",
    title: "Fleet Report Demo",
    kind: "Sistemas · Dados e relatórios",
    status: "Funcional",
    summary: "Demonstração independente, com dados 100% fictícios: importa planilhas de telemetria de frota, confere cada linha e gera relatórios diários em tela, XLSX e PDF.",
    problem: "Relatórios montados à mão deixam passar linhas com erro, contam o mesmo arquivo duas vezes e mostram \"zero\" num dia sem dados.",
    built: [
      "Importação de CSV/XLSX com rejeição motivada de cada linha inválida.",
      "Idempotência por SHA-256 do arquivo e por evento; reversão auditável de lotes.",
      "Regras configuráveis em JSON, com versão exibida nos relatórios.",
      "Relatório diário (resumo, por tipo, por hora, ranking por veículo) em JSON, XLSX e PDF.",
      "API FastAPI e interface web sem etapa de build."
    ],
    tests: "20 testes pytest, incluindo a API de ponta a ponta e proteções contra CSRF, DNS rebinding e injeção de fórmula no XLSX; interface testada no navegador.",
    limits: "Demo local sem autenticação; três tipos de evento fixos; sem fuso horário.",
    tech: ["Python", "FastAPI", "SQLite", "openpyxl", "fpdf2", "pytest"],
    repo: "https://github.com/Pedro-Osaka/fleet-report-demo",
    note: "Escrita do zero, sem código, regras ou dados de empresa."
  },
  {
    id: "inclusao-360",
    testCount: 27,
    code: "I360",
    metric: { value: "27/27", label: "verificações de interface" },
    shot: { src: "assets/images/shots/inclusao-360.webp", w: 1280, h: 800, alt: "Página inicial do Inclusão 360° com o título e um painel para ajustar o texto", caption: "Captura real da página inicial publicada" },
    featured: true,
    cover: "assets/images/covers/inclusao-360.png",
    title: "Inclusão 360°",
    kind: "Acadêmico · Acessibilidade web",
    status: "Concluído",
    summary: "Site demonstrativo de acessibilidade digital: o visitante experimenta recursos e corrige um portal com problemas de acessibilidade.",
    problem: "Explicar acessibilidade digital de forma prática para quem nunca usou tecnologias assistivas.",
    built: [
      "Ajustes de tamanho de texto, contraste, leitura simples e redução de distrações.",
      "Leitura em voz alta (Web Speech API) e integração com o VLibras.",
      "Desafio interativo de correção de um portal fictício e apresentação guiada em quatro etapas."
    ],
    tests: "27 verificações de interface em Chromium, incluindo ausência de rolagem horizontal de 320 a 1440 px.",
    limits: "Não é uma auditoria WCAG; faltam testes com leitores de tela e com pessoas com deficiência.",
    tech: ["HTML", "CSS", "JavaScript", "Web Speech API", "VLibras"],
    repo: "https://github.com/Pedro-Osaka/inclusao-360",
    demo: "https://pedro-osaka.github.io/inclusao-360/",
    note: "Projeto individual."
  },
  {
    id: "campus-ai",
    testCount: 663,
    code: "CAI",
    metric: { value: "566 + 97", label: "testes (Python + extensão)" },
    shot: { src: "assets/images/shots/campus-ai.webp", w: 1280, h: 809, alt: "Tela Visão geral do Campus AI com indicadores, próximos prazos e estado das integrações, em modo demonstração", caption: "Captura real em modo Demonstração · dados fictícios gerados pelo app" },
    featured: true,
    cover: "assets/images/covers/campus-ai.png",
    title: "Campus AI",
    kind: "Desenvolvimento · Automação",
    status: "WIP",
    summary: "Assistente acadêmico para Windows que organiza materiais, atividades e prazos do Moodle em notas locais do Obsidian.",
    problem: "Acompanhar várias disciplinas no AVA exige abrir cada página para descobrir o que mudou e o que vence.",
    built: [
      "Interface desktop em PySide6 com modo de demonstração (dados fictícios).",
      "Leitura de uma disciplina autorizada por navegador dedicado (Playwright), com login manual do aluno e sem envios.",
      "Extensão de navegador \"Companion\" em JavaScript, comunicando com o app local.",
      "Integração Gmail somente leitura (OAuth, escopo gmail.readonly) e histórico local em SQLite.",
      "Escrita de notas Markdown no Obsidian preservando edições manuais."
    ],
    tests: "566 testes Python (unittest) e 97 testes da extensão (node:test) passando; a suíte roda isolada dos dados reais e falha se algum dado real mudar.",
    limits: "Ainda não validado de ponta a ponta com contas reais; leitura limitada a uma disciplina piloto. Não é um aplicativo oficial da instituição.",
    tech: ["Python", "PySide6", "Playwright", "SQLite", "Gmail API", "JavaScript"],
    repo: "https://github.com/Pedro-Osaka/campus-ai"
  },
  {
    id: "portfolio",
    featured: true,
    cover: "assets/images/covers/portfolio.png",
    code: "PRT",
    title: "Portfólio",
    kind: "Web · Este site",
    status: "Publicado",
    metric: { value: "4", label: "larguras verificadas por publicação" },
    summary: "Este site: experiência, projetos, casos técnicos e laboratórios, com o status declarado em cada item e todo o conteúdo vindo de um único arquivo de dados.",
    problem: "Portfólios de TI costumam misturar o que foi feito com o que foi só estudado, com barras de nível e contadores sem comprovação.",
    built: [
      "HTML, CSS e JavaScript sem frameworks nem etapa de build, publicado no GitHub Pages.",
      "Cena 3D da topologia no topo, desenhada em canvas sem bibliotecas, com versão estática para movimento reduzido.",
      "Temas claro e escuro, navegação por teclado e metadados de SEO (Open Graph, Schema.org, sitemap)."
    ],
    tests: "Verificações com Playwright (Chromium) a cada publicação: 375, 768, 1024 e 1440 px, temas claro e escuro, console sem erros, sem rolagem horizontal e links respondendo.",
    limits: "Sem suíte automatizada no repositório; o conteúdo depende de JavaScript para ser renderizado.",
    tech: ["HTML", "CSS", "JavaScript", "Canvas 2D", "GitHub Pages"],
    repo: "https://github.com/Pedro-Osaka/portfolio",
    demo: "https://pedro-osaka.github.io/portfolio/"
  },
  {
    id: "tm-telemetria",
    title: "TM Telemetria",
    kind: "Sistema interno · Relatórios",
    status: "Interno",
    summary: "Sistema local de análise operacional da frota: importação de planilhas, conferência de dados e relatórios em PDF e XLSX.",
    problem: "Relatórios operacionais montados à mão a partir de planilhas exportadas, sem conferência sistemática dos dados.",
    built: [
      "Importação de planilhas CSV/XLSX com conferência e reversão de importações.",
      "Análise de ocorrências e de consumo/ociosidade da frota.",
      "Geração de relatórios em PDF e XLSX, com histórico."
    ],
    tests: "Suíte automatizada no backend (pytest) executada a cada alteração.",
    limits: "Projeto da empresa: código, regras e dados não são públicos. A demonstração independente Fleet Report Demo mostra o mesmo tipo de solução com dados fictícios.",
    tech: ["Python", "FastAPI", "React", "TypeScript", "SQLite"],
    repo: null
  },
  {
    id: "barberflow",
    title: "BarberFlow",
    kind: "Acadêmico · Projeto Integrador em grupo",
    status: "Especificação",
    summary: "Especificação de uma aplicação web de agendamento para barbearias de pequeno porte, com arquitetura planejada em serviços AWS.",
    problem: "Pequenas barbearias organizam a agenda por mensagens e anotações, sem um sistema próprio.",
    built: [
      "Doze requisitos funcionais, oito não funcionais e regras de negócio.",
      "Diagramas de casos de uso e de classes (Astah).",
      "Arquitetura planejada em serviços AWS, com módulo de avaliações em Firebase."
    ],
    tests: "Não se aplica: entrega de especificação. A agenda própria ainda não foi implementada.",
    limits: "Autoria coletiva de sete integrantes; a contribuição individual não está separada neste resumo.",
    tech: ["UML", "Astah", "AWS (planejado)", "Firebase"],
    repo: null,
    note: "Projeto em grupo. Integrantes: Camille Vitoria Lopes Ramos, Gabriel do Valle Cavararo Gouveia, Hiago Andreza André, Igor Rodrigues do Nascimento, Pedro Gomes Barbosa, Pedro Henrique da Silva Pereira e Rafael Ferreira Vedelago. Documento e diagramas não publicados até a autorização do grupo."
  }
];

/* 5. CASOS TÉCNICOS ------------------------------------------------------------
   Ocorrências reais de suporte, descritas sem nomes, setores identificáveis,
   endereços ou detalhes internos do ambiente.                                    */
const CASOS_TECNICOS_DATA = [
  {
    title: "Logon lento causado por GPOs sobrepostas",
    problem: "Usuários de uma OU levavam cerca de 3 minutos para chegar à área de trabalho após o logon.",
    context: "A OU acumulava GPOs criadas por responsáveis diferentes ao longo do tempo, sem revisão de sobreposição nem dos scripts de logon.",
    solution: "Mapeamento das políticas aplicadas com gpresult /h; identificadas duas GPOs com mapeamentos de rede duplicados e um script de logon obsoleto, consolidados em uma única política.",
    result: "Logon passou a levar menos de 30 segundos, sem mudança no comportamento esperado para o usuário.",
    tech: ["GPO", "Active Directory", "gpresult"]
  },
  {
    title: "Conflito de IP após a entrada de novos equipamentos",
    problem: "Estações passaram a ter falhas de rede intermitentes depois que novos equipamentos foram ligados.",
    context: "O escopo DHCP não previa o crescimento do parque e se sobrepunha a endereços fixados manualmente.",
    solution: "Auditoria do escopo, remoção das sobreposições com reservas estáticas, ampliação da faixa disponível e padronização das reservas por endereço MAC.",
    result: "Os conflitos relatados deixaram de ocorrer e a faixa passou a ter margem para crescimento.",
    tech: ["DHCP", "DNS", "Redes"]
  },
  {
    title: "Acesso indevido a uma pasta compartilhada restrita",
    problem: "Um usuário de outro setor conseguia abrir arquivos de uma pasta compartilhada restrita.",
    context: "As permissões de compartilhamento estavam mais abertas que as NTFS, e um grupo de segurança havia sido adicionado à pasta por engano.",
    solution: "Revisão das permissões de compartilhamento e NTFS, remoção do grupo incorreto e padronização da concessão de acesso por grupos de segurança específicos.",
    result: "Acesso restrito ao grupo correto, com o procedimento documentado para evitar recorrência.",
    tech: ["NTFS", "Active Directory", "File Server"]
  }
];

/* 6. LABORATÓRIOS -------------------------------------------------------------- */
const LABS_DATA = [
  {
    code: "LAB-001",
    title: "Domínio Active Directory em VirtualBox",
    description: "Controlador de domínio e estação Windows 10 em rede interna isolada. Evidências sendo coletadas com scripts PowerShell somente leitura.",
    env: "SERVER-DC (Windows Server 2019) · CLIENTE02 (Windows 10) · rede interna \"labrede\" · scripts de coleta no GitHub",
    status: "Em documentação",
    date: "mai/2026",
    page: "labs/lab-001.html",
    repo: "https://github.com/Pedro-Osaka/lab-active-directory"
  },
  {
    code: "LAB-002",
    title: "File Server e permissões NTFS",
    description: "Roteiro de compartilhamentos por departamento com permissões por grupo de segurança.",
    status: "Planejado",
    date: "—",
    page: "labs/lab-002.html"
  },
  {
    code: "LAB-003",
    title: "GPO e mapeamento automático de unidades",
    description: "Roteiro de GPOs de mapeamento de unidades e políticas de segurança por OU.",
    status: "Planejado",
    date: "—",
    page: "labs/lab-003.html"
  },
  {
    code: "LAB-004",
    title: "Criação de usuários via PowerShell",
    description: "Roteiro de script que cria contas no AD a partir de um CSV, com log de execução.",
    status: "Planejado",
    date: "—",
    page: "labs/lab-004.html"
  }
];

/* 7. CERTIFICAÇÕES --------------------------------------------------------------
   verifyUrl: link público de verificação, quando existir.                        */
const CERTIFICATIONS_DATA = [
  {
    name: "AWS Academy Graduate — Cloud Foundations",
    issuer: "AWS Academy",
    detail: "Training Badge · 20 h · nov/2026",
    verifyUrl: "https://www.credly.com/go/B36iQJ1m"
  },
  {
    name: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    detail: "abr/2026",
    verifyUrl: null
  },
  {
    name: "Fundamentos de Redes",
    issuer: "Cisco Networking Academy",
    detail: "",
    verifyUrl: null
  }
];

/* 8. TECH STACK (painel de ícones) ----------------------------------------------
   Mesmo critério de DATA["stack"] em Pedro-Osaka/brand/components.py.
   icon: arquivo em assets/icons (logotipo oficial) · mono: sigla quando não há
   logotipo oficial (nunca um logotipo inventado) · glyph: ícone de linha.        */
const STACK_LEVELS = {
  prof:   { label: "Uso profissional",     short: "profissional" },
  proj:   { label: "Projetos próprios",    short: "projetos" },
  fund:   { label: "Fundamentos · curso",  short: "fundamentos" },
  estudo: { label: "Em estudo",            short: "em estudo" }
};

const STACK_DATA = [
  { id: "infra", title: "Suporte e infraestrutura Windows", path: "infra/windows", items: [
    { name: "Windows",          icon: "windows11",  level: "prof" },
    { name: "Windows Server",   icon: "windows8",   level: "prof" },
    { name: "Active Directory", mono: "AD",         level: "prof" },
    { name: "Group Policy",     mono: "GPO",        level: "prof" },
    { name: "Hardware",         glyph: "cpu",       level: "prof" },
    { name: "Suporte N1",       glyph: "headset",   level: "prof" }
  ]},
  { id: "redes", title: "Redes", path: "infra/redes", items: [
    { name: "TCP/IP",     mono: "IP",   level: "prof" },
    { name: "DNS",        mono: "DNS",  level: "prof" },
    { name: "DHCP",       mono: "DHCP", level: "prof" },
    { name: "Wi-Fi",      glyph: "wifi", level: "prof" },
    { name: "Cabeamento", mono: "RJ45", level: "prof" },
    { name: "Cisco",      icon: "cisco", level: "fund", note: "Fundamentos de Redes (curso)" }
  ]},
  { id: "dev", title: "Automação e sistemas", path: "dev/automacao", items: [
    { name: "Python",     icon: "python",     level: "proj" },
    { name: "PowerShell", icon: "powershell", level: "estudo" },
    { name: "FastAPI",    icon: "fastapi",    level: "proj" },
    { name: "SQLite",     icon: "sqlite",     level: "proj" },
    { name: "JavaScript", icon: "javascript", level: "proj" },
    { name: "TypeScript", icon: "typescript", level: "proj" },
    { name: "HTML",       icon: "html5",      level: "proj" },
    { name: "CSS",        icon: "css3",       level: "proj" },
    { name: "PySide6",    icon: "qt",         level: "proj" },
    { name: "Playwright", icon: "playwright", level: "proj" },
    { name: "pytest",     icon: "pytest",     level: "proj" }
  ]},
  { id: "cloud", title: "Cloud e segurança", path: "cloud/sec", items: [
    { name: "AWS",       icon: "aws",      level: "fund" },
    { name: "Segurança", glyph: "shield",  level: "fund" },
    { name: "Azure",     icon: "azure",    level: "estudo" }
  ]},
  { id: "tools", title: "Ferramentas", path: "tools", items: [
    { name: "Git",        icon: "git",        level: "proj" },
    { name: "GitHub",     icon: "github",     level: "proj" },
    { name: "VirtualBox", icon: "virtualbox", level: "proj" }
  ]}
];

/* 9. PAINEL ----------------------------------------------------------------------
   Retrato estático da API do GitHub, copiado do bloco <!-- stats --> do perfil
   (gerado por brand/stats.py). Atualize os números e a data juntos.
   Os demais indicadores do painel são calculados a partir deste arquivo.        */
const GITHUB_SNAPSHOT = {
  date: "23 nov 2026",
  source: "https://github.com/Pedro-Osaka",
  publicRepos: 6,
  commits: 58,
  contributions12m: 17,
  activeDays12m: 4,
  since: "dez/2024",
  languages: [
    { name: "CSS", repos: 4 },
    { name: "HTML", repos: 4 },
    { name: "JavaScript", repos: 4 },
    { name: "Python", repos: 3 },
    { name: "PowerShell", repos: 2 }
  ]
};

/* Início em TI, para o painel calcular o tempo de experiência. */
const CAREER_START = { year: 2025, month: 2, label: "fev/2025" };

/* 10. FORMAÇÃO ------------------------------------------------------------------ */
const EDUCATION_DATA = [
  {
    title: "Bacharelado em Sistemas de Informação",
    org: "Faculdade Dom Bosco (AEDB) · Resende, RJ",
    period: "4º período · em andamento"
  }
];
