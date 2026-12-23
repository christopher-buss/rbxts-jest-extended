// Type tests for the `toContain*` object matchers. `pnpm typecheck` checks this
// file. It does not run, and roblox-ts does not compile `@ts-expect-error`.
/* eslint-disable no-restricted-syntax -- This file does not run, so its values are only declared. */
import { expect } from "@rbxts/jest-globals";

interface User {
	name: string;
	age?: number;
	meta: { id: number; tags: Array<string> };
}

declare const user: User;
declare const optionalUser: undefined | User;
declare const map: Map<string, number>;
declare const record: Record<string, number>;
declare const unknownValue: unknown;

// Keys: any string, because a test can check that a key is absent
expect(user).toContainKey("name");
expect(user).never.toContainKeys(["name", "password"]);
// @ts-expect-error -- a key must be a string or a declared key
expect(user).toContainKey(5);

// Values: one of the value types of the received object
expect(user).toContainValue("Alice");
expect(user).toContainValues([30, { id: 1, tags: ["a"] }]);
expect(optionalUser).toContainValue("Alice");
// @ts-expect-error -- no property of User is a boolean
expect(user).toContainValue(true);
// @ts-expect-error -- meta.id is a number
expect(user).toContainValue({ id: "1", tags: ["a"] });

// Entries: the value type of that key
expect(user).toContainEntry(["name", "Alice"]);
expect(user).toContainEntries([
	["age", 30],
	["meta", { id: 1, tags: ["a"] }],
]);
// @ts-expect-error -- name is a string
expect(user).toContainEntry(["name", 30]);
// @ts-expect-error -- User does not declare password
expect(user).toContainEntry(["password", "x"]);

// Asymmetric matchers at any depth
expect(user).toContainValue(expect.any("string"));
expect(user).toContainValue({ id: expect.any("number"), tags: ["a"] });
expect(user).toContainEntry(["name", expect.any("string")]);

// Maps and records
expect(map).toContainEntry(["a", 1]);
expect(record).toContainEntry(["a", 1]);
// @ts-expect-error -- the map values are numbers
expect(map).toContainValue("x");
// @ts-expect-error -- the record values are numbers
expect(record).toContainEntry(["a", "x"]);

// Received types with no known keys accept any value
expect(unknownValue).toContainValue(1);
expect(unknownValue).toContainEntry(["a", 1]);
expect({}).toContainValue(1);

// The matchers always reject received values that are not objects
// @ts-expect-error -- an array is not an object
expect(["a"]).toContainValue("a");
// @ts-expect-error -- a number is not an object
expect(5).toContainValue(5);
// @ts-expect-error -- undefined is not an object
expect(undefined).toContainEntry(["a", 1]);
