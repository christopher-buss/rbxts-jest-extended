import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-satisfy";

expect.extend(matcher);

describe(".toSatisfy", () => {
	const is2 = (value: unknown) => value === 2;

	it("should pass when given a function that returns true", () => {
		expect.assertions(1);

		expect(2).toSatisfy(is2);
	});

	it("should fail when given a function that returns false", () => {
		expect.assertions(2);

		expect(() => {
			expect(3).toSatisfy(is2);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toSatisfy", () => {
	const isTrue = (a: unknown) => a === true;

	it("should pass when given a function that returns false", () => {
		expect.assertions(1);

		expect(false).never.toSatisfy(isTrue);
	});

	it("should fail when given a function that returns true", () => {
		expect.assertions(2);

		expect(() => {
			expect(true).never.toSatisfy(isTrue);
		}).toThrowErrorMatchingSnapshot();
	});
});
