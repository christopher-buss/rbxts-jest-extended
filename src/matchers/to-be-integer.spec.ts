import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-integer";

expect.extend(matcher);

describe(".toBeInteger", () => {
	it("should pass when given an integer", () => {
		expect.assertions(1);

		expect(1).toBeInteger();
	});

	it("should pass when given zero", () => {
		expect.assertions(1);

		expect(0).toBeInteger();
	});

	it("should pass when given a negative integer", () => {
		expect.assertions(1);

		expect(-1).toBeInteger();
	});

	it.each([
		[1.5],
		[true],
		[false],
		["string"],
		[{}],
		[[]],
		[undefined],
		[tonumber("nan")],
		[math.huge],
	])("should fail when given a non-integer value: %s", (given) => {
		expect.assertions(1);

		expect(given).never.toBeInteger();
	});

	it("should fail when given a fraction", () => {
		expect.assertions(2);

		expect(() => {
			expect(1.5).toBeInteger();
		}).toThrow("toBeInteger");
	});
});

describe(".never.toBeInteger", () => {
	it("should pass when given a fraction", () => {
		expect.assertions(1);

		expect(1.5).never.toBeInteger();
	});

	it("should pass when given NaN", () => {
		expect.assertions(1);

		expect(tonumber("nan")).never.toBeInteger();
	});

	it("should fail when given an integer", () => {
		expect.assertions(2);

		expect(() => {
			expect(1).never.toBeInteger();
		}).toThrow("toBeInteger");
	});
});
