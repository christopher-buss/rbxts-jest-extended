import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-include-repeated";

expect.extend(matcher);

const helloWorld = "hello world";

describe(".toIncludeRepeated", () => {
	it("should pass when string includes substring 1 time", () => {
		expect.assertions(1);

		expect(helloWorld).toIncludeRepeated("ell", 1);
	});

	it("should pass when string includes substring 3 times", () => {
		expect.assertions(1);

		expect(helloWorld).toIncludeRepeated("l", 3);
	});

	it("should not count overlapping occurrences", () => {
		expect.assertions(1);

		expect("aaa").toIncludeRepeated("aa", 1);
	});

	it("should fail when string does not include substring", () => {
		expect.assertions(2);

		expect(() => {
			expect(helloWorld).toIncludeRepeated("bob", 1);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when substring count does not match", () => {
		expect.assertions(2);

		expect(() => {
			expect(helloWorld).toIncludeRepeated("world", 2);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toIncludeRepeated", () => {
	it("should pass when string does not include substring", () => {
		expect.assertions(1);

		expect(helloWorld).never.toIncludeRepeated("bob", 1);
	});

	it("should pass when substring count does not match", () => {
		expect.assertions(1);

		expect(helloWorld).never.toIncludeRepeated("world", 2);
	});

	it("should fail when string includes substring the given times", () => {
		expect.assertions(2);

		expect(() => {
			expect(helloWorld).never.toIncludeRepeated("ell", 1);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when string includes substring the exact count", () => {
		expect.assertions(2);

		expect(() => {
			expect(helloWorld).never.toIncludeRepeated("l", 3);
		}).toThrowErrorMatchingSnapshot();
	});
});
