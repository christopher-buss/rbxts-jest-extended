import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-before";

expect.extend(matcher);

const earlier = DateTime.fromUnixTimestampMillis(1514811600000);
const later = DateTime.fromUnixTimestampMillis(1614811600000);

describe(".toBeBefore", () => {
	it("should pass when given an earlier date", () => {
		expect.assertions(1);

		expect(earlier).toBeBefore(later);
	});

	it("should fail when given a later date", () => {
		expect.assertions(2);

		expect(() => {
			expect(later).toBeBefore(earlier);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given the same date", () => {
		expect.assertions(2);

		expect(() => {
			expect(earlier).toBeBefore(earlier);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toBeBefore", () => {
	it("should pass when given a later date", () => {
		expect.assertions(1);

		expect(later).never.toBeBefore(earlier);
	});

	it("should pass when given a non-DateTime value", () => {
		expect.assertions(1);

		expect("not a date" as unknown).never.toBeBefore(later);
	});

	it("should fail when given an earlier date", () => {
		expect.assertions(2);

		expect(() => {
			expect(earlier).never.toBeBefore(later);
		}).toThrowErrorMatchingSnapshot();
	});
});
