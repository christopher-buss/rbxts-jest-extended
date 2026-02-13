import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-include";

expect.extend(matcher);

const helloWorld = "hello world";

describe(".toInclude", () => {
	it("should pass when string includes the expected substring", () => {
		expect.assertions(1);

		expect(helloWorld).toInclude("llo wor");
	});

	it("should pass when string equals the expected substring", () => {
		expect.assertions(1);

		expect(helloWorld).toInclude(helloWorld);
	});

	it("should pass when given an empty string substring", () => {
		expect.assertions(1);

		expect("hello").toInclude("");
	});

	it("should fail when string does not include the expected substring", () => {
		expect.assertions(2);

		expect(() => {
			expect(helloWorld).toInclude("foo");
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given a non-string value", () => {
		expect.assertions(2);

		expect(() => {
			expect(123).toInclude("123");
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toInclude", () => {
	it("should pass when string does not include the expected substring", () => {
		expect.assertions(1);

		expect(helloWorld).never.toInclude("foo");
	});

	it("should fail when string includes the expected substring", () => {
		expect.assertions(2);

		expect(() => {
			expect(helloWorld).never.toInclude("llo");
		}).toThrowErrorMatchingSnapshot();
	});
});
