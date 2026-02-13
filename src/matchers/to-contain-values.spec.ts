import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-contain-values";

expect.extend(matcher);

const shallow = { bar: false, foo: 0, hello: "world" };
const deep = { donald: "duck", message: shallow };
const deepArray = { donald: "duck", message: [shallow] };

describe(".toContainValues", () => {
	it("should pass when given object contains primitive values", () => {
		expect.assertions(1);

		expect(shallow).toContainValues(["world", false]);
	});

	it("should pass when given object contains all values including objects", () => {
		expect.assertions(1);

		expect(deep).toContainValues([{ bar: false, foo: 0, hello: "world" }, "duck"]);
	});

	it("should pass when given object contains all values including arrays", () => {
		expect.assertions(1);

		expect(deepArray).toContainValues(["duck", [{ bar: false, foo: 0, hello: "world" }]]);
	});

	it("should fail when given object does not contain all primitive values", () => {
		expect.assertions(2);

		expect(() => {
			expect(shallow).toContainValues(["hello", 0, false]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given object does not contain all values including objects", () => {
		expect.assertions(2);

		expect(() => {
			expect(deep).toContainValues([{ hello: "world" }]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given object does not contain all values including arrays", () => {
		expect.assertions(2);

		expect(() => {
			expect(deepArray).toContainValues(["duck", [{ hello: "world" }]]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when actual is not an object", () => {
		expect.assertions(4);

		expect(() => {
			expect(undefined).toContainValues(["world", false]);
		}).toThrowErrorMatchingSnapshot();

		expect(() => {
			expect(42).toContainValues(["world", false]);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toContainValues", () => {
	it("should pass when given object does not contain all primitive values", () => {
		expect.assertions(1);

		expect(shallow).never.toContainValues(["foo", 0]);
	});

	it("should pass when given object does not contain all values including objects", () => {
		expect.assertions(1);

		expect(deep).never.toContainValues(["duck", { foo: "bar" }]);
	});

	it("should pass when given object does not contain all values including arrays", () => {
		expect.assertions(1);

		expect(deepArray).never.toContainValues(["duck", [{ foo: "bar" }]]);
	});

	it("should fail when given object contains primitive values", () => {
		expect.assertions(2);

		expect(() => {
			expect(shallow).never.toContainValues(["world", false]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given object contains all values including objects", () => {
		expect.assertions(2);

		expect(() => {
			expect(deep).never.toContainValues([{ bar: false, foo: 0, hello: "world" }, "duck"]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given object contains all values including arrays", () => {
		expect.assertions(2);

		expect(() => {
			expect(deepArray).never.toContainValues([
				"duck",
				[{ bar: false, foo: 0, hello: "world" }],
			]);
		}).toThrowErrorMatchingSnapshot();
	});
});
