import type { jest } from "@rbxts/jest-globals";

export function toContainKey(
	this: jest.MatcherContext,
	actual: unknown,
	expected: string,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = typeIs(actual, "table") && expected in actual;

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toContainKey")}\n\n` +
						"Expected object to not contain key:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toContainKey")}\n\n` +
						"Expected object to contain key:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
