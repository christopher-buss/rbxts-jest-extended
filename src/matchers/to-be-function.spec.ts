import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-function";

expect.extend(matcher);

describe(".toBeFunction", () => {
	it("should pass when given a function", () => {
		expect.assertions(1);

		expect(() => {}).toBeFunction();
	});

	it("should pass when given a named function", () => {
		expect.assertions(1);

		function named() {}

		expect(named).toBeFunction();
	});

	it("should fail when not given a function", () => {
		expect.assertions(2);

		expect(() => {
			expect(1).toBeFunction();
		}).toThrow("toBeFunction");
	});
});

describe(".never.toBeFunction", () => {
	it.each([[1], ["string"], [true], [{}], [[]], [undefined]])(
		"should pass when not given a function: %s",
		(given) => {
			expect.assertions(1);

			expect(given).never.toBeFunction();
		},
	);

	it("should fail when given a function", () => {
		expect.assertions(2);

		expect(() => {
			expect(() => {}).never.toBeFunction();
		}).toThrow("toBeFunction");
	});
});
