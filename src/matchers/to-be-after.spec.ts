import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-after";

expect.extend(matcher);

const earlier = DateTime.fromUnixTimestampMillis(1514811600000);
const later = DateTime.fromUnixTimestampMillis(1614811600000);

describe(".toBeAfter", () => {
	it("should pass when given a later date", () => {
		expect.assertions(1);

		expect(later).toBeAfter(earlier);
	});

	it("should fail when given an earlier date", () => {
		expect.assertions(2);

		expect(() => {
			expect(earlier).toBeAfter(later);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given the same date", () => {
		expect.assertions(2);

		expect(() => {
			expect(earlier).toBeAfter(earlier);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toBeAfter", () => {
	it("should pass when given an earlier date", () => {
		expect.assertions(1);

		expect(earlier).never.toBeAfter(later);
	});

	it("should pass when given a non-DateTime value", () => {
		expect.assertions(1);

		expect("not a date" as unknown).never.toBeAfter(earlier);
	});

	it("should fail when given a later date", () => {
		expect.assertions(2);

		expect(() => {
			expect(later).never.toBeAfter(earlier);
		}).toThrowErrorMatchingSnapshot();
	});
});
