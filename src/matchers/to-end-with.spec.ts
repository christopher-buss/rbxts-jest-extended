import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-end-with";

expect.extend(matcher);

const helloWorld = "hello world";

describe(".toEndWith", () => {
	it("should pass when string ends with the expected suffix", () => {
		expect.assertions(1);

		expect(helloWorld).toEndWith("world");
	});

	it("should pass when string equals the expected suffix", () => {
		expect.assertions(1);

		expect("world").toEndWith("world");
	});

	it("should pass when given an empty string suffix", () => {
		expect.assertions(1);

		expect("hello").toEndWith("");
	});

	it("should fail when string does not end with the expected suffix", () => {
		expect.assertions(2);

		expect(() => {
			expect(helloWorld).toEndWith("hello");
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given a non-string value", () => {
		expect.assertions(2);

		expect(() => {
			expect(123).toEndWith("123");
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toEndWith", () => {
	it("should pass when string does not end with the expected suffix", () => {
		expect.assertions(1);

		expect(helloWorld).never.toEndWith("hello");
	});

	it("should fail when string ends with the expected suffix", () => {
		expect.assertions(2);

		expect(() => {
			expect(helloWorld).never.toEndWith("world");
		}).toThrowErrorMatchingSnapshot();
	});
});
