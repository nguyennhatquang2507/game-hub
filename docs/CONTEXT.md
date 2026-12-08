# Game Hub — Project Context

Living source of truth. Agent updates this file **before coding** when scope/design changes; wait for user OK, then implement.

## Product

- Hub catalog game theo thể loại (phase 1: thẻ link ra site riêng; sau này nhúng game vào hub).
- Live: https://nguyennhatquang2507.github.io/game-hub/
- Repo: https://github.com/nguyennhatquang2507/game-hub
- **Hoàn toàn không có BE** — chỉ web tĩnh (static). Không API server, không database, không auth server.

## Stack

- React 19 + Vite 8 + TypeScript (strict)
- CSS Modules + CSS variables (no UI library)
- Deploy: GitHub Actions → GitHub Pages (static hosting)
- `vite.config.ts` → `base` theo mode: `'/'` (dev) · `'/game-hub/'` (production / `vite build`)
- Local: `npm run dev` → http://localhost:5173/
- GitHub Actions `npm run build` dùng production mode → base `/game-hub/` tự đúng cho Pages

## Architecture constraint — static only

- **100% static frontend.** Không backend, không serverless API, không DB.
- Host: GitHub Pages (file tĩnh sau `vite build`).
- Mọi tính năng sau này phải chạy được trong trình duyệt + static hosting (hoặc peer), không phụ thuộc BE riêng.

## Multiplayer (tương lai)

- Không có game server trung tâm (vì không có BE).
- Chơi nhiều người sau này dùng **WebRTC peer-to-peer** (data channel / peer connection).
- Signaling (nếu cần) cũng phải theo hướng không dựng BE riêng — chốt chi tiết khi làm.
- **Hiện tại chưa làm** — không implement WebRTC / room cho đến khi user yêu cầu rõ.
- Khi làm: cập nhật CONTEXT rồi mới code.

## Phase

- **Phase 1 (now):** sticky header + search + catalog thẻ theo nhóm (static)
- **Later:** integrate Bài Cào / Bài Tiến Lên into this repo (internal routes)
- **Later:** multiplayer peer qua WebRTC

## Chrome — sticky header

- Header **cố định** (sticky/fixed) trên mọi scroll.
- **Một hàng:** brand **Game Hub** trái · ô tìm kiếm full phần còn lại bên phải (`flex`, search `flex: 1`).
- Brand không wrap/shrink; search chiếm hết chiều ngang còn lại.
- Content catalog cuộn bên dưới; không bị header che (padding + safe-area).

## Chrome — footer

- Footer **cố định** (sticky/fixed) dưới đáy, giống header.
- Copy nhỏ (plain text, không link): `© 2026 Made with ❤️ by nguyennhatquang2507.`
- Catalog không bị footer che (padding-bottom = chiều cao footer + safe-area).
- Tôn trọng `env(safe-area-inset-bottom)` trên mobile.

## Search

- Filter **theo tên game** realtime khi user gõ (case-insensitive; nên normalize bỏ dấu VN nếu dễ).
- Chỉ hiện game khớp query; **ẩn cả section thể loại** nếu không còn game nào trong nhóm.
- Query rỗng → hiện full catalog.
- Empty state ngắn khi không có kết quả (vd. “Không tìm thấy game”).

## Catalog UX

Scroll: catalog theo nhóm thể loại (header không cuộn theo).

```
Poker game
[Bài Tiến Lên] [Bài Cào]
[Xì Dách]
-------------------------------
Board game
[Cờ Cá Ngựa] [Lô Tô]
[Cờ Tỷ Phú] [Domino]
-------------------------------
...
```

- Mỗi game = **thẻ hình chữ nhật ngang** gồm:
  1. **Icon** trái (ảnh/SVG, **nền trong suốt**)
  2. Cột phải: **Tên** + **Description** ngắn (1–2 dòng) + optional **“Sắp ra mắt”**
- Layout thẻ: `flex` row (icon | text), không dùng `aspect-ratio: 1`.
- Grid responsive:
  - **Phone:** 2 thẻ / hàng
  - **Laptop / máy tính** (`min-width: 768px`): **4 thẻ / hàng**, thẻ nhỏ hơn phone
- Thêm game thì cuộn xuống.
- Thể loại xếp dọc; giữa nhóm có đường phân cách ngang neon.
- `live` → thẻ bấm được, mở tab mới (`target="_blank"`, `rel="noopener noreferrer"`).
- `coming-soon` → thẻ **disabled**, label **“Sắp ra mắt”** (không link).

## Games data — JSON list

- Nguồn chính: **`src/data/games.json`** — một file JSON (danh sách), không hard-code UI.
- `src/data/games.ts` chỉ import JSON + type + helper (group/filter); không nhân đôi data.

Shape đề xuất:

