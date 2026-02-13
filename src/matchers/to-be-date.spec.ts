import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-date";

expect.extend(matcher);

describe(".toBeDate", () => {
	it("should pass when given a DateTime", () => {
		expect.assertions(1);

		expect(DateTime.now()).toBeDate();
	});

	it("should fail when not given a DateTime", () => {
		expect.assertions(2);

		expect(() => {
			expect(false).toBeDate();
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toBeDate", () => {
	it("should pass when given false", () => {
		expect.assertions(1);

		expect(false).never.toBeDate();
	});

	it("should pass when given true", () => {
		expect.assertions(1);

		expect(true).never.toBeDate();
	});

	it("should pass when given an empty string", () => {
		expect.assertions(1);

		expect("").never.toBeDate();
	});

	it("should pass when given an empty object", () => {
		expect.assertions(1);

		expect({}).never.toBeDate();
	});

	it("should pass when given undefined", () => {
		expect.assertions(1);

		expect(undefined).never.toBeDate();
	});

	it("should fail when given a DateTime", () => {
		expect.assertions(2);

		const date = DateTime.fromUnixTimestampMillis(1514811600000);

		expect(() => {
			expect(date).never.toBeDate();
		}).toThrowErrorMatchingSnapshot();
	});
});
