import type { jest } from "@rbxts/jest-globals";

export function toIncludeMultiple(
	this: jest.MatcherContext,
	actual: unknown,
	expected: ReadonlyArray<string>,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass =
		typeIs(actual, "string") &&
		expected.every((value) => actual.find(value, 1, true)[0] !== undefined);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toIncludeMultiple")}\n\n` +
						"Expected string to not contain all substrings:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toIncludeMultiple")}\n\n` +
						"Expected string to contain all substrings:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
