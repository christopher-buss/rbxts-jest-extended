import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-contain-all-values";

expect.extend(matcher);

const shallow = { bar: false, foo: 0, hello: "world" };
const deep = { donald: "duck", message: shallow };
const deepArray = { donald: "duck", message: [shallow] };

describe(".toContainAllValues", () => {
	it("should pass when given object contains all primitive values", () => {
		expect.assertions(1);

		expect(shallow).toContainAllValues(["world", 0, false]);
	});

	it("should pass when given object contains all values including objects", () => {
		expect.assertions(1);

		expect(deep).toContainAllValues([{ bar: false, foo: 0, hello: "world" }, "duck"]);
	});

	it("should pass when given object contains all values including arrays", () => {
		expect.assertions(1);

		expect(deepArray).toContainAllValues(["duck", [{ bar: false, foo: 0, hello: "world" }]]);
	});

	it("should fail when given object does not contain all primitive values", () => {
		expect.assertions(4);

		expect(() => {
			expect(shallow).toContainAllValues(["hello", 0, false]);
		}).toThrowErrorMatchingSnapshot();

		expect(() => {
			expect(shallow).toContainAllValues(["world", 0]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given object does not contain all values including objects", () => {
		expect.assertions(2);

		expect(() => {
			expect(deep).toContainAllValues([{ hello: "world" }]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given object does not contain all values including arrays", () => {
		expect.assertions(2);

		expect(() => {
			expect(deepArray).toContainAllValues(["duck", [{ hello: "world" }]]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when actual is not an object", () => {
		expect.assertions(4);

		expect(() => {
			expect(undefined).toContainAllValues(["world", 0, false]);
		}).toThrowErrorMatchingSnapshot();

		expect(() => {
			expect(42).toContainAllValues(["world", 0, false]);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toContainAllValues", () => {
	it("should pass when given object does not contain all primitive values", () => {
		expect.assertions(1);

		expect(shallow).never.toContainAllValues(["foo", 0]);
	});

	it("should pass when given object does not contain all values including objects", () => {
		expect.assertions(1);

		expect(deep).never.toContainAllValues(["duck", { foo: "bar" }]);
	});

	it("should pass when given object does not contain all values including arrays", () => {
		expect.assertions(1);

		expect(deepArray).never.toContainAllValues(["duck", [{ foo: "bar" }]]);
	});

	it("should fail when given object contains all primitive values", () => {
		expect.assertions(2);

		expect(() => {
			expect(shallow).never.toContainAllValues(["world", 0, false]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given object contains all values including objects", () => {
		expect.assertions(2);

		expect(() => {
			expect(deep).never.toContainAllValues([{ bar: false, foo: 0, hello: "world" }, "duck"]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given object contains all values including arrays", () => {
		expect.assertions(2);

		expect(() => {
			expect(deepArray).never.toContainAllValues([
				"duck",
				[{ bar: false, foo: 0, hello: "world" }],
			]);
		}).toThrowErrorMatchingSnapshot();
	});
});
