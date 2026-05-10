# Beautifier: CodeFormatter Pro / LimpaCódigo Online

Front-end estático para formatação local de código (JSON, JavaScript, HTML, CSS e texto).

## Objetivo

Processar e formatar código no navegador, sem backend e sem envio de conteúdo para servidor.

## Stack

- HTML + CSS + JavaScript (vanilla)
- Vitest (unit/integration)
- Playwright (smoke/e2e)

## Desenvolvimento

```bash
npm install
npm run dev
```

Abra: `http://127.0.0.1:5500`

## Testes

```bash
npm run test:unit
npm run test:smoke
npm run test:e2e
npm run test:all
```

## Qualidade

```bash
npm run lint
npm run format:check
```

## Publicação

Pode ser publicado em GitHub Pages, Netlify, Vercel ou Cloudflare Pages.

## Segurança

- Processamento local no navegador.
- Sem `eval`.
- AdSense condicionado a consentimento.

## Compliance

Links institucionais:

- `privacy.html`
- `terms.html`
- `cookies.html`
- `SECURITY.md`
