import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-satisfy-any";

expect.extend(matcher);

const isEven = (element: unknown) => (element as number) % 2 === 0;
const isOdd = (element: unknown) => (element as number) % 2 === 1;

describe(".toSatisfyAny", () => {
	it("should pass when any values satisfy predicate", () => {
		expect.assertions(4);

		expect([2, 3, 6, 8]).toSatisfyAny(isOdd);
		expect([1, 4, 7, 9]).toSatisfyAny(isEven);
		expect([11]).toSatisfyAny(isOdd);
		expect([10]).toSatisfyAny(isEven);
	});

	it("should fail when no value satisfies the predicate", () => {
		expect.assertions(2);

		expect(() => {
			expect([2, 4, 6, 8]).toSatisfyAny(isOdd);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given a non-array", () => {
		expect.assertions(2);

		expect(123).never.toSatisfyAny(isEven);
		expect("hello").never.toSatisfyAny(isOdd);
	});
});

describe(".never.toSatisfyAny", () => {
	it("should pass when all values do not satisfy the predicate", () => {
		expect.assertions(2);

		expect([2, 4, 6, 8]).never.toSatisfyAny(isOdd);
		expect([1, 3, 5, 7]).never.toSatisfyAny(isEven);
	});

	it("should fail when any value satisfies predicate", () => {
		expect.assertions(2);

		expect(() => {
			expect([2, 3, 6, 8]).never.toSatisfyAny(isOdd);
		}).toThrowErrorMatchingSnapshot();
	});
});
