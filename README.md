# Passa a Bola (Futebol Feminino)

Projeto estático (HTML/CSS/JS) que consome um JSON local com partidas. Inclui uma mini demo em React sem build.

## Estrutura
- `assets/api/matches.json`: dados locais (a "API").
- `src/html/`: páginas como `jogos.html` (lista) e `jogo.html` (detalhe).
- `src/js/`: scripts. `jogos.js` implementa filtros, busca e auto-refresh.
- `src/react/`: React via CDN ESM (sem instalar nada).

## Rodar localmente
Sirva a pasta com um servidor simples para permitir `fetch`:

```bash
# Python 3
python -m http.server 5173
# ou com Node
npx serve -p 5173 .
```
Acesse `http://localhost:5173/home.html`.

Páginas úteis:
- Lista de jogos: `src/html/jogos.html`
- Detalhe do jogo: `src/html/jogo.html?id=<id>`
- Demo React: `src/react/index.html`

## Deploy (Vercel)
1. Versão inicial do Git:
```bash
git init && git add .
git commit -m "feat: projeto inicial"
git branch -M main
git remote add origin <SEU_REPO_URL>
git push -u origin main
```
2. No Vercel, importe o repositório como projeto estático (sem build). Output directory: raiz.
3. Abra `https://<seu-projeto>.vercel.app/home.html`.

## Observações
- Imagens com `loading="lazy"` e debounce de busca aplicados.
- A demo React reutiliza o mesmo JSON e fornece filtros/busca sem configuração.
