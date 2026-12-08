# Game Hub

Cổng cyber punch vào các game bài (Bài Cào, Bài Tiến Lên, …). Phase 1: hub link ra từng site GitHub Pages riêng. Sau này các game sẽ được tích hợp vào repo này.

**Stack:** React + Vite + TypeScript

**Live:** https://nguyennhatquang2507.github.io/game-hub/

**Agent context:** [`docs/CONTEXT.md`](docs/CONTEXT.md) — living project brief. Cursor rules/skills in [`.cursor/`](.cursor/).

## Dev

```bash
npm install
npm run dev
```

Dev: http://localhost:5173/ (base `/`). Production / Pages: base `/game-hub/`.

```bash
npm run build
npm run preview
```

## Deploy (GitHub Pages)

Push lên `main` sẽ chạy workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. `npm ci` → `npm run build`
2. Deploy thư mục `dist/` lên GitHub Pages

**Một lần trên repo:** Settings → Pages → Source = **GitHub Actions**.

`vite.config.ts` dùng `base: '/game-hub/'` cho đúng path trên `*.github.io/game-hub/`.
