import { describe, expect, it } from "@rbxts/jest-globals";
import { Symbol } from "@rbxts/luau-polyfill";

import * as matcher from "./to-be-symbol";

expect.extend(matcher);

describe(".toBeSymbol", () => {
	it("should pass when given a symbol", () => {
		expect.assertions(1);

		expect(Symbol()).toBeSymbol();
	});

	it("should pass when given a named symbol", () => {
		expect.assertions(1);

		expect(Symbol("test")).toBeSymbol();
	});

	it("should fail when not given a symbol", () => {
		expect.assertions(2);

		expect(() => {
			expect(false).toBeSymbol();
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toBeSymbol", () => {
	it("should pass when not given a symbol", () => {
		expect.assertions(5);

		expect(false).never.toBeSymbol();
		expect("").never.toBeSymbol();
		expect(0).never.toBeSymbol();
		expect({}).never.toBeSymbol();
		expect(undefined).never.toBeSymbol();
	});

	it("should fail when given a symbol", () => {
		expect.assertions(2);

		expect(() => {
			expect(Symbol()).never.toBeSymbol();
		}).toThrowErrorMatchingSnapshot();
	});
});
