import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-include-same-partial-members";

expect.extend(matcher);

describe(".toIncludeSamePartialMembers", () => {
	it("should pass when array values match the partial members of the set", () => {
		expect.assertions(1);

		expect([{ hello: "world" }, { baz: "qux", foo: "bar" }]).toIncludeSamePartialMembers([
			{ hello: "world" },
			{ foo: "bar" },
		]);
	});

	it("should pass when array values match the partial members in different order", () => {
		expect.assertions(1);

		expect([{ hello: "world" }, { baz: "qux", foo: "bar" }]).toIncludeSamePartialMembers([
			{ foo: "bar" },
			{ hello: "world" },
		]);
	});

	it("should fail when array values do not contain any of the members of the set", () => {
		expect.assertions(2);

		expect(() => {
			expect([{ hello: "world" }, { baz: "qux", foo: "bar" }]).toIncludeSamePartialMembers([
				{ foo: "qux" },
			]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when array values contain only some members of the set", () => {
		expect.assertions(2);

		expect(() => {
			expect([{ hello: "world" }, { baz: "qux", foo: "bar" }]).toIncludeSamePartialMembers([
				{ hello: "world" },
			]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given object is not an array", () => {
		expect.assertions(2);

		expect(() => {
			expect(1).toIncludeSamePartialMembers([{ foo: "bar" }]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when expected object is not an array", () => {
		expect.assertions(2);

		expect(() => {
			expect([{ hello: "world" }]).toIncludeSamePartialMembers(
				1 as unknown as ReadonlyArray<unknown>,
			);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toIncludeSamePartialMembers", () => {
	it("should pass when array values do not contain any members of the set", () => {
		expect.assertions(1);

		expect([{ hello: "world" }, { baz: "qux", foo: "bar" }]).never.toIncludeSamePartialMembers([
			{ foo: "qux" },
		]);
	});

	it("should pass when array values contain only some members of the set", () => {
		expect.assertions(1);

		expect([{ hello: "world" }, { baz: "qux", foo: "bar" }]).never.toIncludeSamePartialMembers([
			{ hello: "world" },
		]);
	});

	it("should pass when given object is not an array", () => {
		expect.assertions(1);

		expect(1).never.toIncludeSamePartialMembers([{ foo: "bar" }]);
	});

	it("should fail when array values match the members of the set", () => {
		expect.assertions(2);

		expect(() => {
			expect([
				{ hello: "world" },
				{ baz: "qux", foo: "bar" },
			]).never.toIncludeSamePartialMembers([{ hello: "world" }, { foo: "bar" }]);
		}).toThrowErrorMatchingSnapshot();
	});
});
