# MFE Enterprise — React Micro Frontend Monorepo

A production-grade Micro Frontend architecture demo using React 19, Vite Module Federation, TypeScript, pnpm workspace, and Turborepo.

---

## Architecture Overview

```
Shell (host) :3000
├── loads Auth remote   :3001  →  /auth/*
├── loads Product remote :3002  →  /products/*
└── loads Cart remote   :3003  →  /cart/*
```

The Shell app is the host/container. It lazy-loads three independent remote apps via **Vite Module Federation** (`@originjs/vite-plugin-federation`). Each remote app can also run fully standalone.

---

## Project Structure

```
mfe/
├── apps/
│   ├── shell/        # Host container, port 3000
│   ├── auth/         # Auth remote, port 3001
│   ├── product/      # Product remote, port 3002
│   └── cart/         # Cart remote, port 3003
│
├── packages/
│   ├── ui/           # Shared component library (Button, Card, Input, Modal)
│   ├── shared/       # Event bus, API client, hooks, stores
│   ├── types/        # Shared TypeScript types/interfaces
│   └── config/       # Shared ESLint, Tailwind, TypeScript configs
│
├── package.json      # Root workspace (pnpm + Turborepo scripts)
├── pnpm-workspace.yaml
└── turbo.json
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript |
| Build tool | Vite 5 |
| Federation | @originjs/vite-plugin-federation |
| Monorepo | pnpm workspace + Turborepo |
| Routing | React Router DOM v6 |
| State | Zustand v5 |
| Styling | TailwindCSS v3 |
| Linting | ESLint 9 + Prettier |

---

## Prerequisites

- Node.js >= 20
- pnpm >= 9

```bash
npm install -g pnpm@9
```

---

## Installation

```bash
git clone <repo-url>
cd mfe
pnpm install
```

---

## Running the Project

### MFE mode (recommended — all apps working together)

This is the correct way to run the full micro frontend system:

```bash
pnpm dev:mfe
```

What this does internally:

1. Builds all three remotes (auth, product, cart) via `tsc && vite build`
2. Starts `vite preview` for each remote (serves built assets)
3. Starts `vite dev` for the shell (hot-reload development)

> **Important:** Remotes must be served via `vite preview` (not `vite dev`) because Module Federation loads `remoteEntry.js` from the built `/assets/` folder. The Vite dev server returns the SPA `index.html` fallback for any unknown path, which breaks federation loading.

### Standalone mode (per-app development)

Each app can run independently without the others:

```bash
# In separate terminals:
pnpm --filter=./apps/auth dev      # :3001
pnpm --filter=./apps/product dev   # :3002
pnpm --filter=./apps/cart dev      # :3003
pnpm --filter=./apps/shell dev     # :3000
```

In standalone mode, each app renders its own routes directly without the shell layout.

### All apps in parallel (not for federation testing)

```bash
pnpm dev
```

Uses Turborepo to run all `dev` scripts in parallel. Good for checking individual apps, but shell cannot load remotes from dev servers.

---

## Building

Build all apps:

```bash
pnpm build
```

Build only remotes (useful before running shell dev):

```bash
pnpm build:remotes
```

Preview all built apps:

```bash
pnpm preview
```

---

## Environment Variables

Each app reads environment variables from `.env.development` and `.env.production`.

Shell app remote URLs (`apps/shell/.env.development`):

```env
VITE_AUTH_URL=http://localhost:3001
VITE_PRODUCT_URL=http://localhost:3002
VITE_CART_URL=http://localhost:3003
```

Shell app remote URLs (`apps/shell/.env.production`):

```env
VITE_AUTH_URL=https://auth.yourdomain.com
VITE_PRODUCT_URL=https://product.yourdomain.com
VITE_CART_URL=https://cart.yourdomain.com
```

Remote entry paths are always resolved as `{URL}/assets/remoteEntry.js`.

---

## Inter-App Communication

Cross-MFE communication is implemented via a typed **CustomEvent bus** in `packages/shared/src/events/eventBus.ts`.

```typescript
// Emit from Product app
eventBus.emit('cart:add', { productId: '1', name: 'T-Shirt', price: 29.99, quantity: 1 });

