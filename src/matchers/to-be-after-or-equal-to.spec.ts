import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-after-or-equal-to";

expect.extend(matcher);

const earlier = DateTime.fromUnixTimestampMillis(1514811600000);
const later = DateTime.fromUnixTimestampMillis(1614811600000);

describe(".toBeAfterOrEqualTo", () => {
	it("should pass when given a later date", () => {
		expect.assertions(1);

		expect(later).toBeAfterOrEqualTo(earlier);
	});

	it("should pass when given the same date", () => {
		expect.assertions(1);

		expect(earlier).toBeAfterOrEqualTo(earlier);
	});

	it("should fail when given an earlier date", () => {
		expect.assertions(2);

		expect(() => {
			expect(earlier).toBeAfterOrEqualTo(later);
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toBeAfterOrEqualTo", () => {
	it("should pass when given an earlier date", () => {
		expect.assertions(1);

		expect(earlier).never.toBeAfterOrEqualTo(later);
	});

	it("should pass when given a non-DateTime value", () => {
		expect.assertions(1);

		expect("not a date" as unknown).never.toBeAfterOrEqualTo(earlier);
	});

	it("should fail when given a later date", () => {
		expect.assertions(2);

		expect(() => {
			expect(later).never.toBeAfterOrEqualTo(earlier);
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given the same date", () => {
		expect.assertions(2);

		expect(() => {
			expect(earlier).never.toBeAfterOrEqualTo(earlier);
		}).toThrowErrorMatchingSnapshot();
	});
});
