# 📜 Registro de Lançamentos (Release Notes) - Zedecks IT

Este ficheiro regista a evolução diária do ecossistema digital da Zedecks IT.

---
> [!NOTE]
> **Próxima Versão prevista:** v0.0.3 (Amanhã)

---

## 🚀 [v0.0.2] - 2026-04-11 (Bandeira: Patch)

### 🛡️ Reforço Estrutural e Persistência
- **Re-limpeza da Raiz:** Executada a re-organização definitiva para garantir que `/scripts` e `/php` sejam persistentes.
- **Correção de Bugs Críticos:**
  - Restaurada a integridade do `js/app_motion.js` após corrupção acidental durante a edição.
  - Sincronizados todos os utilitários de build para operarem de forma relativa à nova estrutura.
- **Validação de Fluxo:** Confirmada a comunicação entre o frontend e os scripts de automação.

---

## 🚀 [v0.0.1] - 2026-04-11 (Bandeira: Patch)

### 🧹 Limpeza e Organização Profunda
- **Reestruturação de Pastas:**
  - Criada a pasta `/scripts` para ferramentas de build e automação.
  - Criada a pasta `/php` para scripts de backend.
  - Movidos `sync_layout.js` e `inject_gsap.js` para `/scripts`.
  - Movido `process_mail.php` para `/php`.
- **Otimização de Ficheiros:**
  - Removidos ficheiros redundantes e órfãos em `js/` (`animations.js`, `dashboard.js`, `sync_layout.js`).
  - Atualizadas todas as referências internas para os novos caminhos.
- **Documentação:**
  - Início do sistema de `Release Notes`.
  - Preparação para a nova identidade do `README.md`.

---
