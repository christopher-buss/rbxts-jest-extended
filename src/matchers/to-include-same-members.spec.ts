import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-include-same-members";

expect.extend(matcher);

describe(".toIncludeSameMembers", () => {
	it("should pass when arrays are empty", () => {
		expect.assertions(1);

		expect([]).toIncludeSameMembers([]);
	});

	it("should pass when arrays match", () => {
		expect.assertions(2);

		expect([1, 2, 3]).toIncludeSameMembers([1, 2, 3]);
		expect([{ foo: "bar" }, { baz: "qux" }]).toIncludeSameMembers([
			{ foo: "bar" },
			{ baz: "qux" },
		]);
	});

	it("should pass when arrays match in a different order", () => {
		expect.assertions(2);

		expect([1, 2, 3]).toIncludeSameMembers([3, 1, 2]);
		expect([{ foo: "bar" }, { baz: "qux" }]).toIncludeSameMembers([
			{ baz: "qux" },
			{ foo: "bar" },
		]);
	});

	it("should fail when the arrays are not equal in length", () => {
		expect.assertions(2);

		expect(() => {
			expect([1, 2]).toIncludeSameMembers([1]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when actual is not an array", () => {
		expect.assertions(2);

		expect(() => {
			expect(4).toIncludeSameMembers([1]);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toIncludeSameMembers", () => {
	it("should fail when array contents match", () => {
		expect.assertions(2);

		expect(() => {
			expect([1]).never.toIncludeSameMembers([1]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should pass when the arrays are different in length", () => {
		expect.assertions(2);

		expect([1, 2, 3]).never.toIncludeSameMembers([1, 2]);
		expect([{ foo: "bar" }, { baz: "qux" }]).never.toIncludeSameMembers([{ hello: "world" }]);
	});

	it("should pass when given object is not an array", () => {
		expect.assertions(1);

		expect(4).never.toIncludeSameMembers([4, 5, 6]);
	});

	it("should pass when arrays do not match", () => {
		expect.assertions(5);

		expect([]).never.toIncludeSameMembers([1]);
		expect([1]).never.toIncludeSameMembers([1, 1]);
		expect([1, 2]).never.toIncludeSameMembers([1, 2, 2]);
		expect([1, 2, 3]).never.toIncludeSameMembers([2, 3, 4]);
		expect([1, 2]).never.toIncludeSameMembers([3, 4]);
	});
});
