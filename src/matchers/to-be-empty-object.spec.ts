import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-empty-object";

expect.extend(matcher);

describe(".toBeEmptyObject", () => {
	it("should pass when given an empty object", () => {
		expect.assertions(1);

		expect({}).toBeEmptyObject();
	});

	// empty arrays are indistinguishable from empty objects in Luau
	it("should pass when given an empty array", () => {
		expect.assertions(1);

		expect([]).toBeEmptyObject();
	});

	it("should fail when given a non-empty object", () => {
		expect.assertions(2);

		expect(() => {
			expect({ property1: "something" }).toBeEmptyObject();
		}).toThrow("toBeEmptyObject");
	});

	it("should fail when not given an object", () => {
		expect.assertions(4);

		expect(() => {
			expect(undefined).toBeEmptyObject();
		}).toThrow("toBeEmptyObject");

		expect(() => {
			expect(42).toBeEmptyObject();
		}).toThrow("toBeEmptyObject");
	});

	it("should fail when given a non-empty array", () => {
		expect.assertions(2);

		expect(() => {
			expect([42]).toBeEmptyObject();
		}).toThrow("toBeEmptyObject");
	});
});

describe(".never.toBeEmptyObject", () => {
	it("should pass when given a non-empty object", () => {
		expect.assertions(1);

		expect({ property1: "something" }).never.toBeEmptyObject();
	});

	it("should fail when given an empty object", () => {
		expect.assertions(2);

		expect(() => {
			expect({}).never.toBeEmptyObject();
		}).toThrow("toBeEmptyObject");
	});

	it("should pass when not given an object", () => {
		expect.assertions(2);

		expect(undefined).never.toBeEmptyObject();
		expect(42).never.toBeEmptyObject();
	});

	it("should pass when given a non-empty array", () => {
		expect.assertions(1);

		expect([42]).never.toBeEmptyObject();
	});
});
