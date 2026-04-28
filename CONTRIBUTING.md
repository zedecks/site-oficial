# Guia de Contribuição Interna — Zedecks IT

Este documento define os padrões de desenvolvimento para os membros da equipa técnica e parceiros autorizados da **Zedecks IT**. Como este é um ecossistema de **Código Fechado**, todos os contributos devem seguir rigorosamente os protocolos internos e o **Dogma de Versionamento**.

## 🔢 O Dogma de Versionamento (vZ.Y.X)

O projeto segue um sistema de versionamento proprietário que deve ser respeitado em todos os Pull Requests.

*   **Z (Versão):** Grande lançamento.
*   **Y (Nível):** Novas funcionalidades significativas.
*   **X (Patch):** Correções diárias, pequenos ajustes visuais ou de texto.

**Regra de Overflow:**
* Quando `X = 10` → `Y += 1` e `X = 0`.
* Quando `Y = 10` → `Z += 1` e `Y = 0`.

### Taxonomia de Commits (Obrigatória)
Cada commit e entrada nas notas de lançamento deve usar exclusivamente estes ícones:

- ✨ **Adicionado:** Novas funcionalidades ou secções.
- 🚀 **Melhorado:** Otimizações de performance ou UX.
- 🔄 **Alterado:** Refatorações ou mudanças estruturais.
- 🔧 **Corrigido:** Resolução de bugs ou erros técnicos.
- 🗑️ **Removido:** Eliminação de código obsoleto.

## 🛠️ Como Começar

### 1. Ambiente Local
1. Obtém acesso autorizado ao repositório privado.
2. Clona o repositório: `git clone https://github.com/zedecksit/zedecksit.git`
3. Instala as dependências (para o Tailwind CSS): `npm install`
4. Inicia o compilador em modo watch: `npm run dev` (ou o script correspondente).

### 2. Estilo de Código
* **HTML:** Usa HTML5 semântico e mantém as classes Tailwind organizadas.
* **JS:** Mantém a lógica Vanilla, evita frameworks pesados e encapsula variáveis para evitar conflitos globais (usa blocos `{}`).
* **Animações:** Usa GSAP 3 para qualquer interatividade complexa.

## 📬 Submeter um Pull Request (PR)

1. Cria uma branch para a tua funcionalidade: `git checkout -b feature/minha-melhoria`
2. Garante que a tua alteração está documentada no `RELEASE_NOTES.md` sob o patch seguinte (**vZ.Y.X+1**).
3. Faz commit das tuas alterações usando a taxonomia correta.
4. Faz push para a branch: `git push origin feature/minha-melhoria`
5. Abre um Pull Request com uma descrição clara do que foi alterado e o impacto esperado.

## ⚖️ Licença
Ao contribuir para este repositório, concordas que os teus contributos serão licenciados sob a mesma licença do projeto (MIT).

---

*v0.3 - Mantido pela Equipa Core da Zedecks IT*
