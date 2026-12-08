# mise

Kitchen notes for this repo: how to ready a worktree and what proves a change.

## Install

Node and pnpm must match `engines` in `package.json` (Node `^24.11.0`, pnpm `12.26.0`).
The machine default Node (26) and pnpm (10) fail the engine check. Use:

```sh
export PATH="$HOME/.local/share/mise/installs/node/24.11.1/bin:$PATH"
COREPACK_ENABLE_STRICT=0 ~/.local/share/mise/installs/pnpm/12.26.0/pnpm install --frozen-lockfile
```

Run every later `pnpm` command the same way. There is no git pre-commit hook.

## Services

none: CI runs static checks only (typecheck, biome). No DB or cache is reachable in the checks.

## Check

`pnpm -r run typecheck` and `pnpm -r exec biome check`. CI (`.github/workflows/ci.yaml`) also pins pnpm via `pnpm/action-setup` and asserts `pnpm --version` equals `engines.pnpm` and the Dockerfiles' `pnpm@` pin.

## Gate

```sh
COREPACK_ENABLE_STRICT=0 ~/.local/share/mise/installs/pnpm/12.26.0/pnpm -r exec biome check
COREPACK_ENABLE_STRICT=0 ~/.local/share/mise/installs/pnpm/12.26.0/pnpm -r run typecheck
```

Both must exit 0. Known benign output: a biome schema-version warning and one optional-chain warning in `apps/server/src/websocket/game-session-manager.ts`.

## Standards

.github/copilot-instructions.md - project structure, TS style, payload-object and named-function rules, Zod validation, pitfalls
