import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-contain-key";

expect.extend(matcher);

const data = { hello: "world" };

describe(".toContainKey", () => {
	it("should pass when given object contains key", () => {
		expect.assertions(1);

		expect(data).toContainKey("hello");
	});

	it("should fail when given object does not contain key", () => {
		expect.assertions(2);

		expect(() => {
			expect(data).toContainKey("missing");
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when actual is not an object", () => {
		expect.assertions(4);

		expect(() => {
			expect(undefined).toContainKey("hello");
		}).toThrowErrorMatchingSnapshot();

		expect(() => {
			expect(42).toContainKey("hello");
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when actual is an array", () => {
		expect.assertions(2);

		expect(() => {
			expect(["hello"]).toContainKey("hello");
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toContainKey", () => {
	it("should pass when given object does not contain key", () => {
		expect.assertions(1);

		expect(data).never.toContainKey("missing");
	});

	it("should fail when given object contains key", () => {
		expect.assertions(2);

		expect(() => {
			expect(data).never.toContainKey("hello");
		}).toThrowErrorMatchingSnapshot();
	});
});
