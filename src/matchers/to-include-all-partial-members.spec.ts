import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-include-all-partial-members";

expect.extend(matcher);

describe(".toIncludeAllPartialMembers", () => {
	it("should pass when array values match the partial members of the set", () => {
		expect.assertions(1);

		expect([{ hello: "world" }, { baz: "qux", foo: "bar" }]).toIncludeAllPartialMembers([
			{ foo: "bar" },
		]);
	});

	it("should fail when array values do not contain any of the members of the set", () => {
		expect.assertions(2);

		expect(() => {
			expect([{ hello: "world" }, { baz: "qux", foo: "bar" }]).toIncludeAllPartialMembers([
				{ foo: "qux" },
			]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given object is not an array", () => {
		expect.assertions(2);

		expect(() => {
			expect(1).toIncludeAllPartialMembers([{ foo: "bar" }]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when expected object is not an array", () => {
		expect.assertions(2);

		expect(() => {
			expect([{ hello: "world" }, { baz: "qux", foo: "bar" }]).toIncludeAllPartialMembers(
				1 as unknown as ReadonlyArray<unknown>,
			);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toIncludeAllPartialMembers", () => {
	it("should pass when array values do not contain any members of the set", () => {
		expect.assertions(1);

		expect([{ hello: "world" }, { baz: "qux", foo: "bar" }]).never.toIncludeAllPartialMembers([
			{ foo: "qux" },
		]);
	});

	it("should pass when given object is not an array", () => {
		expect.assertions(1);

		expect(1).never.toIncludeAllPartialMembers([{ foo: "bar" }]);
	});

	it("should fail when array values match the members of the set", () => {
		expect.assertions(2);

		expect(() => {
			expect([
				{ hello: "world" },
				{ baz: "qux", foo: "bar" },
			]).never.toIncludeAllPartialMembers([{ foo: "bar" }]);
		}).toThrowErrorMatchingSnapshot();
	});
});
