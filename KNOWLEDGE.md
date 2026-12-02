# KNOWLEDGE — ZEDECK Site Oficial

> Relação com design-system, política de isolamento e conexões institucionais.

---

## 🎨 Consumo do Design System

* **Primeiro Consumidor Real:** O `site-oficial` atua como a validação prática dos tokens do `@zedecks/design-tokens` antes da expansão para o `dashboard`.
* **Regra de Cores e Tipografia:** Proibido hardcoding de cores ou espaçamentos fora dos tokens oficiais da marca.

---

## 🛡️ Isolamento por Raio de Explosão (Regra R4)

* **Segregação Total do Dashboard:** O `site-oficial` e o `dashboard` nunca compartilham repositório, servidor de aplicação ou segredos de ambiente.
* **Superfície Pública:** Código 100% público-facing; não armazena credenciais corporativas ou dados sensíveis de clientes.

---

## 🌐 Conexões e Deploy

* **Open Source:** O site institucional inclui uma secção dedicada direcionando para [`opensource.zedecks.com`](https://opensource.zedecks.com).
* **Subdomínios:** O projeto `zncreative-studio` é mantido localmente em `zncreative-studio/` (ignorado no `.gitignore` do `site-oficial` para não bloquear o deploy estático) e publicado em [`zncreative.zedecks.com`](https://zncreative.zedecks.com).
* **Deploy Estático (GitHub Pages):** Repositório privado publicado diretamente a partir da branch `main` com `.nojekyll` na raiz e `dist/output.css` rastreado.
