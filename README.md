# 🌐 ZEDECK'S IT — Portal Institucional (`zedecks.com`)

> **Made by Zedeck's IT.**  
> *Criamos tecnologia para tornar pessoas, empresas e organizações mais produtivas.*

Este repositório é a vitrine pública e porta de entrada oficial do **Ecossistema ZEDECK'S IT, Lda.** — uma empresa de tecnologia orientada a produtos próprios, infraestrutura, criatividade e educação tecnológica (repositório privado publicado via GitHub Pages).

---

## 🧭 Arquitetura do Ecossistema & Fluxo de Deploy

```mermaid
flowchart TB
    Portal["zedecks.com (site-oficial)"]
    Portal --> ZStocky["zstocky.com (Produto)"]
    Portal --> Hosting["host.zedecks.com (Infraestrutura)"]
    Portal --> Creative["zncreative.zedecks.com (Unidade Criativa)"]
    Portal --> Training["inscricao.zedecks.com (Educação Tecnológica)"]
    Portal --> OpenSource["opensource.zedecks.com (Comunidade & Open Source)"]

    subgraph GitFlow["Fluxo de Publicação (GitHub Pages)"]
        L["labzncpt"] -->|PR| B["beta"]
        B -->|PR| M["main + .nojekyll"]
        M --> GP["GitHub Pages (Produção)"]
    end
```

---

## 📁 Árvore Completa do Diretório

```text
site-oficial/
├── index.html                      # Página principal (Hero, Essência, Soluções, Teia Ecossistema, Open Source, Casos, Teia Social)
├── sobre-nos.html                  # História (2018–2026), métricas animadas, 3 processos e Estrutura Humana
├── solucoes.html                   # Detalhes de ZStocky, Hosting, ZN CreativeStudio, Training, AI & Labs
├── hosting.html                    # Redirect direto para https://host.zedecks.com
├── legal.html                      # Centro Legal (porta de entrada de governança)
├── termos-de-uso.html              # Termos de Uso, Privacidade, Propriedade Intelectual e CIVA
├── .nojekyll                       # Publicação estática direta no GitHub Pages (sem Jekyll)
├── .gitignore                      # Regras de exclusão (mantém dist/output.css rastreado)
├── site.webmanifest                # Manifesto PWA e ícones
├── robots.txt                      # Diretrizes de indexação
├── sitemap.xml                     # Mapa de URLs para SEO
├── package.json                    # Stack Node >=24, Tailwind CSS 4.3.5, Sharp, Jimp, TypeScript
├── src/
│   └── input.css                   # Tokens @theme, Monotype Corsiva, .tech-divider, .spotlight-card
├── dist/
│   └── output.css                  # CSS compilado e rastreado para produção
├── js/
│   ├── motion.js                   # GSAP 3.14.2 + ScrollTrigger (jsDelivr ESM) + #hero-particles
│   └── data/
│       └── site-data.js            # Dados estruturados (Soluções, Ecossistema, Valores)
├── assets/
│   ├── favicon/                    # favicon-32x32.png, apple-touch-icon.png, icon-192.png, icon-512.png
│   └── images/                     # Logos oficiais, fotos dos fundadores (.webp) e previews reais
├── scripts/
│   └── generate-favicons.mjs       # Gerador automático de favicons via Sharp
├── docs/
│   ├── DOSSIÊ-MESTRE.md            # Fonte da verdade institucional
│   └── FILOSOFIA_ZEDECKS.md        # Arquivo histórico / legado
├── KNOWLEDGE.md                    # Regras de isolamento e conexões do ecossistema
└── CHANGELOG.md                    # Histórico de versões
```

---

## 🛠️ Stack & Comandos Locais

- **Frontend:** HTML5 semântico, Tailwind CSS `v4.3.5` (`@tailwindcss/cli`), GSAP `3.14.2` (`ScrollTrigger`), Canvas 2D otimizado (`IntersectionObserver`).
- **Tooling:** Node.js `>=24.0.0`, `sharp ^0.35.6`, `jimp ^2.2.1`, TypeScript `^7.0.2`.
- **Servidor local (porta `8006`):**
  ```powershell
  npm run dev
  ```
- **Compilar Tailwind CSS:**
  ```powershell
  npx tailwindcss -i ./src/input.css -o ./dist/output.css
  ```
- **Regerar Favicons:**
  ```powershell
  node scripts/generate-favicons.mjs
  ```
