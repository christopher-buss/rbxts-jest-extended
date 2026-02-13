import type { jest } from "@rbxts/jest-globals";

const HINT = ".toThrowWithMessage";
const NEVER_HINT = ".never.toThrowWithMessage";

export function toThrowWithMessage(
	this: jest.MatcherContext,
	actual: unknown,
	errorType: new (...args: Array<never>) => { message: string },
	message: string,
): jest.CustomMatcherResult {
	const hint = this.utils.matcherHint(HINT, "function", "type");

	const validation = validateInputs(hint, actual, errorType, message);
	if (validation) {
		return validation;
	}

	const caught = tryCall(actual as () => void);
	if (!caught) {
		const message_ =
			`${hint}\n\nExpected the function to throw an error.\n` +
			"But it didn't throw anything.";
		return { message: () => message_, pass: false };
	}

	return buildResult(this, caught.error, errorType, message);
}

function buildResult(
	context: jest.MatcherContext,
	thrownError: unknown,
	errorType: new (...args: Array<never>) => { message: string },
	message: string,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = context.utils;

	const instanceCheck = isInstanceOf(thrownError, errorType);
	const thrownMessage = typeIs(thrownError, "table")
		? (thrownError as { message?: string }).message
		: undefined;
	const messageCheck = thrownMessage === message;
	const pass = instanceCheck && messageCheck;

	return {
		message: () => {
			const matchHint = matcherHint(pass ? NEVER_HINT : HINT, "function", "type");
			const verb = pass ? "not to throw" : "to throw";

			return (
				`${matchHint}\n\nExpected ${verb}:\n` +
				`  ${printExpected(message)}\n` +
				"Thrown:\n" +
				`  ${printReceived(thrownError)}`
			);
		},
		pass,
	};
}

function isInstanceOf(object: unknown, target: defined): boolean {
	if (!typeIs(object, "table")) {
		return false;
	}

	let current = getmetatable(object as never) as defined | undefined;
	while (current !== undefined) {
		if (rawequal(current, target)) {
			return true;
		}

		const mt = getmetatable(current as never) as undefined | { __index?: defined };
		current = mt !== undefined && typeIs(mt, "table") ? mt.__index : undefined;
	}

	return false;
}

function tryCall(func: () => void): undefined | { error: unknown } {
	const [success, result] = pcall(func);
	if (success) {
		return undefined;
	}

	return { error: result };
}

function validateInputs(
	hint: string,
	actual: unknown,
	errorType: unknown,
	message: unknown,
): jest.CustomMatcherResult | undefined {
	if (!typeIs(actual, "function")) {
		const message_ =
			`${hint}\n\nReceived value must be a function but ` +
			`instead "${tostring(actual)}" was found`;
		return { message: () => message_, pass: false };
	}

	if (!typeIs(errorType, "function") && !typeIs(errorType, "table")) {
		const message_ =
			`${hint}\n\nExpected type to be a constructor but ` +
			`instead "${tostring(errorType)}" was found`;
		return { message: () => message_, pass: false };
	}

	if (!typeIs(message, "string")) {
		const message_ =
			message === undefined
				? `${hint}\n\nMessage argument is required.`
				: `${hint}\n\nUnexpected argument for message\n` +
					`Expected: "string"\nGot: "${tostring(message)}"`;
		return { message: () => message_, pass: false };
	}

	return undefined;
}