// Listen in Cart app or Shell
eventBus.on('cart:add', (item) => { /* update store */ });
```

Event types are defined in `packages/types/src/events.ts` as `MfeEventMap`, providing end-to-end type safety across all MFE boundaries.

Supported events:

| Event | Payload | Direction |
|---|---|---|
| `cart:add` | CartItem | Product → Cart |
| `cart:remove` | `{ productId }` | Cart internal |
| `cart:clear` | — | Cart internal |
| `cart:updated` | CartState | Cart → Shell |
| `auth:login` | User | Auth → Shell |
| `auth:logout` | — | Auth → Shell |

---

## Shared Packages

### `@mfe/ui`

Reusable UI components with TailwindCSS:

- `Button` — variants: primary, secondary, danger, ghost
- `Card` — container with optional header/footer
- `Input` — controlled input with label and error state
- `Modal` — accessible modal with backdrop

```tsx
import { Button, Card } from '@mfe/ui';
```

### `@mfe/shared`

Utilities shared across all apps:

- `eventBus` — typed CustomEvent bus
- `apiClient` — fetch wrapper with error handling
- `useDebounce`, `useLocalStorage` — common hooks

### `@mfe/types`

TypeScript interfaces: `User`, `Product`, `CartItem`, `CartState`, `MfeEventMap`, `ApiResponse<T>`.

### `@mfe/config`

Shared config files:

- `tailwind/base.ts` — base Tailwind configuration
- `eslint/` — shared ESLint rules
- `tsconfig/` — base TypeScript configurations

---

## Architecture Decisions

### Bootstrap pattern

Every remote's `main.tsx` only contains:

```typescript
import('./bootstrap');
```

This defers module evaluation and prevents the "Shared module not available for eager consumption" error from Module Federation's synchronous loading requirement.

### Singleton shared dependencies

All shared deps (react, react-dom, react-router-dom, zustand) are configured with `singleton: true` in both host and remotes. This ensures a single React instance across all apps, which is required for hooks, context, and Router to work correctly across MFE boundaries.

### Business-domain folder structure

Each app organizes code by business domain rather than technical type:

```
src/
├── features/
│   └── cart/
│       ├── components/
│       ├── hooks/
│       ├── store.ts
│       └── api.ts
└── routes/
    └── CartRoutes.tsx
```

This makes each app a self-contained vertical slice.

### Turborepo caching

Build artifacts are cached by Turborepo. Outputs configured: `dist/**`, `.turbo`. The `build` task depends on `^build` so packages always build before apps. The `dev` task is `persistent: true, cache: false` since it's a long-running watch process.

---

## Common Pitfalls

**Shell shows "fail to load module" when navigating to remote routes**

Cause: Running remotes with `vite dev` instead of `vite preview`. The dev server serves `index.html` for any path, so `/assets/remoteEntry.js` returns HTML instead of JavaScript.

Fix: Always use `pnpm dev:mfe` for federated development, not `pnpm dev`.

---

**"Shared module not available for eager consumption"**

Cause: Importing directly in `main.tsx` instead of using the async bootstrap pattern.

Fix: `main.tsx` must only contain `import('./bootstrap')`. All actual app code goes in `bootstrap.tsx`.

---

**Duplicate React instance / hooks error across MFE boundary**

Cause: `singleton: true` missing in vite federation config, or mismatched React versions.

Fix: Ensure all apps declare `singleton: true` for react and react-dom in their federation `shared` config, and that all apps use the same React major version.

---

**TypeScript error: `singleton` does not exist in `SharedConfig`**

Cause: The plugin's bundled types have `singleton` commented out in v1.4.1.

Fix: Define a local `FedShared` type and cast: `shared: sharedDeps as Parameters<typeof federation>[0]['shared']`.

---

**TailwindCSS not applied in remote components rendered inside shell**

Cause: Each app builds its own CSS bundle. When the shell renders a remote component, the remote's CSS may not be injected.

Fix: The shell's Tailwind content path should include remote source files, or shared UI components should be included in the shell's own Tailwind scan path.

---

## Production Deployment Strategy

### Deployment model

Each app is an independent static build deployable to any CDN or static host (Vercel, Netlify, S3 + CloudFront, etc.).

```
CDN:
├── auth.yourdomain.com/     → apps/auth/dist/
├── product.yourdomain.com/  → apps/product/dist/
├── cart.yourdomain.com/     → apps/cart/dist/
└── app.yourdomain.com/      → apps/shell/dist/
```

### Deploy steps

1. Set production environment variables in CI
2. Run `pnpm build` — Turborepo builds all apps with caching
3. Deploy each `apps/*/dist/` folder to its CDN origin
4. Update shell's `VITE_*_URL` env vars to point to production CDN URLs
5. Rebuild and redeploy shell

### Independent deployments

Each remote can be updated and redeployed independently without touching the shell. The shell resolves `remoteEntry.js` at runtime, so new remote builds are picked up on the next page load.

### Cache headers recommendation

| Path | Cache |
|---|---|
| `/assets/*.js` (hashed) | `immutable, max-age=31536000` |
| `/assets/remoteEntry.js` | `no-cache` (always fetch latest) |
| `/index.html` | `no-cache` |

`remoteEntry.js` must not be long-cached because it is the manifest that maps exposed module names to hashed chunk filenames.

---

## Scripts Reference

| Script | Description |
|---|---|
| `pnpm dev:mfe` | Build remotes → preview remotes → dev shell (full MFE mode) |
| `pnpm dev` | Start all apps in standalone dev mode (parallel) |
| `pnpm build` | Build all apps via Turborepo |
| `pnpm build:remotes` | Build only auth, product, cart |
| `pnpm preview` | Preview all built apps |
| `pnpm lint` | Run ESLint across all apps |
| `pnpm type-check` | Run TypeScript type checking across all apps |
| `pnpm format` | Format all files with Prettier |
| `pnpm clean` | Remove all dist and .turbo cache folders |
