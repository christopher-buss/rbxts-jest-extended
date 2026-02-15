import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-include-multiple";

expect.extend(matcher);

const helloWorld = "hello world";

describe(".toIncludeMultiple", () => {
	it("should pass when string includes all substrings", () => {
		expect.assertions(1);

		expect(helloWorld).toIncludeMultiple(["world", "hello"]);
	});

	it("should fail when string does not include all substrings", () => {
		expect.assertions(2);

		expect(() => {
			expect(helloWorld).toIncludeMultiple(["hello", "world", "bob"]);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toIncludeMultiple", () => {
	it("should pass when string does not include all substrings", () => {
		expect.assertions(1);

		expect(helloWorld).never.toIncludeMultiple(["world", "hello", "bob"]);
	});

	it("should fail when string includes all substrings", () => {
		expect.assertions(2);

		expect(() => {
			expect(helloWorld).never.toIncludeMultiple(["hello", "world"]);
		}).toThrowErrorMatchingSnapshot();
	});
});
