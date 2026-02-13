import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-negative";

expect.extend(matcher);

describe(".toBeNegative", () => {
	it("should pass when given a negative number", () => {
		expect.assertions(1);

		expect(-1).toBeNegative();
	});

	it("should pass when given a negative decimal", () => {
		expect.assertions(1);

		expect(-0.5).toBeNegative();
	});

	it("should pass when given negative infinity", () => {
		expect.assertions(1);

		expect(-math.huge).toBeNegative();
	});

	it.each([[0], [1], [true], [false], ["string"], [{}], [[]], [undefined], [tonumber("nan")]])(
		"should fail when given a non-negative value: %s",
		(given) => {
			expect.assertions(1);

			expect(given).never.toBeNegative();
		},
	);

	it("should fail when given a positive number", () => {
		expect.assertions(2);

		expect(() => {
			expect(1).toBeNegative();
		}).toThrow("toBeNegative");
	});
});

describe(".never.toBeNegative", () => {
	it("should pass when given a positive number", () => {
		expect.assertions(1);

		expect(1).never.toBeNegative();
	});

	it("should pass when given zero", () => {
		expect.assertions(1);

		expect(0).never.toBeNegative();
	});

	it("should fail when given a negative number", () => {
		expect.assertions(2);

		expect(() => {
			expect(-1).never.toBeNegative();
		}).toThrow("toBeNegative");
	});
});
