import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-include-any-members";

expect.extend(matcher);

const shallow = { hello: "world" };
const deep = { message: shallow };

describe(".toIncludeAnyMembers", () => {
	it("should pass when given array is a subset", () => {
		expect.assertions(1);

		expect([2, 3]).toIncludeAnyMembers([1, 2, 3]);
	});

	it("should pass when given array contains some of the members", () => {
		expect.assertions(1);

		expect([1, 2, 3]).toIncludeAnyMembers([2, 3, 4]);
	});

	it("should pass when given array contains object value", () => {
		expect.assertions(1);

		expect([shallow]).toIncludeAnyMembers([shallow, deep]);
	});

	it("should fail when given array does not contain any members", () => {
		expect.assertions(2);

		expect(() => {
			expect([4, 5, 6]).toIncludeAnyMembers([1, 2, 3]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given object is not an array", () => {
		expect.assertions(2);

		expect(() => {
			expect(7).toIncludeAnyMembers([1, 2, 3]);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toIncludeAnyMembers", () => {
	it("should pass when given array does not contain primitive value", () => {
		expect.assertions(1);

		expect(["foo", "bar"]).never.toIncludeAnyMembers(["hello", "world"]);
	});

	it("should pass when given array does not contain object value", () => {
		expect.assertions(1);

		expect([{ hello: "world" }]).never.toIncludeAnyMembers([{ world: "hello" }]);
	});

	it("should pass when given object is not array", () => {
		expect.assertions(1);

		expect(7).never.toIncludeAnyMembers([7]);
	});

	it("should fail when given object contains primitive value", () => {
		expect.assertions(2);

		expect(() => {
			expect([7]).never.toIncludeAnyMembers([7, 8]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given array contains object value", () => {
		expect.assertions(2);

		expect(() => {
			expect([{ foo: "bar" }]).never.toIncludeAnyMembers([{ foo: "bar" }]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given array contains array value", () => {
		expect.assertions(2);

		expect(() => {
			expect([[shallow]]).never.toIncludeAnyMembers([[shallow], 7]);
		}).toThrowErrorMatchingSnapshot();
	});
});
