/* eslint-disable ts/only-throw-error -- testing custom error classes with instanceof */
import { describe, expect, it } from "@rbxts/jest-globals";
import RegExp from "@rbxts/regexp";

import * as matcher from "./to-throw-with-message";

expect.extend(matcher);

const EXPECTED_MSG = "expected message";

class OtherError {
	public message: string;
	public name = "OtherError";

	// eslint-disable-next-line unicorn/no-unnecessary-parameters -- must have the same shape as TestError
	constructor(message: string) {
		this.message = message;
	}
}

class TestError {
	public message: string;
	public name = "TestError";

	constructor(message: string) {
		this.message = message;
	}
}

describe(".toThrowWithMessage", () => {
	it("should preserve error identity through pcall", () => {
		expect.assertions(4);

		const func: () => void = () => {
			throw new TestError(EXPECTED_MSG);
		};

		const [_ok, result] = pcall(func);

		expect(typeOf(result)).toBe("table");
		expect((result as TestError).message).toBe(EXPECTED_MSG);

		const mt = getmetatable(result as never);

		expect(mt).toBeDefined();
		expect(rawequal(mt as defined, TestError as unknown as defined)).toBe(true);
	});

	it("should pass when error type and message match", () => {
		expect.assertions(1);

		expect(() => {
			throw new TestError(EXPECTED_MSG);
		}).toThrowWithMessage(TestError, EXPECTED_MSG);
	});

	it("should fail when function does not throw", () => {
		expect.assertions(2);

		expect(() => {
			expect(() => {}).toThrowWithMessage(TestError, EXPECTED_MSG);
		}).toThrow("Expected the function to throw an error");
	});

	it("should fail when error type does not match", () => {
		expect.assertions(2);

		expect(() => {
			expect(() => {
				throw new OtherError(EXPECTED_MSG);
			}).toThrowWithMessage(TestError, EXPECTED_MSG);
		}).toThrow("toThrowWithMessage");
	});

	it("should fail when error message does not match", () => {
		expect.assertions(2);

		expect(() => {
			expect(() => {
				throw new TestError("actual message");
			}).toThrowWithMessage(TestError, EXPECTED_MSG);
		}).toThrow("toThrowWithMessage");
	});

	it("should pass when message matches RegExp pattern", () => {
		expect.assertions(1);

		expect(() => {
			throw new TestError("expected message");
		}).toThrowWithMessage(TestError, RegExp("expected"));
	});

	it("should fail when message does not match RegExp pattern", () => {
		expect.assertions(2);

		expect(() => {
			expect(() => {
				throw new TestError("actual message");
			}).toThrowWithMessage(TestError, RegExp("^expected"));
		}).toThrow("toThrowWithMessage");
	});
});

describe(".never.toThrowWithMessage", () => {
	it("should pass when error type does not match", () => {
		expect.assertions(1);

		expect(() => {
			throw new OtherError(EXPECTED_MSG);
		}).never.toThrowWithMessage(TestError, EXPECTED_MSG);
	});

	it("should pass when error message does not match", () => {
		expect.assertions(1);

		expect(() => {
			throw new TestError("different message");
		}).never.toThrowWithMessage(TestError, EXPECTED_MSG);
	});

	it("should fail when error type and message both match", () => {
		expect.assertions(2);

		expect(() => {
			expect(() => {
				throw new TestError(EXPECTED_MSG);
			}).never.toThrowWithMessage(TestError, EXPECTED_MSG);
		}).toThrow("toThrowWithMessage");
	});
});
