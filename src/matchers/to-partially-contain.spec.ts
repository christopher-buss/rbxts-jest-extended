import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-partially-contain";

expect.extend(matcher);

const item = { baz: "qux", foo: "bar" };

describe(".toPartiallyContain", () => {
	it("should pass when array contains an object with all properties of the expected object", () => {
		expect.assertions(1);

		expect([{ bax: "zax", baz: "qux", foo: "bar" }]).toPartiallyContain(item);
	});
});

describe(".never.toPartiallyContain", () => {
	it("should fail when array contains an object with all properties of the expected object", () => {
		expect.assertions(2);

		expect(() => {
			expect([{ bax: "zax", baz: "qux", foo: "bar" }]).never.toPartiallyContain(item);
		}).toThrowErrorMatchingSnapshot();
	});
});
