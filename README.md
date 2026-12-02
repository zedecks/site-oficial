# ZEDECK'S IT — Site Oficial (`zedecks.com`)

> **Made by Zedeck's IT.**  
> Portal institucional do ecossistema tecnológico **ZEDECK'S IT, Lda.** (repositório privado publicado via GitHub Pages).

---

## 🧭 Arquitetura & Fluxo de Deploy

```mermaid
flowchart LR
    A["labzncpt (Desenvolvimento)"] -->|PR| B["beta (Staging)"]
    B -->|PR| C["main (Produção)"]
    C -->|".nojekyll"| D["GitHub Pages (zedecks.com)"]
```

---

## 📁 Árvore do Projeto

```text
site-oficial/
├── index.html                  # Página principal (Hero, Essência, Soluções, Ecossistema, Open Source, Casos, Teia Social)
├── sobre-nos.html              # História (2018–2026), métricas, processos e liderança
├── solucoes.html               # ZStocky, Zedecks Hosting, ZN CreativeStudio, Training, AI & Labs
├── hosting.html                # Redirect direto para https://host.zedecks.com
├── legal.html                  # Centro Legal (porta de entrada)
├── termos-de-uso.html          # Termos de Uso, Privacidade, Propriedade Intelectual e CIVA
├── .nojekyll                   # Publicação estática direta no GitHub Pages
├── site.webmanifest            # Manifesto PWA e ícones
├── src/input.css               # Tokens @theme (Tailwind CSS v4) + utilitários
├── dist/output.css             # CSS compilado e rastreado para deploy
├── js/
│   ├── motion.js               # GSAP 3.14.2 + ScrollTrigger + partículas
│   └── data/site-data.js       # Dados estruturados do ecossistema
├── assets/
│   ├── favicon/                # Favicons gerados via sharp
│   └── images/                 # Logos e previews oficiais
├── docs/
│   └── DOSSIÊ-MESTRE.md        # Fonte da verdade institucional
├── KNOWLEDGE.md                # Regras de isolamento e conexões
└── CHANGELOG.md                # Histórico de versões
```

---

## 🛠️ Stack & Comandos

- **Stack:** HTML5, Tailwind CSS `v4.3.5`, GSAP `3.14.2` (CDN ESM), Node `>=24.0.0`, `sharp`, `jimp`.
- **Servidor local (porta `8006`):**
  ```powershell
  npm run dev
  ```
- **Compilar CSS:**
  ```powershell
  npx tailwindcss -i ./src/input.css -o ./dist/output.css
  ```
