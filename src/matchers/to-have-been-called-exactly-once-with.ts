import type { jest } from "@rbxts/jest-globals";

import { isJestMockOrSpy } from "../utils";

const MATCHER_HINT = ".toHaveBeenCalledExactlyOnceWith";
const NEVER_MATCHER_HINT = ".never.toHaveBeenCalledExactlyOnceWith";

// eslint-disable-next-line id-length -- matcher name from upstream jest-extended
export function toHaveBeenCalledExactlyOnceWith(
	this: jest.MatcherContext,
	received: unknown,
	...expected: Array<unknown>
): jest.CustomMatcherResult {
	const { matcherHint, printReceived, printWithType } = this.utils;

	if (!isJestMockOrSpy(received)) {
		return {
			message: () => {
				return (
					`${matcherHint(MATCHER_HINT, "received", "")}\n\n` +
					`Matcher error: ${printReceived("received")} must be a mock or spy function\n\n${printWithType(
						"Received",
						received,
						printReceived,
					)}`
				);
			},
			pass: false,
		};
	}

	return getResult(this, received, expected);
}

function getResult(
	context: jest.MatcherContext,
	received: unknown,
	expected: Array<unknown>,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = context.utils;
	const mock = received as { mock: { calls: Array<Array<unknown>> } };
	const callCount = mock.mock.calls.size();
	const invokedOnce = callCount === 1;
	const actual = invokedOnce ? mock.mock.calls[0] : undefined;
	// eslint-disable-next-line ts/no-unsafe-argument -- index signature access
	const pass = invokedOnce && context.equals(expected, actual, context["customTesters"]);

	return {
		message: () => {
			if (pass) {
				return (
					`${matcherHint(NEVER_MATCHER_HINT, "received", "")}\n\n` +
					"Expected mock to be invoked some number of times other than once or once with " +
					`arguments other than ${printExpected(expected)}, but was invoked ` +
					`${printReceived(callCount)} times with ${printReceived(actual)}`
				);
			}

			if (invokedOnce) {
				return (
					`${matcherHint(MATCHER_HINT)}\n\n` +
					"Expected mock function to have been called exactly once with " +
					`${printExpected(expected)}, but it was called with ${printReceived(actual)}`
				);
			}

			return (
				`${matcherHint(MATCHER_HINT)}\n\n` +
				"Expected mock function to have been called exactly once, but it was called " +
				`${printReceived(callCount)} times`
			);
		},
		pass,
	};
}
