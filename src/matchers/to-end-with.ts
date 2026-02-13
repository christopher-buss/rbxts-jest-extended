import type { jest } from "@rbxts/jest-globals";

export function toEndWith(
	this: jest.MatcherContext,
	actual: unknown,
	expected: string,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass =
		typeIs(actual, "string") && (expected === "" || actual.sub(-expected.size()) === expected);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toEndWith")}\n\n` +
						"Expected string to not end with:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toEndWith")}\n\n` +
						"Expected string to end with:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
