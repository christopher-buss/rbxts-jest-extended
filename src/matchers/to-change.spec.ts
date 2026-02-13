import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-change";

expect.extend(matcher);

describe(".toChange", () => {
	it("should pass when given a mutator that changes the value", () => {
		expect.assertions(1);

		let value = 0;

		expect(() => {
			value += 1;
		}).toChange(() => value);
	});

	it("should fail when value does not change", () => {
		expect.assertions(2);

		const value = 0;

		expect(() => {
			expect(() => value).toChange(() => value);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toChange", () => {
	it("should pass when value does not change", () => {
		expect.assertions(1);

		const value = 0;

		expect(() => value).never.toChange(() => value);
	});

	it("should fail when value changes", () => {
		expect.assertions(2);

		let value = 0;

		expect(() => {
			expect(() => {
				value += 1;
			}).never.toChange(() => value);
		}).toThrowErrorMatchingSnapshot();
	});
});
