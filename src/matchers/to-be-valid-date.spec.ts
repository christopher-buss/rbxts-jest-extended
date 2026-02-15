import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-valid-date";

expect.extend(matcher);

describe(".toBeValidDate", () => {
	it("should pass when given a valid DateTime", () => {
		expect.assertions(1);

		expect(DateTime.now()).toBeValidDate();
	});

	it("should fail when not given a DateTime", () => {
		expect.assertions(2);

		expect(() => {
			expect(1).toBeValidDate();
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toBeValidDate", () => {
	it("should pass when given false", () => {
		expect.assertions(1);

		expect(false).never.toBeValidDate();
	});

	it("should pass when given true", () => {
		expect.assertions(1);

		expect(true).never.toBeValidDate();
	});

	it("should pass when given an empty string", () => {
		expect.assertions(1);

		expect("").never.toBeValidDate();
	});

	it("should pass when given an empty object", () => {
		expect.assertions(1);

		expect({}).never.toBeValidDate();
	});

	it("should pass when given undefined", () => {
		expect.assertions(1);

		expect(undefined).never.toBeValidDate();
	});

	it("should fail when given a valid DateTime", () => {
		expect.assertions(2);

		const date = DateTime.fromUnixTimestampMillis(1514811600000);

		expect(() => {
			expect(date).never.toBeValidDate();
		}).toThrowErrorMatchingSnapshot();
	});
});
