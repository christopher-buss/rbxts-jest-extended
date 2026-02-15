import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-boolean";

expect.extend(matcher);

describe(".toBeBoolean", () => {
	it("should pass when given false", () => {
		expect.assertions(1);

		expect(false).toBeBoolean();
	});

	it("should pass when given true", () => {
		expect.assertions(1);

		expect(true).toBeBoolean();
	});

	it("should fail when not given a boolean", () => {
		expect.assertions(2);

		expect(() => {
			expect(1).toBeBoolean();
		}).toThrow("toBeBoolean");
	});
});

describe(".never.toBeBoolean", () => {
	it.each([["true"], [0], [{}], [[]], [undefined]])(
		"should pass when not given a boolean: %s",
		(given) => {
			expect.assertions(1);

			expect(given).never.toBeBoolean();
		},
	);

	it("should fail when given a boolean", () => {
		expect.assertions(2);

		expect(() => {
			expect(true).never.toBeBoolean();
		}).toThrow("toBeBoolean");
	});
});
