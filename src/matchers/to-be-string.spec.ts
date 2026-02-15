import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-string";

expect.extend(matcher);

describe(".toBeString", () => {
	it("should pass when given an empty string", () => {
		expect.assertions(1);

		expect("").toBeString();
	});

	it("should pass when given a string", () => {
		expect.assertions(1);

		expect("hello").toBeString();
	});

	it("should fail when not given a string", () => {
		expect.assertions(2);

		expect(() => {
			expect(1).toBeString();
		}).toThrow("toBeString");
	});
});

describe(".never.toBeString", () => {
	it.each([[1], [true], [{}], [[]], [undefined]])(
		"should pass when not given a string: %s",
		(given) => {
			expect.assertions(1);

			expect(given).never.toBeString();
		},
	);

	it("should fail when given a string", () => {
		expect.assertions(2);

		expect(() => {
			expect("hello").never.toBeString();
		}).toThrow("toBeString");
	});
});
