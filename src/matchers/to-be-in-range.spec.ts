import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-in-range";

expect.extend(matcher);

describe(".toBeInRange", () => {
	it("should pass when all elements are in range", () => {
		expect.assertions(1);

		expect([4, 5, 7, 9]).toBeInRange(4, 10);
	});

	it("should pass when array has a single element in range", () => {
		expect.assertions(1);

		expect([5]).toBeInRange(4, 10);
	});

	it("should pass when given an empty array", () => {
		expect.assertions(1);

		expect([]).toBeInRange(4, 10);
	});

	it("should fail when an element is below the range", () => {
		expect.assertions(1);

		expect([3, 5, 7]).never.toBeInRange(4, 10);
	});

	it("should fail when an element is at the max bound (exclusive)", () => {
		expect.assertions(1);

		expect([4, 5, 10]).never.toBeInRange(4, 10);
	});

	it("should fail when an element is above the range", () => {
		expect.assertions(1);

		expect([4, 5, 7, 11]).never.toBeInRange(4, 10);
	});

	it("should fail with proper error message", () => {
		expect.assertions(2);

		expect(() => {
			expect([4, 5, 11]).toBeInRange(4, 10);
		}).toThrow("toBeInRange");
	});
});

describe(".never.toBeInRange", () => {
	it("should pass when an element is out of range", () => {
		expect.assertions(1);

		expect([4, 5, 11]).never.toBeInRange(4, 10);
	});

	it("should fail when all elements are in range", () => {
		expect.assertions(2);

		expect(() => {
			expect([4, 5, 7, 9]).never.toBeInRange(4, 10);
		}).toThrow("toBeInRange");
	});
});
