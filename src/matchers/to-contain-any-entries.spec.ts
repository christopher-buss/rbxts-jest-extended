import { describe, expect, it } from "@rbxts/jest-globals";
import { fromAny } from "@rbxts/jest-utils";

import * as matcher from "./to-contain-any-entries";

expect.extend(matcher);

const data = { a: "foo", b: "bar", c: "baz" };

describe(".toContainAnyEntries", () => {
	it("should pass when object contains at least one of the given entries", () => {
		expect.assertions(1);

		expect(data).toContainAnyEntries([
			["a", "qux"],
			["a", "foo"],
		]);
	});

	it("should fail when object does not contain any of the given entries", () => {
		expect.assertions(2);

		expect(() => {
			expect(data).toContainAnyEntries([
				["a", "qux"],
				["b", "foo"],
			]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when actual is not an object", () => {
		expect.assertions(4);

		expect(() => {
			expect(undefined).toContainAnyEntries(
				fromAny([
					["a", "qux"],
					["a", "foo"],
				]),
			);
		}).toThrowErrorMatchingSnapshot();

		expect(() => {
			expect(42).toContainAnyEntries(
				fromAny([
					["a", "qux"],
					["a", "foo"],
				]),
			);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when actual is an array", () => {
		expect.assertions(2);

		expect(() => {
			expect(["foo"]).toContainAnyEntries(fromAny([["a", "foo"]]));
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toContainAnyEntries", () => {
	it("should pass when object does not contain any of the given entries", () => {
		expect.assertions(1);

		expect(data).never.toContainAnyEntries([
			["a", "qux"],
			["b", "foo"],
		]);
	});

	it("should fail when object contains at least one of the given entries", () => {
		expect.assertions(2);

		expect(() => {
			expect(data).never.toContainAnyEntries([
				["a", "qux"],
				["a", "foo"],
			]);
		}).toThrowErrorMatchingSnapshot();
	});
});
