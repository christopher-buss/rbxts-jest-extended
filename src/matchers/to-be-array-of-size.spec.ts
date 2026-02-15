import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-array-of-size";

expect.extend(matcher);

describe(".toBeArrayOfSize", () => {
	it("should pass when given an array of size 1", () => {
		expect.assertions(1);

		expect([1]).toBeArrayOfSize(1);
	});

	it("should pass when given an empty array of size 0", () => {
		expect.assertions(1);

		expect([]).toBeArrayOfSize(0);
	});

	it("should pass when given an array of size 3", () => {
		expect.assertions(1);

		expect([1, 2, 3]).toBeArrayOfSize(3);
	});

	it("should fail when given type which is not an array", () => {
		expect.assertions(2);

		expect(() => {
			expect(false).toBeArrayOfSize(1);
		}).toThrow("toBeArrayOfSize");
	});

	it.each([[false], [true], [{}], [() => {}]])(
		"should fail when given %s which is not an array",
		(given) => {
			expect.assertions(2);

			expect(() => {
				expect(given).toBeArrayOfSize(1);
			}).toThrow("toBeArrayOfSize");
		},
	);

	it("should fail when array size does not match", () => {
		expect.assertions(2);

		expect(() => {
			expect([1, 2]).toBeArrayOfSize(5);
		}).toThrow("toBeArrayOfSize");
	});
});

describe(".never.toBeArrayOfSize", () => {
	it.each([false, true, {}, () => {}])("should pass when not given an array: %s", (given) => {
		expect.assertions(1);

		expect(given).never.toBeArrayOfSize(2);
	});

	it("should fail when given an empty array of matching size", () => {
		expect.assertions(2);

		expect(() => {
			expect([]).never.toBeArrayOfSize(0);
		}).toThrow("toBeArrayOfSize");
	});

	it("should fail when given an array of matching size", () => {
		expect.assertions(2);

		expect(() => {
			expect([1, 2, 3]).never.toBeArrayOfSize(3);
		}).toThrow("toBeArrayOfSize");
	});
});
