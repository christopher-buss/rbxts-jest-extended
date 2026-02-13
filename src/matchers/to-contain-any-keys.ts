import type { jest } from "@rbxts/jest-globals";

export function toContainAnyKeys(
	this: jest.MatcherContext,
	actual: unknown,
	expected: ReadonlyArray<string>,
): jest.CustomMatcherResult {
	const { matcherHint, printExpected, printReceived } = this.utils;

	const pass = typeIs(actual, "table") && expected.some((key) => key in actual);

	return {
		message: () => {
			return pass
				? `${matcherHint(".never.toContainAnyKeys")}\n\n` +
						"Expected object to not contain any of the following keys:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`
				: `${matcherHint(".toContainAnyKeys")}\n\n` +
						"Expected object to contain any of the following keys:\n" +
						`  ${printExpected(expected)}\n` +
						"Received:\n" +
						`  ${printReceived(actual)}`;
		},
		pass,
	};
}
