import { describe, expect, it, jest } from "@rbxts/jest-globals";

import * as matcher from "./to-have-been-called-once";

expect.extend(matcher);

describe(".toHaveBeenCalledOnce", () => {
	it("should pass when mock was invoked exactly once", () => {
		expect.assertions(1);

		const [mock, func] = jest.fn();
		func();

		expect(mock).toHaveBeenCalledOnce();
	});

	it("should fail when mock was never invoked", () => {
		expect.assertions(2);

		const [mock] = jest.fn();

		expect(() => {
			expect(mock).toHaveBeenCalledOnce();
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when mock was invoked more than once", () => {
		expect.assertions(2);

		const [mock, func] = jest.fn();
		func();
		func();
		func();

		expect(() => {
			expect(mock).toHaveBeenCalledOnce();
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given value is not a mock or spy", () => {
		expect.assertions(2);

		const notAMock = () => {};

		expect(() => {
			expect(notAMock).toHaveBeenCalledOnce();
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toHaveBeenCalledOnce", () => {
	it("should pass when mock was never invoked", () => {
		expect.assertions(1);

		const [mock] = jest.fn();

		expect(mock).never.toHaveBeenCalledOnce();
	});

	it("should pass when mock was invoked more than once", () => {
		expect.assertions(1);

		const [mock, func] = jest.fn();
		func();
		func();

		expect(mock).never.toHaveBeenCalledOnce();
	});

	it("should fail when mock was invoked exactly once", () => {
		expect.assertions(2);

		const [mock, func] = jest.fn();
		func();

		expect(() => {
			expect(mock).never.toHaveBeenCalledOnce();
		}).toThrowErrorMatchingSnapshot();
	});
});
