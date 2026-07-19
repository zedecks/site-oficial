# 📜 Registro de Lançamentos (Release Notes) - Zedecks IT

Este ficheiro regista a evolução diária do ecossistema digital da Zedecks IT.

---

## 🚀 [v0.3.4] - 2026-07-19

### 🚀 Melhorado
- **Performance de Interface:** Implementação de `requestAnimationFrame` no event listener de scroll (`app_motion.js`) para prevenir *stuttering* no cabeçalho fixo durante a navegação.

### 🔧 Corrigido
- **Processamento de Formulários:** Adição de exceção no backend (`process_mail.php`) para preservar números nos nomes de empresas em envios de formulário.
- **Política de CORS:** Reforço de segurança no backend alterando a origem permitida de `*` para `https://zedecks.com`.
- **Dogma Visual (Purple Ban):** Eliminação de classes e sombras baseadas na cor roxa nas páginas `index.html` e `sobre-nos.html`, padronizadas agora para a paleta oficial *cyan-500* e *tech-blue*.

---

## 🚀 [v0.3.3] - 2026-07-19

### ✨ Adicionado
- **Projetos de Portfólio:** Integração da *Spicy House* (App & Ecossistema) e *NN Agência* (Web Cinematic) ao painel de portfólio completo (`portfolio.html`).
- **Cards de Destaque:** Inserção dos dois novos projetos no grid interativo da página inicial (`index.html`), mantendo o layout balanceado e responsivo.

### 🚀 Melhorado
- **Performance de Interface:** Implementação de `requestAnimationFrame` no event listener de scroll (`app_motion.js`) para prevenir *stuttering* no cabeçalho fixo durante a navegação.
- **Otimização de Imagens (WebP):** Utilização de *scripting* Node.js/Sharp para extrair e converter localmente as imagens base dos novos projetos (logotipos e previews) de PNG para WebP nativo de alta compressão.

### 🔄 Alterado
- **Sitemap Dinâmico:** Atualização da data de modificação (`<lastmod>`) em todas as rotas ativas no ficheiro `sitemap.xml`.
- **Arquitetura Visual:** Atualização da `tech stack` da NN Agência para *React 19, Vite 8, Tailwind v4, GSAP e Lenis* na listagem de detalhes.

### 🔧 Corrigido
- **Processamento de Formulários:** Adição de exceção no backend (`process_mail.php`) para preservar números nos nomes de empresas em envios de formulário.
- **Política de CORS:** Reforço de segurança no backend alterando a origem permitida de `*` para `https://zedecks.com`.
- **Dogma Visual (Purple Ban):** Eliminação de classes e sombras baseadas na cor roxa nas páginas `index.html` e `sobre-nos.html`, padronizadas agora para a paleta oficial *cyan-500* e *tech-blue*.

### 🗑️ Removido
- **Scripts Obsoletos:** Remoção de um bloco `<script>` gatekeeper obsoleto (`script.js` legacy check) que atrasava a renderização no `index.html`.
- **Assets Pesados:** Eliminação definitiva das imagens originais em formato pesado (`equipe.png`, `equipe_edited.png`).

---

## 🚀 [v0.3.2] - 2026-04-28

### ⚡ Otimização de Performance (Image Assets)
- **Asset Otimizado:** Conversão da imagem da equipa (`assets/images/equipe_edited.png`) de 6.6MB para formato WebP (`assets/images/equipe_edited.webp`), resultando numa redução de peso de ~96% (250KB).
- **Higiene de Código:** Atualização do `index.html` para servir o novo asset leve.

### 🔍 SEO Técnico (Search Engine Optimization)
- **Sitemap Oficial:** Criação do ficheiro `sitemap.xml` mapeando as URLs principais (`/`, `/sobre-nos.html`, `/portfolio.html`, etc.).
- **Tags Canónicas:** Injeção de `<link rel="canonical">` em todas as páginas ativas (`index`, `portfolio`, `sobre-nos`, `solucoes`, `hosting`) para evitar duplicação de conteúdo e consolidar autoridade.

---


## 🚀 [v0.3.1] - 2026-04-27

### 🏛️ Unificação do Dogma (Layout Refinement)
- **Standardized Top Spacing:** Unificação do afastamento superior em todas as páginas (`index`, `portfolio`, `solucoes`, `hosting`).
- **Standardized Rhythm:** Redução sistémica do afastamento superior em todas as secções secundárias do `index.html` (de `pt-44/pt-60` para `py-16 md:py-24`).
- **Ideal UX Reference:** Implementado o padrão de `sobre-nos.html` (`pt-32` no `main` + `pt-12` na primeira secção de páginas secundárias).
- **Compact Hero:** Ajuste do Hero principal para `pt-4` (acumulado com `main.pt-32`), eliminando "espaços mortos" no *Above-the-Fold*.
- **Bug Fix Crítico (CSS):** Remoção de regras legacy `!important` no `input.css` que forçavam paddings excessivos no `#hero`, restaurando o controlo via utilitários Tailwind.
- **Higiene Estrutural:** Correção de erro de aninhamento (extra `</div>`) que comprometia a hierarquia do DOM no cabeçalho da `index.html`.

