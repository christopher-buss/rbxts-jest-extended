import { describe, expect, it } from "@rbxts/jest-globals";
import { fromAny } from "@rbxts/jest-utils";

import * as matcher from "./to-contain-all-entries";

expect.extend(matcher);

const data = { a: "foo", b: "bar", c: "baz" };

describe(".toContainAllEntries", () => {
	it("should pass when object only contains all given entries", () => {
		expect.assertions(1);

		expect(data).toContainAllEntries([
			["a", "foo"],
			["b", "bar"],
			["c", "baz"],
		]);
	});

	it("should fail when object does not only contain all given entries", () => {
		expect.assertions(2);

		expect(() => {
			expect(data).toContainAllEntries([
				["a", "foo"],
				["b", "bar"],
			]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when actual is not an object", () => {
		expect.assertions(4);

		expect(() => {
			expect(undefined).toContainAllEntries(
				fromAny([
					["a", "foo"],
					["b", "bar"],
				]),
			);
		}).toThrowErrorMatchingSnapshot();

		expect(() => {
			expect(42).toContainAllEntries(
				fromAny([
					["a", "foo"],
					["b", "bar"],
				]),
			);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when actual is an array", () => {
		expect.assertions(2);

		expect(() => {
			expect(["foo", "bar", "baz"]).toContainAllEntries(
				fromAny([
					["a", "foo"],
					["b", "bar"],
					["c", "baz"],
				]),
			);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toContainAllEntries", () => {
	it("should pass when object does not only contain all given entries", () => {
		expect.assertions(1);

		expect(data).never.toContainAllEntries([
			["a", "qux"],
			["b", "bar"],
			["c", "baz"],
		]);
	});

	it("should fail when object only contains all given entries", () => {
		expect.assertions(2);

		expect(() => {
			expect(data).never.toContainAllEntries([
				["b", "bar"],
				["a", "foo"],
				["c", "baz"],
			]);
		}).toThrowErrorMatchingSnapshot();
	});
});
