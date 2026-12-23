import { describe, expect, it } from "@rbxts/jest-globals";
import { fromAny } from "@rbxts/jest-utils";

import * as matcher from "./to-contain-value";

expect.extend(matcher);

const shallow = { hello: "world" };
const deep = { message: shallow };

describe(".toContainValue", () => {
	it("should pass when given object contains primitive value", () => {
		expect.assertions(1);

		expect(shallow).toContainValue("world");
	});

	it("should pass when given object contains falsy primitive value", () => {
		expect.assertions(1);

		expect({ foo: false }).toContainValue(false);
	});

	it("should pass when given object contains object value", () => {
		expect.assertions(1);

		expect(deep).toContainValue({ hello: "world" });
	});

	it("should pass when an asymmetric matcher inside the value matches", () => {
		expect.assertions(1);

		expect(deep).toContainValue({ hello: expect.any("string") });
	});

	it("should fail when given object does not contain primitive value", () => {
		expect.assertions(2);

		expect(() => {
			expect(shallow).toContainValue("hello");
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given object does not contain object value", () => {
		expect.assertions(2);

		expect(() => {
			expect(deep).toContainValue(fromAny({ world: "hello" }));
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when actual is not an object", () => {
		expect.assertions(4);

		expect(() => {
			expect(undefined).toContainValue(fromAny("world"));
		}).toThrowErrorMatchingSnapshot();

		expect(() => {
			expect(42).toContainValue(fromAny("world"));
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when actual is an array", () => {
		expect.assertions(2);

		expect(() => {
			expect(["world"]).toContainValue(fromAny("world"));
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toContainValue", () => {
	it("should pass when given object does not contain primitive value", () => {
		expect.assertions(1);

		expect(shallow).never.toContainValue("foo");
	});

	it("should pass when given object does not contain object value", () => {
		expect.assertions(1);

		expect(deep).never.toContainValue(fromAny({ foo: "bar" }));
	});

	it("should fail when given object contains primitive value", () => {
		expect.assertions(2);

		expect(() => {
			expect(shallow).never.toContainValue("world");
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given object contains object value", () => {
		expect.assertions(2);

		expect(() => {
			expect(deep).never.toContainValue({ hello: "world" });
		}).toThrowErrorMatchingSnapshot();
	});
});
