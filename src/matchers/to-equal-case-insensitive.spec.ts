import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-equal-case-insensitive";

expect.extend(matcher);

const AAAA = "aaaa";
const HELLO_WORLD = "hello world";

describe(".toEqualCaseInsensitive", () => {
	it("should pass when strings are equal despite case", () => {
		expect.assertions(4);

		expect("a").toEqualCaseInsensitive("A");
		expect("aaAA").toEqualCaseInsensitive(AAAA);
		expect("HELLO WORLD").toEqualCaseInsensitive(HELLO_WORLD);
		expect(HELLO_WORLD).toEqualCaseInsensitive("HELLO WORLD");
	});

	it("should fail when strings do not match ignoring case", () => {
		expect.assertions(2);

		expect(() => {
			expect(AAAA).toEqualCaseInsensitive("bbbb");
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toEqualCaseInsensitive", () => {
	it("should pass when strings do not match", () => {
		expect.assertions(1);

		expect(HELLO_WORLD).never.toEqualCaseInsensitive("hello");
	});

	it("should fail when strings match ignoring case", () => {
		expect.assertions(2);

		expect(() => {
			expect(AAAA).never.toEqualCaseInsensitive(AAAA);
		}).toThrowErrorMatchingSnapshot();
	});
});
