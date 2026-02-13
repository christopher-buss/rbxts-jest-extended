import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-positive";

expect.extend(matcher);

describe(".toBePositive", () => {
	it("should pass when given a positive number", () => {
		expect.assertions(1);

		expect(1).toBePositive();
	});

	it("should pass when given a positive decimal", () => {
		expect.assertions(1);

		expect(0.5).toBePositive();
	});

	it("should pass when given math.huge", () => {
		expect.assertions(1);

		expect(math.huge).toBePositive();
	});

	it.each([[0], [-1], [true], [false], ["string"], [{}], [[]], [undefined], [tonumber("nan")]])(
		"should fail when given a non-positive value: %s",
		(given) => {
			expect.assertions(1);

			expect(given).never.toBePositive();
		},
	);

	it("should fail when given a negative number", () => {
		expect.assertions(2);

		expect(() => {
			expect(-1).toBePositive();
		}).toThrow("toBePositive");
	});
});

describe(".never.toBePositive", () => {
	it("should pass when given a negative number", () => {
		expect.assertions(1);

		expect(-1).never.toBePositive();
	});

	it("should pass when given zero", () => {
		expect.assertions(1);

		expect(0).never.toBePositive();
	});

	it("should fail when given a positive number", () => {
		expect.assertions(2);

		expect(() => {
			expect(1).never.toBePositive();
		}).toThrow("toBePositive");
	});
});
