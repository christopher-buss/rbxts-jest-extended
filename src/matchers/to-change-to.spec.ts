import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-change-to";

expect.extend(matcher);

describe(".toChangeTo", () => {
	it("should pass when value changes to the expected value", () => {
		expect.assertions(1);

		let value = 0;

		expect(() => {
			value = 1;
		}).toChangeTo(() => value, 1);
	});

	it("should pass when a string value changes to the expected value", () => {
		expect.assertions(1);

		let value = "hello";

		expect(() => {
			value = "world";
		}).toChangeTo(() => value, "world");
	});

	it("should fail when value does not change to the expected value", () => {
		expect.assertions(2);

		const value = 0;

		expect(() => {
			expect(() => value).toChangeTo(() => value, 1);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when expecting a value to change to its original state", () => {
		expect.assertions(2);

		const value = 42;

		expect(() => {
			expect(() => {}).toChangeTo(() => value, 42);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toChangeTo", () => {
	it("should pass when value does not change to the expected value", () => {
		expect.assertions(1);

		const value = 0;

		expect(() => value).never.toChangeTo(() => value, 1);
	});

	it("should fail when value changes to the expected value", () => {
		expect.assertions(2);

		let value = 0;

		expect(() => {
			expect(() => {
				value = 1;
			}).never.toChangeTo(() => value, 1);
		}).toThrowErrorMatchingSnapshot();
	});
});
