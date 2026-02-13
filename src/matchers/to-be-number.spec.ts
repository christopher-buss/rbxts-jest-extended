import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-number";

expect.extend(matcher);

describe(".toBeNumber", () => {
	it("should pass when given a number", () => {
		expect.assertions(1);

		expect(1).toBeNumber();
	});

	it("should pass when given NaN", () => {
		expect.assertions(1);

		const nan = tonumber("nan");

		expect(nan).toBeNumber();
	});

	it("should pass when given math.huge", () => {
		expect.assertions(1);

		expect(math.huge).toBeNumber();
	});

	it("should fail when not given a number", () => {
		expect.assertions(2);

		expect(() => {
			expect("1").toBeNumber();
		}).toThrow("toBeNumber");
	});
});

describe(".never.toBeNumber", () => {
	it.each([["string"], [true], [{}], [[]], [undefined]])(
		"should pass when not given a number: %s",
		(given) => {
			expect.assertions(1);

			expect(given).never.toBeNumber();
		},
	);

	it("should fail when given a number", () => {
		expect.assertions(2);

		expect(() => {
			expect(1).never.toBeNumber();
		}).toThrow("toBeNumber");
	});
});
