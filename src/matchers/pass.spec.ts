import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./pass";

expect.extend(matcher);

describe(".pass", () => {
	it("should pass without message", () => {
		expect.assertions(1);

		expect(undefined).pass();
	});

	it("should pass with message", () => {
		expect.assertions(1);

		expect(undefined).pass("this should pass!");
	});
});

describe(".never.pass", () => {
	it("should fail without message", () => {
		expect.assertions(2);

		expect(() => {
			expect(undefined).never.pass();
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail with message", () => {
		expect.assertions(2);

		expect(() => {
			expect(undefined).never.pass("This should not pass!");
		}).toThrowErrorMatchingSnapshot();
	});
});
