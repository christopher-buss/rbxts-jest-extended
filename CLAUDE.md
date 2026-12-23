# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with
code in this repository.

## Project

roblox-ts port of
[jest-extended](https://github.com/jest-community/jest-extended). TypeScript
compiled to Luau via `rbxtsc`. Reference implementation at
`reference/jest-extended/`.

## Commands

| Task             | Command          |
| ---------------- | ---------------- |
| Build (lib)      | `pnpm build`     |
| Build (dev/test) | `pnpm dev:build` |
| Watch            | `pnpm watch`     |
| Lint             | `pnpm lint`      |
| Typecheck        | `pnpm typecheck` |
| Test             | `pnpm test`      |
| Rojo serve       | `pnpm serve`     |

Tests run with `@isentinel/jest-roblox`. Locally they use the `studio-cli`
backend: a hidden Roblox Studio, which must be installed and logged in. CI uses
`--backend r-engine`, an emulated engine that mise installs. To test on Roblox
servers, use `--backend open-cloud`, which needs `ROBLOX_OPEN_CLOUD_API_KEY`,
`ROBLOX_UNIVERSE_ID` and `ROBLOX_PLACE_ID`.

## Architecture

- `src/matchers/` — matcher implementations (each matcher = separate file)
- `src/index.ts` — re-exports all matchers
- `test/` — Luau test config and setup files for jest-roblox
- `include/` — roblox-ts runtime (Promise.lua, RuntimeLib.lua)
- `reference/jest-extended/` — upstream jest-extended submodule for reference

**TypeScript configs:**

- `tsconfig.json` — shared options and references to the configs below, which
  `pnpm typecheck` checks
- `tsconfig.lib.json` — library build, without specs and type tests
- `tsconfig.spec.json` — dev and test build, without type tests
- `tsconfig.typetest.json` — type tests only, checked with TypeScript 7
- `tsconfig.node.json` — Node.js scripts and config files

**Build pipeline:** TypeScript → `rbxtsc` → Luau (`dist/` for lib, `out/` for
dev) → Rojo syncs to Roblox

**Two Rojo projects:**

- `default.project.json` — library build (serves `dist/`)
- `test.project.json` — test build (serves `out/` into ReplicatedStorage)

## Testing

Tests use `@rbxts/jest-globals` (`describe`, `expect`, `it`). Test files are
`*.spec.ts` in `src/`. `pnpm test` compiles first (`pretest`), then the CLI
builds the place and runs it. To pass a value of the wrong type on purpose, use
`fromAny` from `@rbxts/jest-utils`.

Type tests are `*.spec-d.ts` files beside the matchers. `pnpm test` checks them
with `@typescript/native` (TypeScript 7), and `rbxtsc` does not compile them.
Use `expectTypeOf` from `@rbxts/jest-utils/type-testing`, or `@ts-expect-error`
for a call that must not compile. `pnpm test --typecheckOnly` runs only the type
tests.

## Tooling

- **pnpm** — package manager
- **ESLint** — linting + formatting (no Prettier), auto-fixes on save and
  pre-commit
- **hk** — pre-commit runs lint fix + typecheck (`hk.pkl`). Run
  `hk install --mise` once after `mise install`
- **mise** — manages Node.js, pnpm, hk and Rojo versions
