import type { jest } from "@rbxts/jest-globals";
import type RegExp from "@rbxts/regexp";

import { isInstanceOf } from "../utils";

type ErrorType =
	| ((...args: Array<unknown>) => { message: string })
	| (abstract new (...args: Array<unknown>) => { message: string })
	| (new (...args: Array<unknown>) => { message: string });

const HINT_OPTIONS = { secondArgument: "message" };

export function toThrowWithMessage(
	this: jest.MatcherContext,
	actual: () => void,
	errorType: ErrorType,
	message: RegExp | string,
): jest.CustomMatcherResult {
	const { promise, utils } = this;

	const validation = validateInputs(this, actual, errorType, message);
	if (validation) {
		return validation;
	}

	const err = captureError(actual, promise === "rejects");
	if (err === undefined || err === false) {
		return fail("Expected the function to throw an error.\nBut it didn't throw anything.");
	}

	const expected = getExpectedError(errorType, message);
	return predicate(err, errorType, message)
		? { message: () => passMessage(utils, err, expected), pass: true }
		: { message: () => failMessage(utils, err, expected), pass: false };
}

function captureError(actual: unknown, isFromReject: boolean): unknown {
	if (isFromReject) {
		return actual;
	}

	// pcall, not try/catch: try/catch compiles to a roblox-ts runtime call.
	const [success, err] = pcall(actual as () => void);
	return success ? undefined : err;
}

function fail(text: string): jest.CustomMatcherResult {
	return { message: () => text, pass: false };
}

function positiveHint(utils: jest.MatcherContext["utils"]): string {
	return utils.matcherHint(".toThrowWithMessage", "function", "type", HINT_OPTIONS);
}

function failMessage(
	utils: jest.MatcherContext["utils"],
	received: unknown,
	expected: unknown,
): string {
	return (
		`${positiveHint(utils)}\n\n` +
		"Expected to throw:\n" +
		`  ${utils.printExpected(expected)}\n` +
		"Thrown:\n" +
		`  ${utils.printReceived(received)}\n`
	);
}

function getExpectedError(
	errorType: ErrorType,
	message: RegExp | string,
): { message: string; name: string } {
	const messageStr = tostring(message);
	const [success, expected] = pcall(() => {
		const ErrorClass = errorType as new (m: string) => { message: string; name: string };
		return new ErrorClass(messageStr);
	});
	return success
		? expected
		: { name: (errorType as { name?: string }).name ?? "Error", message: messageStr };
}

function negativeHint(utils: jest.MatcherContext["utils"]): string {
	return utils.matcherHint(".never.toThrowWithMessage", "function", "type", HINT_OPTIONS);
}

function passMessage(
	utils: jest.MatcherContext["utils"],
	received: unknown,
	expected: unknown,
): string {
	return (
		`${negativeHint(utils)}\n\n` +
		"Expected not to throw:\n" +
		`  ${utils.printExpected(expected)}\n` +
		"Thrown:\n" +
		`  ${utils.printReceived(received)}\n`
	);
}

function isRegExp(value: unknown): value is RegExp {
	return typeIs(value, "table") && "test" in value;
}

function predicate(thrown: unknown, errorType: ErrorType, message: RegExp | string): boolean {
	if (thrown === undefined || thrown === false || !isInstanceOf(thrown, errorType)) {
		return false;
	}

	const thrownMessage =
		typeIs(thrown, "table") && "message" in thrown
			? (thrown as { message: string }).message
			: undefined;
	if (thrownMessage === undefined) {
		return false;
	}

	if (isRegExp(message)) {
		return message.test(thrownMessage);
	}

	return thrownMessage === message;
}

function validateInputs(
	context: jest.MatcherContext,
	actual: unknown,
	errorType: unknown,
	message: unknown,
): jest.CustomMatcherResult | undefined {
	const hint = positiveHint(context.utils);

	if (!typeIs(actual, "function") && context.promise !== "rejects") {
		return fail(
			`${hint}\n\nReceived value must be a function but ` +
				`instead "${tostring(actual)}" was found`,
		);
	}

	if (!typeIs(errorType, "function") && !typeIs(errorType, "table")) {
		return fail(
			`${hint}\n\nExpected type to be a constructor but ` +
				`instead "${tostring(errorType)}" was found`,
		);
	}

	if (!typeIs(message, "string") && !isRegExp(message)) {
		return fail(
			`${hint}\n\nUnexpected argument for message\n` +
				`Expected: "string" or "regexp"\nGot: "${tostring(message)}"`,
		);
	}

	return undefined;
}
