import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-change-by";

expect.extend(matcher);

describe(".toChangeBy", () => {
	it("should pass when value changes by the default amount of 1", () => {
		expect.assertions(1);

		let value = 0;

		expect(() => {
			value += 1;
		}).toChangeBy(() => value);
	});

	it("should pass when value changes by the given amount", () => {
		expect.assertions(1);

		let value = 0;

		expect(() => {
			value -= 1;
		}).toChangeBy(() => value, -1);
	});

	it("should pass when value changes by a larger amount", () => {
		expect.assertions(1);

		let value = 0;

		expect(() => {
			value += 5;
		}).toChangeBy(() => value, 5);
	});

	it("should fail when value does not change by the expected amount", () => {
		expect.assertions(2);

		const value = 0;

		expect(() => {
			expect(() => value).toChangeBy(() => value);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toChangeBy", () => {
	it("should pass when value does not change by the expected amount", () => {
		expect.assertions(1);

		const value = 0;

		expect(() => value).never.toChangeBy(() => value, 1);
	});

	it("should fail when value changes by the expected amount", () => {
		expect.assertions(2);

		let value = 0;

		expect(() => {
			expect(() => {
				value += 1;
			}).never.toChangeBy(() => value);
		}).toThrowErrorMatchingSnapshot();
	});
});
