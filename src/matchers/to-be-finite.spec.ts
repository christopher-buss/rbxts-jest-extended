import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-finite";

expect.extend(matcher);

describe(".toBeFinite", () => {
	it("should pass when given a positive finite number", () => {
		expect.assertions(1);

		expect(1).toBeFinite();
	});

	it("should pass when given a negative finite number", () => {
		expect.assertions(1);

		expect(-1).toBeFinite();
	});

	it("should pass when given zero", () => {
		expect.assertions(1);

		expect(0).toBeFinite();
	});

	it("should pass when given a decimal", () => {
		expect.assertions(1);

		expect(1.5).toBeFinite();
	});

	it.each([
		[tonumber("nan")],
		[math.huge],
		[-math.huge],
		[true],
		[false],
		["string"],
		[{}],
		[[]],
		[undefined],
	])("should fail when given a non-finite value: %s", (given) => {
		expect.assertions(1);

		expect(given).never.toBeFinite();
	});

	it("should fail when given NaN", () => {
		expect.assertions(2);

		expect(() => {
			expect(tonumber("nan")).toBeFinite();
		}).toThrow("toBeFinite");
	});

	it("should fail when given Infinity", () => {
		expect.assertions(2);

		expect(() => {
			expect(math.huge).toBeFinite();
		}).toThrow("toBeFinite");
	});
});

describe(".never.toBeFinite", () => {
	it("should pass when given NaN", () => {
		expect.assertions(1);

		expect(tonumber("nan")).never.toBeFinite();
	});

	it("should pass when given Infinity", () => {
		expect.assertions(1);

		expect(math.huge).never.toBeFinite();
	});

	it("should fail when given a finite number", () => {
		expect.assertions(2);

		expect(() => {
			expect(1).never.toBeFinite();
		}).toThrow("toBeFinite");
	});
});
