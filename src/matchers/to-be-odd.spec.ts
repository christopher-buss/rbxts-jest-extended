import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-odd";

expect.extend(matcher);

describe(".toBeOdd", () => {
	it("should pass when given an odd number", () => {
		expect.assertions(1);

		expect(1).toBeOdd();
	});

	it("should pass when given a negative odd number", () => {
		expect.assertions(1);

		expect(-3).toBeOdd();
	});

	it.each([
		[0],
		[2],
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
	])("should fail when given a non-odd value: %s", (given) => {
		expect.assertions(1);

		expect(given).never.toBeOdd();
	});

	it("should fail when given an even number", () => {
		expect.assertions(2);

		expect(() => {
			expect(2).toBeOdd();
		}).toThrow("toBeOdd");
	});
});

describe(".never.toBeOdd", () => {
	it("should pass when given an even number", () => {
		expect.assertions(1);

		expect(2).never.toBeOdd();
	});

	it("should fail when given an odd number", () => {
		expect.assertions(2);

		expect(() => {
			expect(1).never.toBeOdd();
		}).toThrow("toBeOdd");
	});
});
