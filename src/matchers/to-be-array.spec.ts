import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-array";

expect.extend(matcher);

describe(".toBeArray", () => {
	it("should pass when given an empty array", () => {
		expect.assertions(1);

		expect([]).toBeArray();
	});

	it("should pass when given a non-empty array", () => {
		expect.assertions(1);

		expect([1, 2, 3]).toBeArray();
	});

	it("should fail when not given an array", () => {
		expect.assertions(2);

		expect(() => {
			expect(false).toBeArray();
		}).toThrow("toBeArray");
	});
});

describe(".never.toBeArray", () => {
	it.each([[false], [true], [0], [""], [undefined], [tonumber("nan")]])(
		"should pass when not given an array: %s",
		(given) => {
			expect.assertions(1);

			expect(given).never.toBeArray();
		},
	);

	it("should pass when given an object with string keys", () => {
		expect.assertions(1);

		expect({ key: "value" }).never.toBeArray();
	});

	it("should fail when given an array", () => {
		expect.assertions(2);

		expect(() => {
			expect([]).never.toBeArray();
		}).toThrow("toBeArray");
	});
});
