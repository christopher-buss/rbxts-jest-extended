import { describe, expect, it, jest } from "@rbxts/jest-globals";

import * as matcher from "./to-have-been-called-exactly-once-with";

expect.extend(matcher);

describe(".toHaveBeenCalledExactlyOnceWith", () => {
	it("should pass when mock was invoked exactly once with expected value", () => {
		expect.assertions(1);

		const [mock, func] = jest.fn();
		func("hello");

		expect(mock).toHaveBeenCalledExactlyOnceWith("hello");
	});

	it("should pass when mock was invoked exactly once with expected values in an array", () => {
		expect.assertions(1);

		const [mock, func] = jest.fn();
		func(["hello", "there"]);

		expect(mock).toHaveBeenCalledExactlyOnceWith(["hello", "there"]);
	});

	it("should pass when mock was invoked exactly once with multiple expected values", () => {
		expect.assertions(1);

		const [mock, func] = jest.fn();
		func("hello", "there");

		expect(mock).toHaveBeenCalledExactlyOnceWith("hello", "there");
	});

	it("should fail when mock was never invoked", () => {
		expect.assertions(2);

		const [mock] = jest.fn();

		expect(() => {
			expect(mock).toHaveBeenCalledExactlyOnceWith("hello");
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when mock was invoked more than once", () => {
		expect.assertions(2);

		const [mock, func] = jest.fn();
		func("a");
		func("b");
		func("c");

		expect(() => {
			expect(mock).toHaveBeenCalledExactlyOnceWith("hello");
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when given value is not a mock or spy", () => {
		expect.assertions(2);

		const notAMock = () => {};

		expect(() => {
			expect(notAMock).toHaveBeenCalledExactlyOnceWith("hello");
		}).toThrowErrorMatchingSnapshot();
	});

	it("should fail when called with wrong arguments", () => {
		expect.assertions(2);

		const [mock, func] = jest.fn();
		func("not hello");

		expect(() => {
			expect(mock).toHaveBeenCalledExactlyOnceWith("hello");
		}).toThrowErrorMatchingSnapshot();
	});
});

describe(".never.toHaveBeenCalledExactlyOnceWith", () => {
	it("should pass when mock was never invoked", () => {
		expect.assertions(1);

		const [mock] = jest.fn();

		expect(mock).never.toHaveBeenCalledExactlyOnceWith("hello");
	});

	it("should pass when mock was invoked more than once", () => {
		expect.assertions(1);

		const [mock, func] = jest.fn();
		func("hello");
		func("hello");

		expect(mock).never.toHaveBeenCalledExactlyOnceWith("hello");
	});

	it("should fail when mock was invoked exactly once with expected value", () => {
		expect.assertions(2);

		const [mock, func] = jest.fn();
		func("hello");

		expect(() => {
			expect(mock).never.toHaveBeenCalledExactlyOnceWith("hello");
		}).toThrowErrorMatchingSnapshot();
	});

	it("should pass when mock was invoked once without expected value", () => {
		expect.assertions(1);

		const [mock, func] = jest.fn();
		func("not hello");

		expect(mock).never.toHaveBeenCalledExactlyOnceWith("hello");
	});
});
