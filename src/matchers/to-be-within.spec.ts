import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-within";

expect.extend(matcher);

describe(".toBeWithin", () => {
	it("should pass when given a number within the range", () => {
		expect.assertions(1);

		expect(1).toBeWithin(1, 3);
	});

	it("should pass when given a number at the start bound", () => {
		expect.assertions(1);

		expect(1).toBeWithin(1, 3);
	});

	it("should fail when given a number at the end bound (exclusive)", () => {
		expect.assertions(1);

		expect(3).never.toBeWithin(1, 3);
	});

	it("should fail when given a number above the range", () => {
		expect.assertions(1);

		expect(5).never.toBeWithin(1, 3);
	});

	it("should fail when given a number below the range", () => {
		expect.assertions(1);

		expect(0).never.toBeWithin(1, 3);
	});

	it("should fail when given a non-number value", () => {
		expect.assertions(1);

		expect("hello").never.toBeWithin(1, 3);
	});

	it("should fail with proper error message", () => {
		expect.assertions(2);

		expect(() => {
			expect(5).toBeWithin(1, 3);
		}).toThrow("toBeWithin");
	});
});

describe(".never.toBeWithin", () => {
	it("should pass when given a number outside the range", () => {
		expect.assertions(1);

		expect(5).never.toBeWithin(1, 3);
	});

	it("should fail when given a number inside the range", () => {
		expect.assertions(2);

		expect(() => {
			expect(2).never.toBeWithin(1, 3);
		}).toThrow("toBeWithin");
	});
});
