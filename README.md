# Interview Assistant Monorepo Scaffold

This repository now contains a production-oriented scaffold for a phased Interview Assistant build:

- `apps/extension`: Chrome MV3 extension shell (background, content overlay, popup)
- `apps/web`: standalone web app shell
- `packages/core`: shared logic layer (session + display mode policy)
- `packages/types`: canonical contracts
- `packages/storage`, `packages/i18n`, `packages/ui`: shared package stubs

## Quick start

```bash
pnpm install
pnpm typecheck
pnpm build
```

## Notes

- Screen-share invisibility is not guaranteed from browser overlays.
- Safe mode defaults to detached-window behavior in shared core logic.