### 🛡️ Arquitetura de Deploy (Pre-Launch)
- **Gatekeeper Ativo (`index.html`):** Injeção de script de segurança que impede o acesso prematuro ao portal oficial, forçando o redirecionamento para a página de suspense até a hora exata do lançamento.
- **Lógica de Suspense (`coming-soon.html`):** Implementação de uma "Janela de Apresentação" de 2 minutos pós-contagem, exibindo a visão da Zedecks IT antes da abertura automática das portas (redirecionamento dinâmico).
- **Páginas Bloqueadas ("Brevemente"):** Transformação das páginas `solucoes.html` e `hosting.html` em *landing pages* estáticas ultra-premium, sem lógicas temporais, blindando as secções em desenvolvimento.
- **Auditoria Zedecks IT & Higiene:** Resolução de alertas da Checklist Pre-Deploy. Injeção de Meta Tags de SEO (`description`, `og:title`, etc.) e remoção de dívida técnica pesada (como ficheiros CSS órfãos e scripts de auditoria temporários).

---

## 🚀 [v0.3.0] - 2026-04-27

### 🏛️ Novo Dogma Visual (Major Upgrade)
- **Unificação Estética:** Todo o ecossistema agora segue o padrão abissal ultra-premium da `coming-soon.html`.
- **Paleta Abissal:** Atualização das cores fundamentais para `#0a0f1c` (Dark) e `#00c2ff` (Tech Blue Neon).
- **Persistent Theme Engine:** Lógica de persistência para temas Dark/Light via `localStorage`.
- **Motor de Partículas Dogma:** Padronização das partículas interativas (distância de 150px) em todas as páginas.


---

## 🌟 [v0.2.8] - 2026-04-27

### ✨ Adicionado
- **Portal de Lançamento (Coming Soon):** Implementação de página de pré-lançamento ultra-premium com motor de partículas interativo (`particles.js`), contagem regressiva dinâmica para 28 de Abril e sistema de tradução instantânea (PT/EN) para audiência global.
- **Micro-Interações de Conversão:** Inclusão de CTA do WhatsApp com animação de pulsação e efeito neon, focado em retenção de leads durante a fase de pré-lançamento.

---

## 🌟 [v0.2.7] - 2026-04-18

### ✨ Adicionado
- **Governança Pro-Max:** Implementação dos pilares de gestão interna (`CONTRIBUTING.md`, `SECURITY.md` e `CODE_OF_CONDUCT.md`), adaptados para um ambiente de Código Fechado e alinhados com o Dogma de Versionamento.
- **Bandeira de Identidade (Portfolio Badge):** Implementada insígnia monumental "NOSSO PORTFÓLIO — ENGENHARIA DE IMPACTO" no Hero do portfólio, com estilo Glassmorphism e indicador de status pulsante em `tech-blue`.
- **Blindagem JavaScript:** Encapsulamento do motor `app_motion.js` em scope de bloco para evitar conflitos de redeclaração de variáveis.
- **Avatares de Iniciais:** Sistema de placeholders dinâmicos (UI Avatars) para testemunhos sem foto oficial, garantindo integridade visual e ausência de erros 404 na consola.

### 🚀 Melhorado
- **Navegação Unificada:** Sincronizados os pontos de transição (breakpoints) para 1024px (`lg`) em todas as páginas (`index`, `portfolio`, `solucoes`, `hosting`).
- **Simetria de Testemunhos:** Centralização monumental do cabeçalho de testemunhos com gradientes dinâmicos, alinhando com a nova identidade visual.
- **Blindagem de UI Redundante:** Implementada regra de CSS nativo (@media) para garantir a ocultação do hambúrguer em desktop, mitigando falhas de cache do Tailwind.
- **Higiene de Raiz:** Removidos ficheiros temporários do app *Sabores da Terra*.

### 🔧 Corrigido
- **Bug da Consola:** Resolvido o erro `Identifier 'header' has already been declared` causado por carregamento duplicado de scripts no portfólio.
- **Consistência de Botões:** Ajustada visibilidade do botão "Fale Connosco" para o novo padrão desktop.

