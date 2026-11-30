<img src="docs/assets/cover.png" alt="Portfólio — Pedro Henrique da Silva Pereira" width="100%">

# Portfólio — Pedro Henrique da Silva Pereira

> **Status: publicado** em https://pedro-osaka.github.io/portfolio/

Portfólio estático de **Suporte e Infraestrutura de TI | Automação e Sistemas**, com experiência profissional, projetos, casos técnicos, laboratórios e certificações.

**[Abrir o site](https://pedro-osaka.github.io/portfolio/)** · **[Perfil no GitHub](https://github.com/Pedro-Osaka)**

## Problema

Um portfólio de TI costuma misturar o que foi feito com o que foi só estudado, com barras de "nível" e contadores sem comprovação. Este site segue uma regra editorial simples: só entra o que tem evidência, e o que está incompleto aparece com status honesto (WIP, Em documentação, Planejado).

## Funcionalidades

- Mapa 3D navegável no topo: três camadas (rede, serviços Windows e projetos) desenhadas em canvas com projeção própria, sem bibliotecas. Arrastar gira a cena com inércia; clicar num elemento abre o projeto, o caso técnico ou a experiência relacionada (também pelo teclado). A cena se enquadra sozinha, pausa fora da tela e vira um quadro estático com `prefers-reduced-motion`; sem JavaScript, aparece a topologia em SVG.
- Seções de experiência, projetos (em destaque e outros), painel de indicadores, casos técnicos reais, laboratórios, Tech Stack com logotipos oficiais e certificações, todas geradas a partir de um único arquivo de dados.
- Projetos com capa de arquitetura e, quando o repositório publica uma, a captura real da interface (alternável no cartão), número verificável de testes e status declarado.
- Painel calculado a partir de `data.js` (tempo em TI, status dos projetos, soma dos testes declarados) e um retrato datado da API do GitHub, sem contadores ao vivo.
- Casos técnicos com esquema "antes e depois" em SVG, só com o que o texto do caso descreve.
- `resumo.html`: versão de 30 segundos para quem chega com pressa (experiência, 3 entregas, stack por nível, projetos e contato).
- Versão em inglês em `en/`, com troca PT/EN no topo e `hreflang` para buscadores.
- Números do GitHub no Painel atualizados toda segunda por uma GitHub Action ([`github-stats.yml`](.github/workflows/github-stats.yml) + [`tools/github_stats.py`](tools/github_stats.py)), que grava `js/github-stats.js` e pede a publicação no Pages.
- Microinterações discretas: entrada ao rolar, inclinação 3D e luz que segue o cursor nos cartões (só em mouse), barra de progresso e navegação que destaca a seção atual.
- Cada projeto mostra problema, o que existe, testes e limitações, com link para o repositório e, quando há, para a demo.
- Temas claro e escuro: segue o sistema e guarda a escolha do visitante.
- Formulário de contato que abre o e-mail do visitante (`mailto`), sem enviar dados a servidores.
- Currículo em PDF (sem telefone) e imagem de compartilhamento para LinkedIn e WhatsApp.
- Metadados de SEO: canonical, Open Graph, Schema.org (`Person`), sitemap e robots.

## Tecnologias

HTML, CSS e JavaScript sem frameworks nem etapa de build · Canvas 2D (cena 3D) · fontes Inter e JetBrains Mono (Google Fonts) · ícones SVG inline e logotipos oficiais em `assets/icons` (Devicon e Simple Icons, ver `LICENSES.md`) · GitHub Pages.

A identidade visual (cores, tipografia e as capas dos projetos) é a mesma do perfil no GitHub e está documentada em [`Pedro-Osaka/brand`](https://github.com/Pedro-Osaka/Pedro-Osaka/tree/main/brand).

## Demonstração

<img src="docs/assets/screenshot-inicio.png" alt="Página inicial do portfólio no tema escuro, com nome, cargo, botões de contato e a cena 3D da infraestrutura em três camadas" width="100%">

<img src="docs/assets/screenshot-projetos.png" alt="Seção de projetos em destaque, com os cartões de Kaizen Tech e Laboratório Active Directory" width="100%">

## Estrutura

```
index.html            página principal (marcação das seções)
js/data.js            todo o conteúdo: experiência, projetos, casos, labs, tecnologias, certificações
js/script.js          renderização a partir de data.js, painel, tema, menu, microinterações e formulário (mailto)
js/scene3d.js         mapa 3D do topo (canvas, sem dependências)
js/diagrams.js        esquemas antes/depois dos casos técnicos
js/github-stats.js    números do GitHub (gerado pela Action)
js/data.en.js         conteúdo em inglês (gerado)
en/                   páginas em inglês (geradas)
resumo.html           resumo em 30 segundos
tools/                geradores: números do GitHub, conteúdo e páginas em inglês
css/style.css         estilos e tokens de design (tema claro e escuro)
labs/                 páginas dos laboratórios
blog/                 notas de estudo não listadas (noindex), mantidas com aviso de uso de IA
assets/               currículo público (sem telefone), foto, favicon, capas, capturas reais (images/shots), logotipos (icons) e imagem de compartilhamento
_source/              fontes do currículo e da imagem Open Graph (ignorado pelo GitHub Pages)
docs/assets/          imagens deste README
```

Para atualizar o conteúdo, edite `js/data.js`. A versão em inglês (`en/`) é gerada a partir do português:

```bash
node tools/build_en_data.js     # js/data.en.js a partir de js/data.js + tools/data.en.json (lista o que ficou sem tradução)
python tools/build_en_page.py   # en/index.html e en/resumo.html a partir das páginas em português
```

Texto novo em `data.js` precisa da tradução correspondente em `tools/data.en.json`; texto novo no HTML, de um par em `tools/build_en_page.py` (o script para se algum trecho não for encontrado). Os números do GitHub no painel ficam em `GITHUB_SNAPSHOT`: atualize os valores e a data juntos, a partir do bloco de estatísticas do perfil. Um projeto com `featured: true` e `cover` aparece no grupo principal; com `shot`, ganha a alternância para a captura real.

## Como executar

```bash
python -m http.server 8080
# abra http://localhost:8080
```

### Regerar currículo e imagem de compartilhamento

Com o Microsoft Edge (ou Chrome) instalado, a partir da raiz do repositório:

```powershell
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
& $edge --headless=new --no-pdf-header-footer --virtual-time-budget=5000 `
  --print-to-pdf="$PWD\assets\curriculo-pedro-henrique.pdf" "file:///$PWD/_source/curriculo.html"
& $edge --headless=new --hide-scrollbars --window-size=1200,630 --virtual-time-budget=5000 `
  --screenshot="$PWD\assets\images\og-cover.png" "file:///$PWD/_source/og-cover.html"
```

A imagem de compartilhamento usa `_source/og-scene.png`, um quadro real do mapa 3D (no navegador, na página publicada: `document.getElementById("infra-scene").toDataURL()`).

As capas dos projetos vêm do gerador em [`Pedro-Osaka/brand`](https://github.com/Pedro-Osaka/Pedro-Osaka/tree/main/brand), reduzidas para 1280×640.

## Testes

Não há suíte automatizada neste repositório. A cada publicação, faço verificações com Playwright (Chromium), registradas nos commits:

- larguras de 375, 768, 1024 e 1440 px, nos temas claro e escuro;
- cena 3D: quadro único com movimento reduzido, pausa fora da tela, alternativa em SVG sem JavaScript;
- nenhum erro ou aviso no console e nenhuma rolagem horizontal;
- todas as imagens carregadas e todos os links internos e externos respondendo;
- menu mobile, alternância de tema e formulário `mailto`;
- contraste WCAG AA dos pares de cor de texto nos dois temas.

## Limitações e status

**Status atual: publicado.**

- O formulário depende de um cliente de e-mail instalado no aparelho do visitante.
- O conteúdo é renderizado por JavaScript; sem ele, as seções dinâmicas ficam vazias.
- Os comprovantes das duas certificações Cisco ainda não têm link de verificação público.
- O LAB-001 está em documentação; LAB-002 a LAB-004 são roteiros planejados.

## Autor e contato

**Pedro Henrique da Silva Pereira**

- E-mail: contatopedromarketinglab@gmail.com
- LinkedIn: https://www.linkedin.com/in/pedrosilva-sistemas/
- GitHub: https://github.com/Pedro-Osaka

Os integrantes do BarberFlow, projeto em grupo, estão creditados no próprio site.
