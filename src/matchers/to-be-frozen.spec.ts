import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-frozen";

expect.extend(matcher);

describe(".toBeFrozen", () => {
	it("should pass when given frozen object", () => {
		expect.assertions(1);

		expect(table.freeze({})).toBeFrozen();
	});

	it("should fail when given a non-frozen object", () => {
		expect.assertions(2);

		expect(() => {
			expect({}).toBeFrozen();
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toBeFrozen", () => {
	it("should pass when given a non-frozen object", () => {
		expect.assertions(1);

		expect({}).never.toBeFrozen();
	});

	it("should fail when given frozen object", () => {
		expect.assertions(2);

		expect(() => {
			expect(table.freeze({})).never.toBeFrozen();
		}).toThrowErrorMatchingSnapshot();
	});
});
