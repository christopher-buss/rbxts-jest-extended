import { describe, expect, it } from "@rbxts/jest-globals";

import * as matcher from "./to-be-between";

expect.extend(matcher);

const startDate = DateTime.fromUnixTimestamp(1000);
const midDate = DateTime.fromUnixTimestamp(2000);
const endDate = DateTime.fromUnixTimestamp(3000);
const beforeStart = DateTime.fromUnixTimestamp(500);
const afterEnd = DateTime.fromUnixTimestamp(4000);

describe(".toBeBetween", () => {
	it("should pass when given a date between start and end", () => {
		expect.assertions(1);

		expect(midDate).toBeBetween(startDate, endDate);
	});

	it("should pass when given a date equal to start", () => {
		expect.assertions(1);

		expect(startDate).toBeBetween(startDate, endDate);
	});

	it("should pass when given a date equal to end", () => {
		expect.assertions(1);

		expect(endDate).toBeBetween(startDate, endDate);
	});

	it("should fail when given a date before start", () => {
		expect.assertions(1);

		expect(beforeStart).never.toBeBetween(startDate, endDate);
	});

	it("should fail when given a date after end", () => {
		expect.assertions(1);

		expect(afterEnd).never.toBeBetween(startDate, endDate);
	});

	it("should fail when given a non-DateTime value", () => {
		expect.assertions(1);

		expect(1000).never.toBeBetween(startDate, endDate);
	});

	it("should fail with proper error message", () => {
		expect.assertions(2);

		expect(() => {
			expect(beforeStart).toBeBetween(startDate, endDate);
		}).toThrow("toBeBetween");
	});
});

describe(".never.toBeBetween", () => {
	it("should pass when given a date outside range", () => {
		expect.assertions(1);

		expect(beforeStart).never.toBeBetween(startDate, endDate);
	});

	it("should fail when given a date inside range", () => {
		expect.assertions(2);

		expect(() => {
			expect(midDate).never.toBeBetween(startDate, endDate);
		}).toThrow("toBeBetween");
	});
});
