# Porting Rules

Rules for porting each jest-extended matcher to roblox-ts.

## File conventions

- Kebab-case filenames: `to-be-true.ts`, `to-be-true.spec.ts`
- Impl + spec co-located in `src/matchers/`
- Add export to `src/matchers/index.ts`
- Add signature to `CustomMatchers<R>` in `src/matchers/types.d.ts`

## Implementation

- `import type { jest } from "@rbxts/jest-globals"` for MatcherContext
- `this: jest.MatcherContext` first param, return `jest.CustomMatcherResult`
- `.not.` → `.never.` in all `matcherHint` strings
- `Number.isFinite(x)` / `Number.isInteger(x)` → use `@rbxts/luau-polyfill`:
  `import { Number } from "@rbxts/luau-polyfill"` then `Number.isFinite(x)`,
  `Number.isInteger(x)`
- `Object.isFrozen(x)` → `table.isfrozen(x as object)`
- No `hasOwnProperty` → `key in obj` (Luau table keys are all "own")
- No `RegExp` → use `string.match` with Luau patterns
- `isJestMockOrSpy` → `jest.isMockFunction()` from `src/utils`
- `Date` → `DateTime`, comparisons via `UnixTimestampMillis`

## Tests

- `import { describe, expect, it } from "@rbxts/jest-globals"`
- `import * as matcher from "./matcher-name"`
- `expect.extend(matcher)` at top
- `expect.assertions(N)` in every test (number, not `hasAssertions()`)
- `expect.assertions(2)` for tests with `toThrow` (inner expect + toThrow both
  count)
- Test titles start with "should"
- `.not.` → `.never.` in describe blocks and test descriptions
- `toThrowErrorMatchingSnapshot()` is supported — use as-is
- Remove JS-only test values: Symbol, BigInt, generators, Set/Map iterables,
  `new Boolean()`
- `0` is truthy in Luau — remove from falsy-value test lists
- `jest.fn()` returns `[mock, fn]` — destructure both values

## Skipped matchers (7)

| Matcher          | Reason                   |
| ---------------- | ------------------------ |
| `toBeBigInt`     | No BigInt in Luau        |
| `toBeSymbol`     | No Symbol in Luau        |
| `toBeSealed`     | No `Object.isSealed`     |
| `toBeExtensible` | No `Object.isExtensible` |
| `toBeNil`        | Already in base jest     |
| `toBeNaN`        | Already in base jest     |
| `toBeDateString` | No string→date parsing   |

## Matchers to port (69)

- [x] toBeTrue
- [x] pass
- [x] fail
- [x] toBeFalse
- [x] toBeBoolean
- [x] toBeNumber
- [x] toBeString
- [x] toBeFunction
- [x] toBeObject
- [x] toBeArray
- [x] toBeEven
- [x] toBeOdd
- [x] toBePositive
- [x] toBeNegative
- [x] toBeInteger
- [x] toBeFinite
- [x] toBeBetween
- [x] toBeWithin
- [x] toBeInRange
- [x] toBeEmpty
- [x] toBeEmptyObject
- [x] toBeFrozen
- [x] toBeOneOf
- [x] toBeHexadecimal
- [x] toBeArrayOfSize
- [x] toStartWith
- [x] toEndWith
- [x] toInclude
- [x] toIncludeMultiple
- [x] toIncludeRepeated
- [x] toEqualCaseInsensitive
- [x] toEqualIgnoringWhitespace
- [x] toSatisfy
- [x] toSatisfyAll
- [x] toSatisfyAny
- [x] toChange
- [x] toChangeBy
- [x] toChangeTo
- [x] toContainKey
- [x] toContainKeys
- [x] toContainAllKeys
- [x] toContainAnyKeys
- [x] toContainValue
- [x] toContainValues
- [x] toContainAllValues
- [x] toContainAnyValues
- [x] toContainEntry
- [x] toContainEntries
- [x] toContainAllEntries
- [x] toContainAnyEntries
- [x] toIncludeAllMembers
- [x] toIncludeAnyMembers
- [x] toIncludeSameMembers
- [x] toPartiallyContain
- [x] toIncludeAllPartialMembers
- [x] toIncludeSamePartialMembers
- [x] toHaveBeenCalledOnce
- [x] toHaveBeenCalledExactlyOnceWith
- [x] toHaveBeenCalledBefore
- [x] toHaveBeenCalledAfter
- [ ] toResolve
- [ ] toReject
- [x] toThrowWithMessage
- [x] toBeDate
- [x] toBeValidDate
- [x] toBeAfter
- [x] toBeBefore
- [x] toBeAfterOrEqualTo
- [x] toBeBeforeOrEqualTo
