/* eslint-disable no-restricted-syntax -- Type tests do not run, so the values are only declared. */
import { describe, expect, it } from "@rbxts/jest-globals";
import { expectTypeOf } from "@rbxts/jest-utils/type-testing";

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

describe("toContain* keys", () => {
	it("should accept any string, because a test can check that a key is absent", () => {
		expect(user).toContainKey("name");
		expect(user).never.toContainKeys(["name", "password"]);
	});

	it("should reject a key that is not a string or a declared key", () => {
		// @ts-expect-error -- a number is not a key of User
		expect(user).toContainKey(5);
	});
});

describe("toContain* values", () => {
	it("should accept the value types of the received object", () => {
		expect(user).toContainValue("Alice");
		expect(user).toContainValues([30, { id: 1, tags: ["a"] }]);
	});

	it("should accept a received object that can be undefined", () => {
		expect(optionalUser).toContainValue("Alice");
	});

	it("should reject a type that no property has", () => {
		// @ts-expect-error -- no property of User is a boolean
		expect(user).toContainValue(true);
	});

	it("should reject a wrong type inside an object value", () => {
		// @ts-expect-error -- meta.id is a number
		expect(user).toContainValue({ id: "1", tags: ["a"] });
	});
});

describe("toContain* entries", () => {
	it("should accept a key with the type of its own value", () => {
		expect(user).toContainEntry(["name", "Alice"]);
		expect(user).toContainEntries([
			["age", 30],
			["meta", { id: 1, tags: ["a"] }],
		]);
	});

	it("should reject a key with the value type of another key", () => {
		// @ts-expect-error -- name is a string
		expect(user).toContainEntry(["name", 30]);
	});

	it("should reject a key that the received type does not declare", () => {
		// @ts-expect-error -- User does not declare password
		expect(user).toContainEntry(["password", "x"]);
	});
});

describe("toContain* asymmetric matchers", () => {
	it("should accept an asymmetric matcher at any depth", () => {
		expect(user).toContainValue(expect.any("string"));
		expect(user).toContainValue({ id: expect.any("number"), tags: ["a"] });
		expect(user).toContainEntry(["name", expect.any("string")]);
	});
});

describe("toContain* maps and records", () => {
	it("should accept entries with the declared value type", () => {
		expect(map).toContainEntry(["a", 1]);
		expect(record).toContainEntry(["a", 1]);
	});

	it("should reject a wrong value type", () => {
		// @ts-expect-error -- the map values are numbers
		expect(map).toContainValue("x");
		// @ts-expect-error -- the record values are numbers
		expect(record).toContainEntry(["a", "x"]);
	});
});

describe("toContain* received types with no known keys", () => {
	it("should accept any value", () => {
		expectTypeOf(expect(unknownValue).toContainValue).parameter(0).toBeUnknown();
		expectTypeOf(expect({}).toContainValue).parameter(0).toBeUnknown();
	});

	it("should accept any entry with a string key", () => {
		expectTypeOf(expect(unknownValue).toContainEntry)
			.parameter(0)
			.toEqualTypeOf<readonly [string, unknown]>();
	});
});

describe("toContain* received types that are not objects", () => {
	it("should accept no value or entry", () => {
		expectTypeOf(expect(["a"]).toContainValue)
			.parameter(0)
			.toBeNever();
		expectTypeOf(expect(5).toContainValue).parameter(0).toBeNever();
		expectTypeOf(expect(undefined).toContainEntry).parameter(0).toBeNever();
	});
});
