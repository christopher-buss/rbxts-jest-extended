import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-include-all-members";

expect.extend(matcher);

describe(".toIncludeAllMembers", () => {
	const array1 = [1, 2, 3];
	const array2 = [1, 2, 2];

	it("should pass when array values match the members of the set", () => {
		expect.assertions(3);

		expect(array1).toIncludeAllMembers([2, 1, 3]);
		expect(array2).toIncludeAllMembers([2, 1]);
		expect([{ foo: "bar" }, { baz: "qux" }]).toIncludeAllMembers([{ foo: "bar" }]);
	});

	it("should fail when array values do not contain any of the members of the set", () => {
		expect.assertions(2);

		expect(() => {
			expect([4, 5, 6]).toIncludeAllMembers([1, 2, 3]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given object is not an array", () => {
		expect.assertions(2);

		expect(() => {
			expect(2).toIncludeAllMembers([1, 2, 3]);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toIncludeAllMembers", () => {
	const array1 = [1, 2, 3];

	it("should pass when array values do not contain any members of the set", () => {
		expect.assertions(2);

		expect(array1).never.toIncludeAllMembers([4, 5, 6]);
		expect([{ foo: "bar" }, { baz: "qux" }]).never.toIncludeAllMembers([{ hello: "world" }]);
	});

	it("should pass when given object is not an array", () => {
		expect.assertions(1);

		expect(4).never.toIncludeAllMembers([4, 5, 6]);
	});

	it("should fail when array values match the members of the set", () => {
		expect.assertions(2);

		expect(() => {
			expect(array1).never.toIncludeAllMembers([2, 1, 3]);
		}).toThrowErrorMatchingSnapshot();
	});
});
