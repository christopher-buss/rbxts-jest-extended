import { describe, expect, it } from "@rbxts/jest-globals";
import { fromAny } from "@rbxts/jest-utils";

import * as matcher from "./to-contain-entry";

expect.extend(matcher);

const data = { a: "foo", b: "bar", c: "baz" };

describe(".toContainEntry", () => {
	it("should pass when object contains given entry", () => {
		expect.assertions(3);

		expect(data).toContainEntry(["a", "foo"]);
		expect(data).toContainEntry(["b", "bar"]);
		expect(data).toContainEntry(["c", "baz"]);
	});

	it("should fail when object does not contain given entry", () => {
		expect.assertions(2);

		expect(() => {
			expect(data).toContainEntry(["b", "foo"]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when actual is an array", () => {
		expect.assertions(2);

		expect(() => {
			expect(["foo"]).toContainEntry(fromAny(["a", "foo"]));
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toContainEntry", () => {
	it("should pass when object does not contain given entry", () => {
		expect.assertions(1);

		expect(data).never.toContainEntry(["a", "qux"]);
	});

	it("should fail when object contains given entry", () => {
		expect.assertions(2);

		expect(() => {
			expect(data).never.toContainEntry(["b", "bar"]);
		}).toThrowErrorMatchingSnapshot();
	});
});