## 🌟 [v0.2.6] - 2026-04-18 (Portfolio Polish & ScrollTrigger)

 ### ✨ Adicionado
 - **ScrollTrigger Reveal:** Cards de projecto agora entram com animação `gsap.from` vinculada ao scroll — fade-up de 60px com delay escalonado (0.15s por card) ao atingir 85% do viewport.
 - **Cards Clicáveis:** Cada card agora abre o projecto real — Sabores da Terra → Play Store, Zaizah → site oficial, Nicol Store → formulário de contacto.
 - **Preview Sabores da Terra:** Imagem composta gerada a partir dos 4 screenshots reais do app (Entregue, Menu, Localização, Cardápio) em `saboresdaterra-preview.png`.

 ### 🚀 Melhorado
 - **Ferida Real:** Substituição do label genérico "Architecture" pelo campo `ferida` específico de cada cliente (ex: "Descontrolo de Stock & Vendas"), dando contexto imediato ao problema resolvido.
 - **OG Image Absoluta:** URLs das meta tags Open Graph e Twitter Cards migradas de relativas para absolutas (`https://zedecks.com/assets/images/og-image.png`), garantindo compatibilidade com crawlers sociais.

 ### 🔄 Alterado
 - **Dogma de Versionamento:** Regra `vZ.Y.X` documentada como lei dogmática em `README.md` e `FILOSOFIA_ZEDECKS.md`, com as 5 categorias oficiais do changelog (Adicionado, Melhorado, Alterado, Corrigido, Removido).

 ### 🗑️ Removido
 - **Badge Desatualizada:** Eliminação do badge "Portfolio v0.2.1" do hero que ficava desatualizado a cada patch.
 - **Filtros Vazios:** Remoção dos botões "Automação" e "Outra" que não retornavam projectos. Comentário HTML preservado para reactivação futura.

 ---

