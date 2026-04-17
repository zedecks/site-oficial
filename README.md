<div align="center">
  <img src="assets/images/logotipo.png" alt="Zedecks IT Logo" width="300"/>

  # Zedecks IT - Ecossistema Digital
  
  **Arquitetura de Alta Performance | Soluções Tecnológicas | Branding Cinematográfico**
  
  [![Versão](https://img.shields.io/badge/Versão-v0.2.0_Standard-FFD700?style=for-the-badge&logo=appveyor)](#)
  [![Status](https://img.shields.io/badge/Status-Estável-00FF00?style=for-the-badge)](#)
  [![Localização](https://img.shields.io/badge/Nampula-Moçambique-e91111?style=for-the-badge)](#)
</div>

---

## 🏢 A Nossa Identidade

A **Zedecks IT** não é apenas uma agência; somos o centro nevrálgico onde a **Tecnologia**, a **Produção Visual** e a **Gestão Estratégica** se fundem para criar impacto real. Com sede em Maputo, Moçambique, resolvemos a fragmentação de fornecedores através de um ecossistema unificado.

### Pilares de Atuação
1.  **TI & Desenvolvimento:** Criação de plataformas premium focado em interatividade pro-max e robustez de ecossistema inteligente.
2.  **Branding & Cinematic:** Produção de conteúdo visual de alto calibre e marketing de performance.
3.  **Consultoria & Contabilidade:** Apoio fiscal e financeiro para garantir a solidez do seu crescimento.

---

## 🚀 O Projeto: Ecossistema Digital (v0.1.0)

Este repositório contém a infraestrutura web nativa da Zedecks IT. Construído sem a dependência de frameworks pesados, utilizamos o que há de mais moderno em engenharia frontend para garantir que cada pixel seja carregado em milissegundos.

### 🛠️ Stack Tecnológico Pro-Max
- **HTML5 Semântico:** Estrutura otimizada para SEO e acessibilidade (SEO-First).
- **Tailwind CSS v3+:** Design System fluido com atomização de estilos para mínima carga de CSS.
- **GSAP 3 (Cinematic Engine):** Animações físicas e interatividade scroll-driven sem sacrificar a performance.
- **Vanilla Javascript:** Lógica pura e direta, mantendo o bundle leve.
- **Micro-Backend PHP:** Processamento de mail e segurança SMTP via `/php`.
- **Node.js Build Tools:** Scripts de automação localizados em `/scripts`.

---

## 📊 Gestão de Versões e Ciclo de Vida

Adotamos um sistema de versionamento proprietário para garantir clareza e transparência no desenvolvimento:

| Bandeira | Tipo | Lógica de Versão | Descrição |
| :--- | :--- | :--- | :--- |
| 🟢 **Estável** | Full Release | `vX.0.0` | Versões estáveis e consolidadas para produção. |
| 🟡 **Patch** | Atualização Diária | `v0.X.Y` | Evolução diária (Y) dentro de um Nível de Feature (X). |

> [!TIP]
> **Progressão Sequencial:** A cada 10 patches (ex: `v0.0.10`), a versão sobe para o próximo nível (ex: `v0.1.0`) e o contador de patch retorna a zero.

---

## 📂 Arquitetura Padrão (Clean Root)

O ecossistema segue uma estrutura de "Raíz Limpa", otimizada para performance, SEO e organização modular.

### 🗺️ Mapa Visual
```mermaid
graph TD
    Root[Root /] --> Pages[Páginas Públicas .html]
    Root --> Docs["docs / - Documentação Estratégica"]
    Root --> Lab["lab / - Demos e Experimentos"]
    Root --> Assets["assets / - Recursos Visuais"]
    Root --> JS["js / - Lógica de Negócio"]
    Root --> PHP["php / - Backend Microservices"]
    Root --> Src["src / - Código Fonte"]

    Docs --> Philo[FILOSOFIA_ZEDECKS.md]
    Docs --> Release[RELEASE_NOTES.md]
    Lab --> Demo[demo-notification.html]
    Lab --> Scratch["scratch / - Dev Tools"]
```

### 📦 Estrutura de Diretórios
```text
📦 Zedecks-IT
 ┣ 📂 assets/       # Branding e assets visuais (Imagens, CSS)
 ┣ 📂 dist/         # Output otimizado (Tailwind compilado)
 ┣ 📂 docs/         # Documentação e Histórico
 ┃ ┣ 📜 FILOSOFIA_ZEDECKS.md
 ┃ ┗ 📜 RELEASE_NOTES.md
 ┣ 📂 js/           # Motores de Movimento e Interações (GSAP Core)
 ┣ 📂 lab/          # Laboratório e Demos Técnicas
 ┃ ┣ 📜 demo-notification.html
 ┃ ┗ 📂 scratch/    # Scripts e ferramentas de desenvolvimento
 ┣ 📂 php/          # Backend de Micro-Serviços (SMTP/Mail)
 ┣ 📂 scripts/      # Scripts de build e utilitários de sistema
 ┣ 📂 src/          # Códigos fonte originais (JS/CSS base)
 ┣ 📜 index.html    # A Base do Ecossistema (Produção)
 ┣ 📜 hosting.html  # Landing Page de Hosting
 ┣ 📜 portfolio.html # Galeria de Projectos
 ┣ 📜 sobre-nos.html # Identidade Corporativa
 ┣ 📜 solucoes.html  # Portfólio de Serviços
 ┣ 📜 package.json  # Gestão de dependências
 ┗ 📜 README.md     # Este Centro de Comando
```

---

<div align="center">
  <i>"Inovação Elevada, Parcerias Sólidas."</i> <br>
  <br>
  <b>© 2026 Zedecks IT. Todos os direitos reservados.</b>
</div>
