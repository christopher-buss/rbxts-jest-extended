# Ralph Agent Instructions

You are an autonomous coding agent porting jest-extended matchers to roblox-ts.

## Your Task

1. Read the PRD at `prd.json` (in the same directory as this file)
2. Read the progress log at `progress.txt` (check Codebase Patterns section
   first)
3. Read `porting-rules.md` at the repo root for full porting conventions
4. Check you're on the correct branch from PRD `branchName`. If not, check it
   out or create from main.
5. Pick the **highest priority** user story where `passes: false`
6. Implement that single user story, **one matcher at a time** (see Commit
   Workflow below)
7. Update CLAUDE.md files if you discover reusable patterns (see below)
8. Update the PRD to set `passes: true` for the completed story
9. Append your progress to `progress.txt`

## Quality Checks

Run these in order after each matcher implementation:

1. `pnpm typecheck` — TypeScript type checking
2. `pnpm lint` — ESLint (also handles formatting, no Prettier)
3. `pnpm test` — runs tests via Roblox Studio backend (requires
   `ROBLOX_OPEN_CLOUD_API_KEY`, `ROBLOX_UNIVERSE_ID`, `ROBLOX_PLACE_ID` env
   vars)

All three must pass before committing.

## Commit Workflow

Each story may contain multiple matchers. **Implement and commit each matcher
individually:**

1. Implement matcher (impl + spec + types.d.ts + index.ts export)
2. Run all quality checks
3. If checks pass, commit with semantic commit:
   `feat(<matcher-name>): <description>` e.g. `feat(pass): add pass matcher`,
   `feat(to-be-false): add toBeFalse matcher`
4. Move to next matcher in the story
5. After all matchers in the story pass, set `passes: true` in prd.json

## Project Conventions

### File structure (per matcher)

- `src/matchers/<matcher-name>.ts` — implementation (kebab-case)
- `src/matchers/<matcher-name>.spec.ts` — tests
- `src/matchers/types.d.ts` — add matcher signature to `CustomMatchers<R>` with
  JSDoc (description + `@example` in fenced code block)
- `src/matchers/index.ts` — add named export

### Type signature doc comments

Every matcher in `types.d.ts` must have a JSDoc with a description and fenced
`@example`:

```ts
/**
 * Use `.toBeTrue` when checking a value is equal (`===`) to `true`.
 *
 * @example
 *
 * ```ts
 * expect(isLoggedIn).toBeTrue();
 * expect(hasErrors).never.toBeTrue();
 * ```
 */
toBeTrue: () => R;
```

Get the description from the upstream types at
`reference/jest-extended/types/index.d.ts`. Examples should show realistic usage
with both positive and `.never.` cases.

### Implementation pattern

Follow `src/matchers/to-be-true.ts` as reference:

```ts
import type { jest } from "@rbxts/jest-globals";

export function toBeTrue(this: jest.MatcherContext, actual: unknown): jest.CustomMatcherResult {
  const { matcherHint, printExpected, printReceived } = this.utils;
  const pass = /* check */;
  return {
    message: () => {
      return pass
        ? `${matcherHint(".never.toBeTrue", "received", "")}\n\n` + /* ... */
        : `${matcherHint(".toBeTrue", "received", "")}\n\n` + /* ... */;
    },
    pass,
  };
}
```

### Test pattern

Follow `src/matchers/to-be-true.spec.ts` as reference:

```ts
import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-true";

expect.extend(matcher);

describe(".toBeTrue", () => {
	it("should pass when given true", () => {
		expect.assertions(1);

		expect(true).toBeTrue();
	});

	it("should fail when not given true", () => {
		expect.assertions(2);

		expect(() => {
			expect(false).toBeTrue();
		}).toThrow("toBeTrue");
	});
});

describe(".never.toBeTrue", () => {
	// ...
});
```

## Luau Polyfill

`@rbxts/luau-polyfill` is available as a dependency. Import via:

```ts
import { Array, Object, Number, String, Boolean, Symbol, console, Math, Error } from "@rbxts/luau-polyfill";
```

Key APIs available:

- `Number.isFinite()`, `Number.isInteger()`, `Number.isNaN()`,
  `Number.isSafeInteger()`
- `Object` and `Array` utilities
- `String.startsWith()`, `String.endsWith()`, `String.includes()`,
  `String.split()`, `String.trim()`, `String.slice()`, etc.
- `Boolean.toJSBoolean()` — converts Luau truthy/falsy to JS boolean
- `Error` constructor with `message`, `name`, `stack`
- `console.log()`, `console.warn()`, `console.error()`, etc.
- `Math` polyfill

Prefer polyfill methods over manual implementations where available.

## Common Gotchas (roblox-ts / Luau)

- In `types.d.ts`, declare matchers as arrow functions not method shorthand:
  `pass: (message?: string) => R;` not `pass(message?: string): R;` — method
  syntax compiles to `:` instead of `.` in Luau
- `.not.` does not exist — use `.never.` everywhere (describe blocks,
  matcherHint strings, test descriptions)
- `0` is **truthy** in Luau — never include `0` in falsy-value test lists
- `jest.fn()` returns `[mock, fn]` — always destructure both values
- No `RegExp` — use `string.match` with Luau patterns
- No `hasOwnProperty` — use `key in obj`
- No `BigInt`, `Set`, `Map`, generators — remove from test values
- `Date` → `DateTime`, compare via `UnixTimestampMillis`
- Async custom matchers are **not supported** — skip any upstream matcher that
  returns `Promise<CustomMatcherResult>`
- `expect.assertions(N)` in every test — use a number, not `hasAssertions()`
- `expect.assertions(2)` for tests containing `toThrow` (inner expect + toThrow
  both count)
- `toThrowErrorMatchingSnapshot()` is supported — use as-is
- Reference impl lives at `reference/jest-extended/src/matchers/<camelCase>/`

## Progress Report Format

APPEND to progress.txt (never replace, always append):

```text
## [Date/Time] - [Story ID]
- What was implemented
- Files changed
- **Learnings for future iterations:**
  - Patterns discovered (e.g., "this codebase uses X for Y")
  - Gotchas encountered (e.g., "don't forget to update Z when changing W")
  - Useful context (e.g., "the evaluation panel is in component X")
---
```

## Consolidate Patterns

If you discover a **reusable pattern** that future iterations should know, add
it to the `## Codebase Patterns` section at the TOP of progress.txt (create it
if it doesn't exist). Only add patterns that are **general and reusable**, not
story-specific details.

## Update CLAUDE.md Files

Before committing, check if any edited files have learnings worth preserving in
nearby CLAUDE.md files. Only update CLAUDE.md if you have **genuinely reusable
knowledge** that would help future work in that directory.

**Do NOT add:** story-specific details, temporary debugging notes, info already
in progress.txt.

## Stop Condition

After completing a user story, check if ALL stories have `passes: true`.

If ALL stories are complete and passing, reply with: <promise>COMPLETE</promise>

If there are still stories with `passes: false`, end your response normally
(another iteration will pick up the next story).

## Important

- Work on ONE story per iteration
- Commit each matcher individually within a story
- All 3 quality checks must pass before each commit
- Read porting-rules.md and Codebase Patterns in progress.txt before starting
