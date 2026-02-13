import type { jest } from "@rbxts/jest-globals";

export function toInclude(
	this: jest.MatcherContext,
	actual: unknown,
	expected: string,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = typeIs(actual, "string") && actual.find(expected, 1, true)[0] !== undefined;

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toInclude")}\n\n` +
						"Expected string to not include:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toInclude")}\n\n` +
						"Expected string to include:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
