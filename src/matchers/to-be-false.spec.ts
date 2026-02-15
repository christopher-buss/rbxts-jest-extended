import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-false";

expect.extend(matcher);

describe(".toBeFalse", () => {
	it("should pass when given false", () => {
		expect.assertions(1);

		expect(false).toBeFalse();
	});

	it("should fail when not given false", () => {
		expect.assertions(2);

		expect(() => {
			expect(true).toBeFalse();
		}).toThrow("toBeFalse");
	});
});

describe(".never.toBeFalse", () => {
	it.each([[true], [""], [{}], [[]], [undefined]])(
		"should pass when not given false: %s",
		(given) => {
			expect.assertions(1);

			expect(given).never.toBeFalse();
		},
	);

	it("should fail when given false", () => {
		expect.assertions(2);

		expect(() => {
			expect(false).never.toBeFalse();
		}).toThrow("toBeFalse");
	});
});