## 🌟 [v0.2.5] - 2026-04-18 (CTA Estratégico & Tipografia Unificada)

 ### ✨ Adicionado
 - **CTA Estratégico Centralizado:** Secção de fecho com dois CTAs — WhatsApp directo (verde #25D366) e Enviar Briefing (outline tech-blue) — com indicadores de confiança na base (Resposta <2h, 15+ Projectos, Nampula).

 ### 🔄 Alterado
 - **Tipografia Unificada:** Todos os títulos da página agora seguem o padrão do hero "Trabalhos de Alto Calibre" — `font-weight: 900`, `letter-spacing: -0.05em`, `line-height: 1`.
 - **CTA Centralizado:** Migração do layout do CTA de alinhamento à esquerda para centralizado, com linhas decorativas simétricas e título na mesma escala monumental do hero (`text-5xl md:text-8xl`).

 ---

## 🌟 [v0.2.4] - 2026-04-18 (Circular Testimonials Carousel)

 ### ✨ Adicionado
 - **Circular Testimonials Carousel:** Implementação vanilla JS de carrossel circular 3D inspirado em componente React, com rotação `rotateY(±12deg)`, perspectiva de 1000px e empilhamento tridimensional de imagens.
 - **Word-by-Word Animation:** Animação de texto onde cada palavra do testemunho aparece sequencialmente com desfoque progressivo (`blur(8px)` → `blur(0)`) e atraso incremental de 30ms.
 - **Autoplay & Navigation:** Rotação automática a cada 5 segundos com suporte a setas de navegação e teclas ← →, parando o autoplay na interação manual.
 - **Smart Photo Fallback:** Sistema automático onde o `src` aponta para `assets/images/testimonials/{nome}.jpg` com `onerror` fallback para avatares de iniciais coloridos. Basta colocar as fotos e dar F5.

 ### 🔄 Alterado
 - **Trilogia de Testemunhos:** Dados reais dos clientes — Nietzsche D'Crista Nicolau (Nicol Store), Justin P. Rui (Sabores da Terra), Agostinho Nronga (Zaizah Fragrances) — com cores de avatar extraídas dos logótipos oficiais.

 ---

## 🌟 [v0.2.3] - 2026-04-18 (Architectural Gallery & Spotlight)

 ### ✨ Adicionado
 - **Estética "Architectural Gallery":** Purificação total do portfólio para uma estética de Galeria de Arte/Arquitetura com linhas retas, tipografia monumental e simetria perfeita de retângulos.
 - **Master Spotlight Effect:** Efeito imersivo de foco onde, ao pairar sobre um projecto, toda a grelha recua (`opacity: 0.15`, `grayscale`) deixando apenas o projecto activo em destaque pleno.
 - **Gallery Frame System:** Molduras de precisão de 1px com `aspect-ratio: 16/9` rigoroso, preview em escala de cinza que ganha cor no hover, e logótipo como marcador de canto.

 ### 🔧 Corrigido
 - **Conflito CSS Crítico:** Resolução de sobreposição total do layout causada por duas definições conflitantes de `.project-card` e `.project-card:hover`. Unificação num único bloco CSS puro (Single Source of Truth).
 - **Alinhamento de Cards:** Correcção de desalinhamento vertical entre os 3 cards via `display: flex; flex-direction: column; height: 100%` e `margin-top: auto` nas tech specs.

 ---

## 🌟 [v0.2.2] - 2026-04-17 (Portfolio Elite Trilogy & Asset Migration)

 ### ✨ Adicionado
 - **Trilogia de Elite:** Redução estratégica do portfólio a 3 projectos de alto calibre: Nicol Store (Sistemas), Sabores da Terra (Mobile) e Zaizah Fragrances (Web).
 - **Asset Migration:** Migração dos logótipos de projectos da raiz para `assets/images/portfolio/` (zstocky.png, saboresdaterra.png, zaizah.png).

 ### 🔄 Alterado
 - **Preview Real Zaizah:** Substituição do placeholder Unsplash pela preview real `zaizahp.png` fornecida pelo cliente.
 - **Versão do README:** Manutenção da regra de ouro — `vZ.Y` no README, patches apenas no RELEASE_NOTES.

 ---

## 🌟 [v0.2.1] - 2026-04-17 (Responsive Stability & Breakpoint Refinement)

 ### ✨ Adicionado
 - **Responsive Stabilization (v2.1.0):** Eliminação sistémica de sobreposições de layout em dispositivos móveis através de um novo regime de espaçamento vertical.
 - **Breakpoint Refinement (lg+ Transition):** Migração do menu desktop e das grelhas de duas colunas para o breakpoint `lg` (1024px), garantindo uma experiência estável em tablets e janelas redimensionadas.
 - **Anchor Navigation Precision:** Implementação de `scroll-padding-top` no `:root` para garantir que a navegação por âncoras não esconda títulos sob o cabeçalho fixo.
 
 ### 🔄 Alterado
 - **Fluid Section Padding:** Otimização dos paddings superiores (`pt-32` a `pt-44` no mobile) para compensar fisicamente a altura do cabeçalho fixo (Sticky Header).
 - **Marquee Breathing Room:** Aumento do espaçamento vertical na seção de tecnologias para evitar "invasões" visuais entre blocos de conteúdo.

 ### 🔧 Corrigido
 - **GSAP Synchronization:** Injeção de `ScrollTrigger.refresh()` global para recalcular disparos de animação após ajustes de altura do layout.
 - **Desktop Hamburger Bug:** Correção da visibilidade do botão de menu mobile em resoluções ultra-desktop através de utilitários `!important`.

 ---

## 🌟 [v0.2.0] - 2026-04-17 (SEO-First & Clean Root Architecture)

 ### ✨ Adicionado
 - **SEO & GEO Global Strategy:** Implementação completa de Meta Tags Open Graph e Twitter Cards em todo o ecossistema (`index`, `solucoes`, `hosting`, `portfolio`, `sobre-nos`).
 - **Structured Data (Schema.org):** Injeção de dados estruturados JSON-LD (`Organization`, `Service`, `Product`) para maximizar a visibilidade e citabilidade por motores de IA (ChatGPT, Gemini, Perplexity).
 - **Arquitetura "Clean Root":** Reorganização sistemática do diretório raíz com criação de espaços isolados para Documentação e Laboratório.
 - **Acessibilidade Universal:** Sincronização mandatória de atributos `alt` em todos os ativos visuais, incluindo bandeiras de geolocalização.
 - **Digital Assets:** Geração e integração de Social Preview image premium (`og-image.png`) alinhada ao design dogma.
 - **Escudos de Invisibilidade:** Implementação de `robots.txt` para governança de indexação e `.htaccess` para proteção profunda do servidor (bloqueio de browsing e arquivos sensíveis).

 ### 🔄 Alterado
 - **Governança de Diretórios:** Migração de recursos de demonstração (`demo-notification.html`) e documentação interna (`FILOSOFIA_ZEDECKS.md`, `RELEASE_NOTES.md`) para os novos diretórios `/lab` e `/docs`.
 - **Otimização de Root:** Purificação da raíz do projeto, mantendo apenas ficheiros essenciais de execução e configuração.

 ### 🔧 Corrigido
 - **Higiene Estrutural:** Eliminação de diretórios órfãos e redundantes (`assets/icons`, `assets/img`) identificados na auditoria técnica.

 ---

 ## 🌟 [v0.1.10] - 2026-04-16 (B2B Authority Portfolio & Interactive Showcase)

 ### ✨ Adicionado
 - **B2B Authority Redesign:** Reconstrução total do `portfolio.html` com uma arquitetura focada em autoridade técnica e conversão de leads empresariais.
 - **Interactive Project Engine:** Sistema de filtragem dinâmica via GSAP que reorganiza os projetos instantaneamente por categoria (Sistemas, Automação, Mobile, Web).
 - **High-Fidelity Mockups:** Integração de 4 novos ativos visuais de alta resolução para projetos estratégicos como ZStocky e Hub Corporativo.
 - **Data-Driven Success:** Inclusão de métricas de impacto real nos cards de projeto (ex: "+120% conversão", "99.9% precisão").
 - **Spotlight Interactivity:** Efeito de iluminação "Spotlight" reativo à posição do cursor, elevando a experiência táctil dos componentes glassmorphic.
 
 ### 🔄 Alterado
 - **Estratégia de Hero:** Headline reformulada para "Projetos que Transformam Empresas", alinhando a comunicação verbal com a ambição B2B.
 - **UX de Filtros:** Migração de navegação externa para um sistema de controle de estado em página única, eliminando saltos de scroll desnecessários.
 
 ### 🔧 Corrigido
 - **SEO Audit:** Otimização de meta-tags e hierarquia de headers (H1-H3) para melhor indexação de casos de estudo.
 
 ---

 ## 🌟 [v0.1.9] - 2026-04-16 (ZedecksNotifier & Elite User Feedback)
 
 ### ✨ Adicionado
 - **ZedecksNotifier (Elite Feedback):** Implementação de um sistema global de notificações *glassmorphic* ultra-premium, eliminando o uso de `alert()` genéricos do browser em todo o ecossistema.
 - **Glassmorphism High-Fidelity:** Toasts com desfoque de fundo profundo (`backdrop-blur-xl`), bordas de cristal e sombreados sutis para feedback visual de alta fidelidade.
 - **GSAP Animation Engine:** Notificações animadas com transições de entrada elásticas (*Elastic.out*), empilhamento automático e *auto-dismissal* inteligente.
 - **Persistent Error Handling:** Diferenciação visual entre sucessos (emerald/tech-blue) e erros críticos de segurança (firewall alerts).
 
 ### 🔄 Alterado
 - **Refatoração de Comunicação:** Migração total da lógica de feedback em `js/app_motion.js`. Agora todas as respostas de submissão de formulários utilizam a nova API `window.ZedecksNotifier`.
 - **Arquitetura de Scripts:** Injeção estratégica do utilitário `zedecks_notifier.js` antes do motor de movimento em todas as páginas do projeto.
 
 ### 🔧 Corrigido
 - **UX Não Obstrutiva:** Eliminação total das janelas modais nativas do sistema (`alert`), garantindo que o fluxo do utilizador não seja interrompido por pop-ups cinzentos.
 
 ---
 
 ## 🌟 [v0.1.8] - 2026-04-16 (Portfolio Ultra-Premium & Digital Ether)

### ✨ Adicionado
- **Showcase Ultra-Premium:** Implementaçao de uma experiência imersiva em `portfolio.html` com foco em autoridade B2B e segmentação B2C.
- **Micro-interações de Elite:** Lógica de **Magnetic Hover** em CTAs e Manchetes que reagem dinamicamente ao cursor.
- **Spotlight Glow System:** Efeito de iluminação táctil nos cards de projeto que segue o movimento do rato sobre o "vidro" (glassmorphism).
- **Digital Ether Background:** Adição de elementos de paralaxe sutil (Ether Orbs) que criam profundidade visual 3D durante o scroll.
- **Cinematic Reveal:** Sequenciamento avançado via GSAP para entrada de elementos e animações de filtragem elásticas.
- **WhatsApp Contextual:** Links de conversão com mensagens pré-configuradas para identificação de leads do portfólio.

### 🔄 Alterado
- **Motor de Interação (v0.1.8-fix):** Refinamento do `js/app_motion.js` com física de movimento otimizada. Aumento do *damping* (0.8s) para eliminar trepidação (*jitter*) em monitores de alta frequência (120Hz+).
- **Navegação Inteligente:** Portfólio agora comunica com a Homepage via parâmetros URL (`?contact=briefing`), garantindo abertura automática do formulário correto após o clique.
- **Arquitetura de Camadas:** Implementação do `#dogma-bg-system` com isolamento total de eventos (`pointer-events: none`), garantindo que o éter digital não bloqueie a usabilidade da interface.

### 🔧 Corrigido
- **Restauração de Interatividade:** Correção tática de `z-index` e fluxos de eventos que impediam cliques em botões e filtros no portfólio.
- **Limpeza de Console:** Silenciamento de avisos de elementos não encontrados em páginas secundárias.

---

## 🌟 [v0.1.7] - 2026-04-15 (Higiene Digital & Sanitização "Dogma Zedecks")

### 🔄 Alterado
- **Unificação Linguística:** Padronização de todos os ficheiros HTML para `lang="pt-MZ"`.
- **Higiene Estrutural:** Remoção de comentários redundantes e tags duplicadas em todo o ecossistema.
- **Eficiência de Navegação:** Refatorização de links internos (âncoras relativas) e redirecionamento do botão de portfólio na index para `portfolio.html`.
- **Segurança de Saída:** Auditoria de links externos com adição mandatória de `rel="noopener noreferrer"`.
- **Silenciamento de Debug:** Limpeza de todos os `console.log/warn/error` em `js/app_motion.js`.

### 🔧 Corrigido
- **Integridade de Roteamento:** Correção de erro sintático na lógica de submissão de formulários pós-sanitização.

---

## 🌟 [v0.1.6] - 2026-04-15 (Odisséia Arquitetónica & Liderança B2B)

### ✨ Adicionado
- **Timeline "Architectural Odyssey":** Reestruturação estonteante da cronologia na página "Sobre Nós" para um modelo imersivo com *glassmorphism* e interações assíncronas progressivas (GSAP). Integrados os 6 marcos históricos cruciais desde a gênese corporativa (INF. TECH) até à Zedecks IT.
- **Ecossistema de Confiança (Marquee):** Criação de uma secção de "Clientes & Parceiros" com física contínua de deslize horizontal (*Marquee* infinito). Arquitetura blindada com sistema de fallback nativo que exibe tipografia luxuosa em modo *Grayscale* enquanto os logotipos oficiais não forem importados.

### 🔄 Alterado
- **Design de Liderança "Dogma Zedecks":** Refinamento hiper-visual da equipa ("A Força Motriz"). O painel de Fundador e Co-Fundador recebeu broches institucionais minimalistas cravados milimetricamente (`bottom-0 right-0`) sobre a circunferência.
- **Automação Preditiva de Avatares:** Os avatares base foram elevados a um sistema automático HTML (`onerror`). A arquitetura tenta ler fotos físicas (`avatar-edmilson.jpg` / `avatar-leoltino.jpg`). Se elas não existirem, injeta em frações de segundo as "Iniciais" da marca ("EM" / "LM"), criando um workflow *Plug-and-Play*.
- **Micro-Espaçamento Arquitetural:** Redução tática da zona vazia no Mega Call-To-Action final (de `pt-32 pb-48` para `pt-24 pb-20`), forçando uma colisão e união orgânica impecável para com o *Footer* negro institucional.
- **Métricas de Conversão Exatas:** Métrica antes nomeada "Capital Nacional" redefinida para o assertivo indicador "Taxa de Sucesso" com balanço em 100%.

### 🔧 Corrigido
- **Conflito Físico GSAP vs Tailwind:** Neutralização do bug da invisibilidade nos textos da *Timeline*. Limitou-se os blocos da interface para `transition-colors`, doando ao motor GSAP o monopólio da mutação da opacidade e da subida em scroll (`fade-up`), eliminando a "tranca renderizacional" dos Browsers.
- **Isolamento de Scripts:** Implementação de bloqueios condicionais no `app_motion.js` para silenciar massivamente os avisos vermelhos da Consola ("GSAP target not found") em ecrãs que não possuem as div `hero-glow` e `hero-image`.

---

## 🌟 [v0.1.5] - 2026-04-15 (Propriedade Intelectual & Refinamento UI)

### 🛡️ Adicionado
- **Licença Proprietária:** Criação do ficheiro `LICENSE` com restrições totais de cópia e distribuição, garantindo a exclusividade para a Zedecks IT e Edmilson Muacigarro.
- **Proteção de Publicação:** Adição da flag `"private": true` no `package.json` para evitar a publicação acidental em repositórios públicos.

### 🔄 Alterado
- **Reconfiguração Legal:** Atualização dos metadados no `package.json` alterando a licença de `ISC` para `UNLICENSED` e oficializando os autores detentores dos direitos.
- **Refinamento do Ecossistema Social:** Reestruturação visual da secção "Social Ecosystem" no rodapé de todas as 5 páginas ativas. Os ícones sociais foram ajustados à estética premium "Dogma Zedecks" (redução rigorosa para `w-8 h-8`) e reorganizados numa grelha simétrica e perfeitamente centralizada (3x2).

### 🔧 Corrigido
- **Integridade HTML:** Correção de quebra estrutural nas tags finais de `hosting.html`, onde existiam fechos redundantes e aninhamento inválido da tag `</footer>`.

---

## 🌟 [v0.1.4] - 2026-04-14 (Identidade Premium Institucional)

### ✨ Adicionado
- **Cronologia High-Tech:** Remodelação total da secção "Linha do Tempo" em `sobre-nos.html`. O layout antiquado deu lugar a uma linha iluminada com pulsações dinâmicas e a integração do mote "Nosso ecossistema, o seu crescimento infinito."
- **Iconografia Vectorial (SVG):** Integração de novos ícones SVG estilizados e responsivos a *hover* nos cartões de Missão, Visão e Valores e na exibição da Liderança (Programador e Designer), removendo o rasto amador de emojis.

### 🔄 Alterado
- **Arquitetura Lexical de Métricas:** Refatoração dos cartões de Prova Social com alinhamento puramente horizontal (`flex-row`), posicionando os numerais hipermasivos à esquerda e legendas dinâmicas em colunas discretas à direita. Aplicado escudo anti-quebra de linha (`whitespace-nowrap`) e tipografia maciça restaurada (`font-black`) para extrema autoridade B2B.
- **Estética Purista Glassmorphism:** Transição massiva dos fundos opacos (`bg-white/40-60`) para uma extrema transparência (`bg-white/10-20` com `backdrop-blur-xl`) na página Sobre Nós. Permitindo a visibilidade total do canvas de partículas ao fundo.
- **Remoção de Elementos Sólidos:** Extinção de separadores rígidos e suavização das bordas (`border-gray-200/50`) para integrar o design organicamente, honrando a nova maturidade B2B.
- **Posicionamento Global no Hero:** Refinamento da copy principal para "empresas de Moçambique para o Mundo" e reajuste arquitetónico de paddings superiores no cabeçalho (*hero section*).
- **Redesign Imersivo do CTA:** Desconstrução total da secção de Call-to-Action final, quebrando as paredes limitantes do estilo "Card" para uma área monumental ampla, delineada unicamente por focos fluidos de luz (*glows*). O espaçamento inferior (`pb-48`) foi aumentado para criar um isolamento elegante antes do Footer. Adicionalmente, implementados ícones minimalistas de alta tecnologia (Diagnóstico e Chat Slim) nos botões, abandonando logótipos massivos.

### 🔧 Corrigido
- *(Nenhuma correção reportada neste update. Foco voltado à optimização de layout e UI avançado.)*

---

## 🌟 [v0.1.3] - 2026-04-14 (Ecossistema Social Completo & Estabilidade GSAP)

### ✨ Adicionado
- **YouTube, TikTok & X (Twitter):** Integração dos perfis `@zedecksit` no ecossistema social do rodapé de todas as 5 páginas, expandindo de 3 para 6 redes: Facebook, Instagram, LinkedIn, YouTube, TikTok e X.

### 🔄 Alterado
- **Arquitetura de Navegação:** Reorganização estrutural do Menu Principal (Header) em todo o ecossistema (Desktop e Mobile) implementando a nova espinha dorsal de links diretos para a Home:
  - `Sobre Nós` → Redirecionado para a secção "Quem Somos" na Home (`#sobre`).
  - `Serviços` → Dropdown corporativo ("TI & Dev", "Contabilidade", "Marketing" e "Hosting").
  - `Soluções` → Mantém-se na página dedicada (`solucoes.html`).
  - `Portfólio` → Redirecionado para a secção "O Nosso Trabalho" na Home (`#portfolio`).
- **Limpeza de Ecossistema:** Remoção do link externo Zstocky do header mobile e desktop, garantindo isolamento e retenção da navegação primária à marca principal Zedecks IT.

### 🔧 Corrigido
- **GSAP Defensivo:** Resolução de erros `GSAP target #sobre .aspect-square not found` que poluíam a consola em páginas onde certos elementos não existiam. Implementado helper `sobreAnimate()` que verifica a existência do DOM antes de animar, seguindo o padrão defensivo `safeTl` já existente no motor de animações.
- **Cache Buster:** Atualização do versionamento do `app_motion.js` de `v4.5.0` → `v4.6.0` em todas as páginas para forçar o carregamento do JS corrigido. Adicionado cache buster em `sobre-nos.html` que estava sem versionamento.

---

## 🌟 [v0.1.2] - 2026-04-12 (Harmonização do Ecossistema "Dogma Zedecks")

### ✨ Adicionado
- **Dogmatização Completa:** Harmonização de `portfolio.html`, `solucoes.html`, `sobre-nos.html`, `hosting.html` e `index.html` com o design de elite do "Dogma Zedecks".
- **Geolocalização Stealth:** Implementação de link discreto para o Google Maps no endereço físico em todas os rodapés (v0.1.2), melhorando a acessibilidade sem comprometer o design.
- **Hub de Soluções Inteligentes:** Nova página de Soluções com switcher dinâmico entre perfis Corporativo e Individual.

### 🔧 Corrigido
- **Segurança Anti-Hack (Tabnabbing):** Aplicação massiva do atributo `rel="noopener noreferrer"` em todos os links `target="_blank"`, trancando a vulnerabilidade em toda a plataforma.
- **Animações Premium:** Refatoração da lógica do Switcher de Soluções (Corporativo/Individual) no `solucoes.html`, substituindo a transição abrupta por um polido *cross-fade* de 200ms.
- **SEO & Meta-Attributes:** Resolução de erro na tag `<meta name="description">` em `solucoes.html` que provocava a renderização de texto bruto no topo do ecrã.
- **Integridade Estrutural:** Resolução de erro grave em `sobre-nos.html` que causava duplicação de cabeçalhos e fundos de página.
- **Integridade de Código:** Adição de fecho correcto das tags estruturais (`</section>` e `</main>`) no ficheiro `solucoes.html`, resolvendo falha que podia partir o layout.
- **Responsividade do Rodapé:** Ajuste fino do alinhamento da Coluna 4 ("Social Ecosystem") e alinhamento responsivo em todas as páginas após a remoção de botões redundantes.
- **Sincronização de Shell:** Unificação total de Header e Footer em 100% das páginas activas para eliminar inconsistências de navegação.

### 🔄 Alterado
- **Rebranding Terminológico:** Substituição definitiva de B2B/B2C por Corporativo/Individual em todo o ecossistema.
- **Tríade de Conversão:** Padronização global dos botões de ação ("Iniciar Projeto" e "Fale Connosco").
- **Footer Padrão:** O rodapé de `solucoes.html` passou a ser o "Dogma" para todo o site, com fundo `bg-gray-50`/`dark:bg-zedecks-dark` e estrutura premium.

### 🗑️ Removido
- **Ficheiro Obsoleto:** Exclusão de `vitrine.html`.
- **CTAs Redundantes:** Remoção de botões de rodapé que criavam ruído visual.

## 🌟 [v0.1.1] - 2026-04-12 (Evolução Institucional e Conversão)

### ✨ Adicionado
- **Suporte no Rodapé:** Colocámos o link do WhatsApp profissional no rodapé como canal de ajuda discreto.
- **Tríade Dinâmica:** Sistema de pilares que trocam sozinhos com animações suaves de texto (GSAP).
- **Entradas Cinematográficas:** Os textos da Hero agora aparecem com um efeito visual de alto nível.

### 🔄 Alterado
- **Narrativa Institucional:** Refinámos o "Quem Somos" para uma mensagem de parceria global, focando na excelência técnica sem fronteiras, de forma mais orgânica e sem siglas técnicas.
- **Simetria de Layout:** Ajustámos o equilíbrio visual entre imagem e texto na secção institucional, garantindo proporções harmoniosas (rácio 4:5).
- **CTA Institucional:** Botão atualizado para "Conhecer nossa Empresa", tornando o convite mais personalizado e profissional.
- **Texto do Hero:** Implementada a nova frase estratégica focada em sincronia.
- **Funil de Conversão:** CTAs principais agora levam exclusivamente aos formulários oficiais (Briefing/Contacto).
- **Branding de Tecnologia:** Mudámos o nome do pilar para "Ecossistema Inteligente", focando mais na robustez da infraestrutura.

### 🔧 Corrigido
- **Loop do Carrossel:** Resolvemos o erro que impedia a volta ao primeiro pilar depois de chegar ao Marketing.

---

## 🚀 [v0.0.3] - 2026-04-12 (Limpeza do Projecto)

### 🔄 Alterado
- **Estrutura Git:** Reiniciámos o repositório para manter o histórico organizado e limpo desde o início.

### 🔧 Corrigido
- **Imagens do README:** Corrigidos links de logotipos que não estavam a carregar.

---

## 🚀 [v0.0.2] - 2026-04-11 (Organização de Ficheiros)

### 🔄 Alterado
- **Hierarquia de Pastas:** Movimentação de scripts e lógicas para as pastas `/js` e `/scripts` para limpar a raiz.

---

## 🚀 [v0.0.1] - 2026-04-11 (Primeiro Lançamento)

### ✨ Adicionado
- Estrutura inicial do projecto, README institucional e base do ecossistema digital.
