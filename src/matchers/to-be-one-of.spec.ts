import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-one-of";

expect.extend(matcher);

describe(".toBeOneOf", () => {
	it("should pass when value is in given array", () => {
		expect.assertions(1);

		expect(1).toBeOneOf([1, 2, 3]);
	});

	it("should fail when value is not in given array", () => {
		expect.assertions(2);

		expect(() => {
			expect(4).toBeOneOf([1, 2, 3]);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toBeOneOf", () => {
	it("should pass when value is not in given array", () => {
		expect.assertions(1);

		expect(4).never.toBeOneOf([1, 2, 3]);
	});

	it("should fail when value is in given array", () => {
		expect.assertions(2);

		expect(() => {
			expect(1).never.toBeOneOf([1, 2, 3]);
		}).toThrowErrorMatchingSnapshot();
	});
});
