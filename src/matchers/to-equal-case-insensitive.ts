import type { jest } from "@rbxts/jest-globals";

export function toEqualCaseInsensitive(
	this: jest.MatcherContext,
	actual: unknown,
	expected: string,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = typeIs(actual, "string") && actual.lower() === expected.lower();

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toEqualCaseInsensitive")}\n\n` +
						"Expected values to not be equal while ignoring case (using ===):\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toEqualCaseInsensitive")}\n\n` +
						"Expected values to be equal while ignoring case (using ===):\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
