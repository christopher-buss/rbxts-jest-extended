import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-before-or-equal-to";

expect.extend(matcher);

const earlier = DateTime.fromUnixTimestampMillis(1514811600000);
const later = DateTime.fromUnixTimestampMillis(1614811600000);

describe(".toBeBeforeOrEqualTo", () => {
	it("should pass when given an earlier date", () => {
		expect.assertions(1);

		expect(earlier).toBeBeforeOrEqualTo(later);
	});

	it("should pass when given the same date", () => {
		expect.assertions(1);

		expect(earlier).toBeBeforeOrEqualTo(earlier);
	});

	it("should fail when given a later date", () => {
		expect.assertions(2);

		expect(() => {
			expect(later).toBeBeforeOrEqualTo(earlier);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toBeBeforeOrEqualTo", () => {
	it("should pass when given a later date", () => {
		expect.assertions(1);

		expect(later).never.toBeBeforeOrEqualTo(earlier);
	});

	it("should pass when given a non-DateTime value", () => {
		expect.assertions(1);

		expect("not a date" as unknown).never.toBeBeforeOrEqualTo(later);
	});

	it("should fail when given an earlier date", () => {
		expect.assertions(2);

		expect(() => {
			expect(earlier).never.toBeBeforeOrEqualTo(later);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given the same date", () => {
		expect.assertions(2);

		expect(() => {
			expect(earlier).never.toBeBeforeOrEqualTo(earlier);
		}).toThrowErrorMatchingSnapshot();
	});
});
