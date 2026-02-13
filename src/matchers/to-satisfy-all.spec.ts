import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-satisfy-all";

expect.extend(matcher);

const isEven = (element: unknown) => (element as number) % 2 === 0;
const isOdd = (element: unknown) => (element as number) % 2 === 1;

describe(".toSatisfyAll", () => {
	it("should pass when all values satisfy predicate", () => {
		expect.assertions(4);

		expect([1, 3, 5, 7]).toSatisfyAll(isOdd);
		expect([2, 4, 6, 8]).toSatisfyAll(isEven);
		expect([11]).toSatisfyAll(isOdd);
		expect([10]).toSatisfyAll(isEven);
	});

	it("should fail when any value does not satisfy the predicate", () => {
		expect.assertions(2);

		expect(() => {
			expect([1, 3, 4, 5]).toSatisfyAll(isOdd);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toSatisfyAll", () => {
	it("should pass when any value does not satisfy the predicate", () => {
		expect.assertions(2);

		expect([1, 3, 4, 5]).never.toSatisfyAll(isOdd);
		expect([8, 6, 3, 1, 2]).never.toSatisfyAll(isEven);
	});

	it("should fail when all values satisfy predicate", () => {
		expect.assertions(2);

		expect(() => {
			expect([1, 3, 5, 7]).never.toSatisfyAll(isOdd);
		}).toThrowErrorMatchingSnapshot();
	});
});
