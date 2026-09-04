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

## 🌐 Conexões com Outros Repositórios

* **Open Source:** O site institucional inclui links e referências direcionando para a vitrine [`opensource`](https://github.com/zedecks/opensource).
* **Subdomínios:** O subdomínio `zncreative-studio` reside como submódulo Git isolado dentro de `site-oficial/zncreative-studio/`.
