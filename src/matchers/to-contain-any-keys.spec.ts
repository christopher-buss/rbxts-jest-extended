import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-contain-any-keys";

expect.extend(matcher);

const testObject = { name: "Steve the Pirate", age: 37 };

describe(".toContainAnyKeys", () => {
	it("should pass when object contains one or more keys", () => {
		expect.assertions(1);

		expect(testObject).toContainAnyKeys(["name"]);
	});

	it("should fail when object does not contain any keys", () => {
		expect.assertions(2);

		expect(() => {
			expect(testObject).toContainAnyKeys(["occupation"]);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when actual is an array", () => {
		expect.assertions(2);

		expect(() => {
			expect(["name"]).toContainAnyKeys(["name"]);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toContainAnyKeys", () => {
	it("should pass when object does not contain any keys", () => {
		expect.assertions(1);

		expect(testObject).never.toContainAnyKeys(["occupation"]);
	});

	it("should fail when object contains one or more keys", () => {
		expect.assertions(2);

		expect(() => {
			expect(testObject).never.toContainAnyKeys(["name", "age"]);
		}).toThrowErrorMatchingSnapshot();
	});
});
