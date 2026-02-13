import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-contain-value";

expect.extend(matcher);

const shallow = { hello: "world" };
const deep = { message: shallow };
const deepArray = { message: [shallow] };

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

	it("should pass when given object contains array value", () => {
		expect.assertions(1);

		expect(deepArray).toContainValue([{ hello: "world" }]);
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
			expect(deep).toContainValue({ world: "hello" });
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given object does not contain array value", () => {
		expect.assertions(2);

		expect(() => {
			expect(deepArray).toContainValue([{ world: "hello" }]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when actual is not an object", () => {
		expect.assertions(4);

		expect(() => {
			expect(undefined).toContainValue("world");
		}).toThrowErrorMatchingSnapshot();

		expect(() => {
			expect(42).toContainValue("world");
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

		expect(deep).never.toContainValue({ foo: "bar" });
	});

	it("should pass when given object does not contain array value", () => {
		expect.assertions(1);

		expect(deepArray).never.toContainValue([{ foo: "bar" }]);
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

	it("should fail when given object contains array value", () => {
		expect.assertions(2);

		expect(() => {
			expect(deepArray).never.toContainValue([{ hello: "world" }]);
		}).toThrowErrorMatchingSnapshot();
	});
});
