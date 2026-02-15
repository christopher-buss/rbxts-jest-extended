import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./fail";

expect.extend(matcher);

describe(".fail", () => {
	it("should fail without message", () => {
		expect.assertions(2);

		expect(() => {
			expect(undefined).fail();
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail with message", () => {
		expect.assertions(2);

		expect(() => {
			expect(undefined).fail("This shouldn't fail!");
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.fail", () => {
	it("should pass without message", () => {
		expect.assertions(1);

		expect(undefined).never.fail();
	});

	it("should pass with message", () => {
		expect.assertions(1);

		expect(undefined).never.fail("this should fail!");
	});
});
