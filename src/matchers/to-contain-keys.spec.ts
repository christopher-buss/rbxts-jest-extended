import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-contain-keys";

expect.extend(matcher);

const data = { a: "foo", b: "bar", c: "baz" };

describe(".toContainKeys", () => {
	it("should pass when object contains all keys", () => {
		expect.assertions(1);

		expect(data).toContainKeys(["b", "c"]);
	});

	it("should fail when object does not contain all keys", () => {
		expect.assertions(2);

		expect(() => {
			expect(data).toContainKeys(["a", "d"]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when actual is an array", () => {
		expect.assertions(2);

		expect(() => {
			expect(["foo", "bar"]).toContainKeys(["foo", "bar"]);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toContainKeys", () => {
	it("should pass when object does not contain all keys", () => {
		expect.assertions(1);

		expect(data).never.toContainKeys(["d"]);
	});

	it("should fail when object contains all keys", () => {
		expect.assertions(2);

		expect(() => {
			expect(data).never.toContainKeys(["a", "b", "c"]);
		}).toThrowErrorMatchingSnapshot();
	});
});
