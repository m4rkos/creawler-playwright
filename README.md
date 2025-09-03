# 🕷️ creawler-playwright"

Automação leve e modular com Playwright para raspagem de dados estruturados.  
Projeto desenvolvido em TypeScript com suporte a aliases (`@/`) e build limpo via `tsc`.

---

## 🚀 Funcionalidades

- 🔍 Crawlers independentes organizados em módulos (`/crawlers`)
- 🔧 Utilitários reutilizáveis (`/utils`)
- 📦 Armazenamento local dos dados (`/data`)
- 🎯 Uso de `@/` como alias para facilitar imports
- 🛠 Script de pós-build (`fix-aliases.mjs`) para corrigir caminhos no `dist/`
- ✅ Pronto para execução via Node.js ou integração com agendadores (cron, CI/CD, etc.)

---

## 📁 Estrutura

```
crawler_agent/
├── src/
│   ├── crawlers/
│   │   └── hackernews.ts
│   ├── utils/
│   │   └── file.ts
│   ├── data/
│   └── index.ts
├── dist/                  ← gerado pelo build
├── fix-aliases.mjs       ← pós-processamento dos imports
├── tsconfig.json
└── package.json
```

---

## ⚙️ Como rodar

### 🔧 Instalar dependências

```bash
npm install
```

### 🧪 Rodar em dev (TypeScript com alias)

```bash
npm run dev
```

> Usa `tsx` para rodar direto o `src/index.ts`.

### 🏗️ Gerar build para produção

```bash
npm run build
```

> Compila com `tsc` e ajusta os imports no `dist/`.

### ▶️ Rodar o build

```bash
npm run start
```

---

## 📦 Exemplo de crawler: Hacker News

O módulo `hackernews.ts` faz scraping da [Hacker News](https://news.ycombinator.com) e salva os títulos + links em:

```/data/hackernews.json```

---

## 📜 Scripts úteis

```json
"scripts": {
  "dev": "tsx src/index.ts",
  "build": "tsc && node fix-aliases.mjs",
  "start": "node dist/index.js"
}
```

---

## ✅ Requisitos

- Node.js 18+
- npm
- `tsc` e `tsx` instalados como dev-deps

---

## 📌 TODO (próximos passos)

- [ ] Adicionar novos crawlers (Amazon, Reddit, etc.)
- [ ] Suporte a CLI (`node dist/index.js --target hackernews`)
- [ ] Agendamento via `node-cron`
- [ ] Upload automático dos resultados para S3

---

## 📄 Licença

MIT — use à vontade!


#### author: **Marcos Eduatrdo**