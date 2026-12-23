import { describe, expect, it } from "@rbxts/jest-globals";
import { fromAny } from "@rbxts/jest-utils";

import * as matcher from "./to-contain-any-values";

expect.extend(matcher);

const data = { a: "foo", b: "bar", c: "baz" };

describe(".toContainAnyValues", () => {
	it("should pass when given object contains value", () => {
		expect.assertions(4);

		expect(data).toContainAnyValues(["foo"]);
		expect(data).toContainAnyValues(["foo", "fax"]);
		expect(data).toContainAnyValues(["qux", "bar"]);
		expect(data).toContainAnyValues(["qux", "baz", "rod"]);
	});

	it("should fail when given object does not contain single value", () => {
		expect.assertions(2);

		expect(() => {
			expect(data).toContainAnyValues(["fax"]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given object does not contain any values", () => {
		expect.assertions(4);

		expect(() => {
			expect(data).toContainAnyValues(["fax", "rom"]);
		}).toThrowErrorMatchingSnapshot();

		expect(() => {
			expect(data).toContainAnyValues(["dae", "mur", "zoe"]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when actual is not an object", () => {
		expect.assertions(4);

		expect(() => {
			expect(undefined).toContainAnyValues(fromAny(["foo"]));
		}).toThrowErrorMatchingSnapshot();

		expect(() => {
			expect(42).toContainAnyValues(fromAny(["foo"]));
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when actual is an array", () => {
		expect.assertions(2);

		expect(() => {
			expect(["foo"]).toContainAnyValues(fromAny(["foo"]));
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toContainAnyValues", () => {
	it("should pass when given object does not contain value", () => {
		expect.assertions(2);

		expect(data).never.toContainAnyValues(["qux"]);
		expect(data).never.toContainAnyValues(["bui", "mur"]);
	});

	it("should fail when given object contains value", () => {
		expect.assertions(4);

		expect(() => {
			expect(data).never.toContainAnyValues(["baz"]);
		}).toThrowErrorMatchingSnapshot();

		expect(() => {
			expect(data).never.toContainAnyValues(["foo", "bar"]);
		}).toThrowErrorMatchingSnapshot();
	});
});