```json
{
  "categories": [
    { "id": "poker", "name": "Poker game", "order": 1 },
    { "id": "board", "name": "Board game", "order": 2 },
    { "id": "party", "name": "Party game", "order": 3 },
    { "id": "arcade", "name": "Arcade", "order": 4 }
  ],
  "games": [
    {
      "id": "bai-tien-len",
      "name": "Bài Tiến Lên",
      "categoryId": "poker",
      "status": "live",
      "href": "https://nguyennhatquang2507.github.io/bai-tien-len/",
      "description": "Tiến lên miền Nam — đánh bài chiến thuật.",
      "icon": "icons/bai-tien-len.svg"
    }
  ]
}
```

Types:

```ts
type GameStatus = 'live' | 'coming-soon'
type GameCategory = { id: string; name: string; order: number }
type GameEntry = {
  id: string
  name: string
  categoryId: string
  status: GameStatus
  description: string
  icon: string          // path under public/, SVG nền trong suốt
  href?: string         // required when live
}
```

Icons: `public/icons/*.svg` (transparent), map theo `game.icon`.

Seed games (live + coming-soon — chi tiết trong `games.json`):

### Poker game
Tiến Lên, Bài Cào (**live**); Xì Dách, **Xì Tố**, **Uno**, Phỏm, Mậu Binh, Liêng

### Board game
Cá Ngựa, Lô Tô, Tỷ Phú, Domino, **Cờ Vua**, **Cờ Tướng**, **Cờ Ca Rô**, **Cờ Vây**, Ô Ăn Quan, Cờ Đam

### Party game
Ma Sói, Ai Là Triệu Phú, Bầu Cua, Nối Từ, Đoán Hình

### Arcade
Rắn Săn Mồi, Flappy, Xếp Gạch, Phá Gạch, Đào Vàng, Bóng Rổ

Thêm game/thể loại = sửa `games.json` + icon SVG trong `public/icons/`.

## Structure

```
src/
  data/games.json        # source of truth list
  data/games.ts          # types + import + filter/group helpers
  pages/HubPage.tsx (+ HubPage.module.css)
  styles/tokens.css
  App.tsx, main.tsx, index.css
public/icons/*.svg       # game icons (transparent)
.github/workflows/deploy.yml
docs/CONTEXT.md
.cursor/rules/
.cursor/skills/
```

## Favicon

- `public/favicon.svg`: monogram chữ **Q** (liên quan brand/tác giả Quang) trên nền đen, neon cyan + magenta.
- Đọc kép cố ý: vừa là **Q**, vừa giống **mũi tên/phi tiêu phóng vào tâm bia** → gợi trang web trò chơi.
- Giữ motif này nếu chỉnh favicon sau; không thay bằng icon generic.

## Design — cyber punch

- Black void bg, neon cyan `#00f0ff` + magenta `#ff2d95` (+ lime accent)
- Font **một family duy nhất** toàn site (không mix nhiều font):
  - **Oxanium** (Google Fonts) — webfont để render ổn định trên OS/browser khác nhau
  - Fallback chỉ khi font chưa load: `sans-serif` (không dùng stack system Inter/Roboto/Arial làm brand)
  - Một token CSS: `--font-ui: 'Oxanium', sans-serif` dùng cho brand, heading, thẻ, search, footer, mọi text
  - Không thêm font thứ hai trừ khi user yêu cầu rõ
- Tokens: `src/styles/tokens.css`
- Sticky header: Game Hub + search, khớp vibe neon
- Catalog: category heading + **horizontal rectangle** card grid (icon trái + text phải); live glow; coming-soon muted + “Sắp ra mắt”
- **Bo góc toàn UI:** token `--radius` dùng cho thẻ game, ô search/input, button và control tương tự — không để góc vuông cứng
- Motion nhẹ: cards stagger / press pulse (không làm mất cảm giác mobile)
- Avoid generic purple/indigo AI look

## Layout — mobile-first

- **Primary target:** phone (portrait). Laptop/desktop secondary but usable.
- CSS mobile-first; enhance with `min-width` breakpoints.
- Touch targets ≥ 44px; square cards + search dễ bấm.
- Prefer `:active` / touch feedback; `:hover` chỉ enhancement.
- Safe areas: `env(safe-area-inset-*)` trên header cố định.
- Content centered + capped max-width; cột thẻ theo breakpoint (2 → 4).
- Avoid hover-only affordances for critical actions.

## Deploy checklist

1. Repo Settings → Pages → Source = GitHub Actions (one-time)
2. Push `main` → workflow build + deploy `dist/`

## Out of scope (phase 1)

- No game logic in-repo
- No complex router / auth
- **Never add a backend** — project stays static-only
- No WebRTC / peer multiplayer yet (planned later — see Multiplayer)
