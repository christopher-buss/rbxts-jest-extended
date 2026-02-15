import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-empty";

expect.extend(matcher);

describe(".toBeEmpty", () => {
	it("should pass when given empty string", () => {
		expect.assertions(1);

		expect("").toBeEmpty();
	});

	it("should pass when given empty array", () => {
		expect.assertions(1);

		expect([]).toBeEmpty();
	});

	it("should pass when given empty object", () => {
		expect.assertions(1);

		expect({}).toBeEmpty();
	});

	it("should fail when given non-empty string", () => {
		expect.assertions(2);

		expect(() => {
			expect("string").toBeEmpty();
		}).toThrow("toBeEmpty");
	});

	it("should fail when given non-empty array", () => {
		expect.assertions(2);

		expect(() => {
			expect([1, 2]).toBeEmpty();
		}).toThrow("toBeEmpty");
	});

	it("should fail when given non-empty object", () => {
		expect.assertions(2);

		expect(() => {
			expect({ foo: "bar" }).toBeEmpty();
		}).toThrow("toBeEmpty");
	});
});

describe(".never.toBeEmpty", () => {
	it("should pass when given a non-empty string", () => {
		expect.assertions(1);

		expect("string").never.toBeEmpty();
	});

	it("should pass when given a non-empty array", () => {
		expect.assertions(1);

		expect([1, 2]).never.toBeEmpty();
	});

	it("should pass when given a non-empty object", () => {
		expect.assertions(1);

		expect({ foo: "bar" }).never.toBeEmpty();
	});

	it("should fail when given empty string", () => {
		expect.assertions(2);

		expect(() => {
			expect("").never.toBeEmpty();
		}).toThrow("toBeEmpty");
	});

	it("should fail when given empty array", () => {
		expect.assertions(2);

		expect(() => {
			expect([]).never.toBeEmpty();
		}).toThrow("toBeEmpty");
	});

	it("should fail when given empty object", () => {
		expect.assertions(2);

		expect(() => {
			expect({}).never.toBeEmpty();
		}).toThrow("toBeEmpty");
	});
});
