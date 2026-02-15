import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-hexadecimal";

expect.extend(matcher);

describe(".toBeHexadecimal", () => {
	it("should pass when given valid 6 digit hexadecimal", () => {
		expect.assertions(1);

		expect("#ECECEC").toBeHexadecimal();
	});

	it("should pass when given valid 3 digit hexadecimal", () => {
		expect.assertions(1);

		expect("#000").toBeHexadecimal();
	});

	it("should pass when given lowercase hexadecimal", () => {
		expect.assertions(1);

		expect("#eeffee").toBeHexadecimal();
	});

	it("should fail when given non-string", () => {
		expect.assertions(2);

		expect(() => {
			expect(true).toBeHexadecimal();
		}).toThrow("toBeHexadecimal");
	});

	it("should fail when given invalid hex string", () => {
		expect.assertions(2);

		expect(() => {
			expect("#gggggg").toBeHexadecimal();
		}).toThrow("toBeHexadecimal");
	});
});

describe(".never.toBeHexadecimal", () => {
	it("should pass when given a number", () => {
		expect.assertions(1);

		expect(1).never.toBeHexadecimal();
	});

	it("should pass when given a non-hex string", () => {
		expect.assertions(1);

		expect("not-hex").never.toBeHexadecimal();
	});

	it("should fail when given valid hexadecimal", () => {
		expect.assertions(2);

		expect(() => {
			expect("#eeffee").never.toBeHexadecimal();
		}).toThrow("toBeHexadecimal");
	});
});
