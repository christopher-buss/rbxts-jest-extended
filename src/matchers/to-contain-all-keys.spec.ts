import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-contain-all-keys";

expect.extend(matcher);

const data = { a: "hello", b: "world" };

describe(".toContainAllKeys", () => {
	it("should pass when given object contains all keys", () => {
		expect.assertions(1);

		expect(data).toContainAllKeys(["a", "b"]);
	});

	it("should fail when given object does not contain all keys", () => {
		expect.assertions(2);

		expect(() => {
			expect(data).toContainAllKeys(["a"]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given an empty object", () => {
		expect.assertions(2);

		expect(() => {
			expect({}).toContainAllKeys(["a"]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when keys match but there are additional keys", () => {
		expect.assertions(2);

		expect(() => {
			expect(data).toContainAllKeys(["a", "c"]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when actual is not an object", () => {
		expect.assertions(4);

		expect(() => {
			expect(undefined).toContainAllKeys(["a", "b"]);
		}).toThrowErrorMatchingSnapshot();

		expect(() => {
			expect(42).toContainAllKeys(["a", "b"]);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toContainAllKeys", () => {
	it("should pass when given object does not contain all keys", () => {
		expect.assertions(1);

		expect(data).never.toContainAllKeys(["a"]);
	});

	it("should fail when given object contains all keys", () => {
		expect.assertions(2);

		expect(() => {
			expect(data).never.toContainAllKeys(["b", "a"]);
		}).toThrowErrorMatchingSnapshot();
	});
});
