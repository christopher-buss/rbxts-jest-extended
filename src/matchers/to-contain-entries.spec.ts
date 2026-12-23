import { describe, expect, it } from "@rbxts/jest-globals";
import { fromAny } from "@rbxts/jest-utils";

import * as matcher from "./to-contain-entries";

expect.extend(matcher);

const data = { a: "foo", b: "bar", c: "baz" };

describe(".toContainEntries", () => {
	it("should pass when object contains all given entries", () => {
		expect.assertions(1);

		expect(data).toContainEntries([
			["c", "baz"],
			["a", "foo"],
		]);
	});

	it("should fail when object does not contain all given entries", () => {
		expect.assertions(2);

		expect(() => {
			expect(data).toContainEntries([
				["b", "foo"],
				["a", "foo"],
			]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when actual is an array", () => {
		expect.assertions(2);

		expect(() => {
			expect(["foo", "bar"]).toContainEntries(
				fromAny([
					["a", "foo"],
					["b", "bar"],
				]),
			);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toContainEntries", () => {
	it("should pass when object does not contain all given entries", () => {
		expect.assertions(1);

		expect(data).never.toContainEntries([["a", "qux"]]);
	});

	it("should fail when object contains all given entries", () => {
		expect.assertions(2);

		expect(() => {
			expect(data).never.toContainEntries([
				["b", "bar"],
				["c", "baz"],
			]);
		}).toThrowErrorMatchingSnapshot();
	});
});
