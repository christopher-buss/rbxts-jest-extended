import type { jest } from "@rbxts/jest-globals";

export function toSatisfy(
	this: jest.MatcherContext,
	actual: unknown,
	expected: (x: unknown) => boolean,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = expected(actual);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toSatisfy", "received", "")}\n\n` +
						"Expected value to not satisfy:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toSatisfy", "received", "")}\n\n` +
						"Expected value to satisfy:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
