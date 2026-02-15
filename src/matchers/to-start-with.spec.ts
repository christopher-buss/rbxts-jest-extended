import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-start-with";

expect.extend(matcher);

const helloWorld = "hello world";

describe(".toStartWith", () => {
	it("should pass when string starts with the expected prefix", () => {
		expect.assertions(1);

		expect(helloWorld).toStartWith("hello");
	});

	it("should pass when string equals the expected prefix", () => {
		expect.assertions(1);

		expect("hello").toStartWith("hello");
	});

	it("should pass when given an empty string prefix", () => {
		expect.assertions(1);

		expect("hello").toStartWith("");
	});

	it("should fail when string does not start with the expected prefix", () => {
		expect.assertions(2);

		expect(() => {
			expect(helloWorld).toStartWith("world");
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given a non-string value", () => {
		expect.assertions(2);

		expect(() => {
			expect(123).toStartWith("123");
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toStartWith", () => {
	it("should pass when string does not start with the expected prefix", () => {
		expect.assertions(1);

		expect(helloWorld).never.toStartWith("world");
	});

	it("should fail when string starts with the expected prefix", () => {
		expect.assertions(2);

		expect(() => {
			expect(helloWorld).never.toStartWith("hello");
		}).toThrowErrorMatchingSnapshot();
	});
});
