# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Layout

pnpm workspace (no Turbo/Nx) with two independent apps and no shared packages:

- `apps/api`: NestJS 12 on Express. Read `apps/api/AGENTS.md` before working here; it covers Nest conventions, first-party packages to prefer, and NestJS Observe.
- `apps/web`: React 19 SPA built with Vite, styled with Tailwind 4, routed with React Router and tested with Vitest and React Testing Library.

The api is still the generated starter code. The web app has the login (`/login`) and sign up (`/cadastro`) pages. It does not call the API yet: there is no Vite proxy, no CORS setup in `apps/api/src/main.ts`, and no shared types. The first feature that connects them has to add this.

## Commands

Run from the repo root:

```bash
pnpm install
pnpm dev          # both apps in watch mode (api on :3000 or $PORT, web on Vite's default :5173)
pnpm dev:api      # or dev:web
pnpm build        # or build:api / build:web
pnpm lint         # oxlint in both apps
pnpm test:api     # api unit tests
pnpm test:web     # web unit and component tests
```

`pnpm api <script>` and `pnpm web <script>` run any script of that app:

```bash
pnpm api test:e2e
pnpm api test src/app.controller.spec.ts     # single file
pnpm api test -t "should return"             # by test name
pnpm api test:watch
pnpm api format                              # Prettier, api only
```

Type-checking for the web app happens only in `pnpm build:web` (`tsc -b`), not in lint or dev.

## Frontend conventions (`apps/web`)

**Routing.** Routes are declared in `src/routes.tsx`, one per page, and `src/main.tsx` creates the browser router from them. Import from `react-router`, and link between pages with its `Link` (or the `TextLink` atom), not a plain `<a>`.

**Atomic Design.** Components live in `src/components/`, by level:

- `atoms/`: a single UI element with no dependency on other components (`Button`, `Input`, `Avatar`).
- `molecules/`: a small group of atoms with one purpose (`SearchField`).
- `organisms/`: a complete section of the interface (`Header`, `PostCard`).
- `templates/`: page layout that receives its content through props or `children`, with no real data.
- `pages/` (in `src/pages/`): templates filled with real data. Data fetching belongs here, not in the lower levels.

A component imports only from lower levels, never from a higher one. Before creating a component, check whether an existing one can be reused or composed.

**Tailwind.** Style with utility classes in the JSX. Don't add per-component CSS files, CSS Modules or inline `style` (except for values computed at runtime). Define design tokens (colors, fonts, spacing) in `@theme` in `src/index.css` rather than repeating arbitrary values such as `bg-[#aa3bff]`.

**Colors.** Never write a hex, `rgb()` or other literal color in a class or in JSX. `@theme` has two layers:

- *Palette*: the project colors, from the Figma color styles (`graphite`, `charcoal`, `ash`, `offwhite`, `mint`, `mint-dark`, `petrol`). Each hex is declared only here, once.
- *Roles*: what a color is for (`page`, `surface`, `brand`, `field`, `muted`, …), each pointing to a palette entry with `var()`.

Components use the role names (`bg-surface`, `text-brand`), except `offwhite`, the default text color. For a color that is not in the palette, add it to the palette and give it a role before using it.

**Font sizes.** Use only Tailwind's default scale (`text-xs`, `text-sm`, `text-lg`, …). Don't add `--text-*` tokens or use arbitrary sizes such as `text-[15px]`. When the Figma size is not on the scale, use the closest one, and the smaller one on a tie:

| Figma | Class |
|---|---|
| 12.5px | `text-xs` |
| 15px | `text-sm` |
| 18px | `text-lg` |
| 22px | `text-xl` |
| 31px | `text-3xl` |

**Tests.** Every component has a test beside it (`Button.tsx` and `Button.test.tsx`), and is not finished without one. Cover its essential use: it renders what its props ask for, and its main interaction works (click, typing, submit). Query by role or label and assert on what the user sees, not on Tailwind classes or internal state. Vitest globals are enabled. Render anything that contains a link with `renderWithRouter` from `src/test/renderWithRouter.tsx`.

## REST conventions (`apps/api`)

Every endpoint follows REST principles:

- **Resources**: URIs are plural, kebab-case nouns, with no verbs (`POST /posts`, not `/createPost`). Nest only to show ownership, one level deep (`/posts/:postId/comments`). Model actions as resources when possible (`PUT` and `DELETE /posts/:postId/like`).
- **Methods**: `GET` is safe and never changes state. `PUT` replaces the whole resource and `PATCH` updates part of it. `PUT` and `DELETE` are idempotent.
- **Success codes**: `200` for reads and updates that return a body, `201` with a `Location` header for creation, `204` for no body. Nest answers `200` to `DELETE` by default, so add `@HttpCode(204)`.
- **Error codes**: `400` malformed or invalid input, `401` not authenticated, `403` not allowed, `404` not found, `409` state conflict. Throw Nest's HTTP exceptions so every error has the same shape; never return `200` with an error in the body.
- **Stateless**: each request carries everything needed to process it, credentials included. Keep no client session in server memory.
- **Collections**: filter, sort and paginate with query parameters (`GET /posts?tag=react&sort=-createdAt&page=2&limit=20`). Always paginate collections that can grow, with a maximum `limit`.
- **Representations**: JSON with camelCase fields and ISO 8601 UTC dates. Return explicit response shapes, not persistence entities.
- **Cacheability**: set `Cache-Control` deliberately on `GET` responses, with `private` or `no-store` for user-specific data.

Controllers handle only HTTP concerns (routes, validation, status codes, headers); business rules stay in services.

## Git

Commits in both apps follow [Conventional Commits](https://www.conventionalcommits.org): `<type>(<scope>): <description>`.

- **Types**: `feat`, `fix`, `refactor`, `test`, `docs`, `style` (formatting only), `perf`, `build` (dependencies and tooling), `ci`, `chore`.
- **Scope**: `api` or `web`. Omit it for changes to the root or to the whole workspace.
- **Description**: in English, imperative, lowercase, with no final period (`feat(api): add post comments endpoint`).
- **Breaking changes**: add `!` before the colon and a `BREAKING CHANGE:` footer explaining the change (`feat(api)!: rename post author field`).

Make one logical change per commit. Split work that touches both apps into one commit per app when each stands on its own.

## Differences between the apps

- **Relative imports**: the api uses `nodenext` ESM, so they end in `.js` even for `.ts` files. The web app uses explicit `.ts`/`.tsx` extensions (`./App.tsx`).
- **Formatting**: the api uses semicolons (Prettier: single quotes, trailing commas). The web app has no formatter, and its code omits semicolons.
- **Type syntax**: the web app enables `verbatimModuleSyntax` and `erasableSyntaxOnly`, so use `import type` and avoid enums and constructor parameter properties. The api relies on parameter properties and decorator metadata for dependency injection, so classes injected by type need a regular import, not `import type`.
- **Linting**: the api's oxlint is type-aware and treats floating promises as errors. The web app's is not type-aware.
- **TypeScript**: versions are pinned separately (api 6, web 7).

## API tests

Vitest globals are enabled, so `describe`, `it` and `vi` need no import. Unit tests are `*.spec.ts` beside the code; e2e tests are `*.e2e-spec.ts` in `apps/api/test/` with their own config, and `pnpm test:api` does not run them.
