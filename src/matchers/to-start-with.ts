import type { jest } from "@rbxts/jest-globals";

export function toStartWith(
	this: jest.MatcherContext,
	actual: unknown,
	expected: string,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = typeIs(actual, "string") && actual.sub(1, expected.size()) === expected;

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toStartWith")}\n\n` +
						"Expected string to not start with:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toStartWith")}\n\n` +
						"Expected string to start with:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
