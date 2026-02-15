import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-object";

expect.extend(matcher);

describe(".toBeObject", () => {
	it("should pass when given an empty object", () => {
		expect.assertions(1);

		expect({}).toBeObject();
	});

	it("should pass when given an object with keys", () => {
		expect.assertions(1);

		expect({ key: "value" }).toBeObject();
	});

	it("should fail when not given an object", () => {
		expect.assertions(2);

		expect(() => {
			expect(false).toBeObject();
		}).toThrow("toBeObject");
	});

	it("should fail when given a non-empty array", () => {
		expect.assertions(2);

		expect(() => {
			expect([1, 2, 3]).toBeObject();
		}).toThrow("toBeObject");
	});
});

describe(".never.toBeObject", () => {
	it.each([[false], [""], [0], [undefined], [tonumber("nan")], [[1, 2, 3]]])(
		"should pass when not given an object: %s",
		(given) => {
			expect.assertions(1);

			expect(given).never.toBeObject();
		},
	);

	it("should fail when given an object", () => {
		expect.assertions(2);

		expect(() => {
			expect({}).never.toBeObject();
		}).toThrow("toBeObject");
	});
});
