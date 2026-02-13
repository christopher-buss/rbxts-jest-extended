import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-even";

expect.extend(matcher);

describe(".toBeEven", () => {
	it("should pass when given an even number", () => {
		expect.assertions(1);

		expect(2).toBeEven();
	});

	it("should pass when given zero", () => {
		expect.assertions(1);

		expect(0).toBeEven();
	});

	it("should pass when given a negative even number", () => {
		expect.assertions(1);

		expect(-4).toBeEven();
	});

	it.each([
		[1],
		[true],
		[false],
		["string"],
		[{}],
		[[]],
		[undefined],
		[tonumber("nan")],
		[math.huge],
		[-math.huge],
		[() => {}],
	])("should fail when given a non-even value: %s", (given) => {
		expect.assertions(1);

		expect(given).never.toBeEven();
	});

	it("should fail when given an odd number", () => {
		expect.assertions(2);

		expect(() => {
			expect(1).toBeEven();
		}).toThrow("toBeEven");
	});
});

describe(".never.toBeEven", () => {
	it("should pass when given an odd number", () => {
		expect.assertions(1);

		expect(1).never.toBeEven();
	});

	it("should fail when given an even number", () => {
		expect.assertions(2);

		expect(() => {
			expect(2).never.toBeEven();
		}).toThrow("toBeEven");
	});
});
